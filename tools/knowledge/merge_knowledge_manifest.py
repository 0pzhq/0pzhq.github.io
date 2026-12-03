#!/usr/bin/env python3
"""Detach independent knowledge and skill discovery from an OZ web snapshot.

Run against the FINAL assembled deployment after applying the knowledge overlay.
Default is a read-only plan. --apply removes only validated non-core entries.
No release number, runtime, client manifest or other resource entry is changed.
This does NOT repair already committed service-worker snapshots or cached objects.
"""

import argparse
import copy
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import tempfile
from urllib.parse import urlsplit

PATHS = ("/llms.txt", "/llms-full.txt")
SKILLS_INDEX = "/.well-known/agent-skills/index.json"
SKILLS_SCHEMA = "https://schemas.agentskills.io/discovery/0.2.0/schema.json"
SKILL_ARTIFACT = re.compile(r"agent-skills/[0-9a-f]{40}/[a-z0-9]+(?:-[a-z0-9]+)*\.(?:zip|tar\.gz)\Z")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def unique_pairs(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate JSON key: {key}")
        result[key] = value
    return result


def parse(data):
    return json.loads(data.decode("utf-8"), object_pairs_hook=unique_pairs)


def discovery_assets(root):
    """Return the present index, verified current archives and safe older archives.

    This deployment-only check has no repository/docs pairing requirement. A
    baseline without a discovery index retains the original two-document merge.
    """
    index = root / SKILLS_INDEX.lstrip("/")
    if not index.exists() and not index.is_symlink():
        return []

    def read_asset(path):
        current = root
        for part in Path(path.lstrip("/")).parts:
            current /= part
            if current.is_symlink():
                raise SystemExit(f"Refusing a symlinked discovery resource: {path}")
        if not current.is_file():
            raise SystemExit(f"Missing discovery resource: {path}")
        data = current.read_bytes()
        return data, {"path": path, "bytes": len(data), "sha256": digest(data)}

    index_data, index_report = read_asset(SKILLS_INDEX)
    try:
        document = parse(index_data)
    except (ValueError, UnicodeError) as exc:
        raise SystemExit("Invalid UTF-8 Skills Index JSON") from exc
    if not isinstance(document, dict) or document.get("$schema") != SKILLS_SCHEMA:
        raise SystemExit("Unexpected Skills Index schema; no changes made")
    if not isinstance(document.get("skills"), list) or not document["skills"]:
        raise SystemExit("Missing Skills Index entries; no changes made")
    resources = [dict(index_report, role="discovery-index")]
    names, current_paths = set(), set()
    for entry in document["skills"]:
        if not isinstance(entry, dict) or not all(key in entry for key in ("name", "description", "type", "url", "digest")):
            raise SystemExit("Incomplete Skills Index entry; no changes made")
        name = entry["name"]
        if (not isinstance(name, str) or len(name) > 64
                or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name)
                or name in names):
            raise SystemExit("Invalid or duplicate skill name; no changes made")
        names.add(name)
        if (not isinstance(entry["description"], str) or not 0 < len(entry["description"]) <= 1024
                or entry["type"] != "archive" or not isinstance(entry["url"], str)):
            raise SystemExit(f"Invalid packaged skill entry: {name}")
        try:
            url = urlsplit(entry["url"])
        except ValueError as exc:
            raise SystemExit(f"Invalid skill artifact URL: {name}") from exc
        path = url.path
        if url.netloc == "raw.githubusercontent.com":
            # Map only this repository's immutable /docs artifact to its local path.
            pin = re.fullmatch(r"/0pzhq/0pzhq\.github\.io/[0-9a-f]{40}/docs/(.+)", path)
            path = "/" + pin.group(1) if pin else ""
        if (url.scheme != "https" or url.netloc not in {"0pz.me", "0pzhq.github.io", "raw.githubusercontent.com"}
                or url.query or url.fragment or not SKILL_ARTIFACT.fullmatch(path.removeprefix("/"))):
            raise SystemExit(f"Noncanonical skill artifact URL: {entry['url']}")
        if path in current_paths:
            raise SystemExit(f"Repeated skill artifact URL: {path}")
        current_paths.add(path)
        if not isinstance(entry["digest"], str) or not re.fullmatch(r"sha256:[0-9a-f]{64}", entry["digest"]):
            raise SystemExit(f"Invalid skill artifact digest: {name}")
        data, report = read_asset(path)
        if "sha256:" + report["sha256"] != entry["digest"]:
            raise SystemExit(f"Skill artifact digest mismatch: {path}")
        resources.append(dict(report, role="current-skill-archive", skill=name, index_digest_verified=True))
    artifact_root = root / "agent-skills"
    for target in sorted(artifact_root.rglob("*")):
        relative = target.relative_to(root).as_posix()
        path = "/" + relative
        if SKILL_ARTIFACT.fullmatch(relative) and path not in current_paths:
            if not target.is_file() and not target.is_symlink():
                continue
            data, report = read_asset(path)
            resources.append(dict(report, role="historical-skill-archive", index_digest_verified=False))
    return resources


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("deployment_root", type=Path)
    parser.add_argument("--apply", action="store_true", help="Apply the verified non-core manifest merge")
    parser.add_argument("--expected-manifest-sha256", help="Optional reviewed input-manifest SHA-256 guard")
    parser.add_argument("--report", type=Path, help="Optional engineering report path outside deployment root")
    args = parser.parse_args()
    root = args.deployment_root.resolve(strict=True)
    if not root.is_dir():
        raise SystemExit("Deployment root is not a directory")
    manifest_path = root / "oz-031/web-resources.json"
    if manifest_path.is_symlink():
        raise SystemExit("Refusing a symlinked manifest")
    original = manifest_path.read_bytes()
    source_sha = digest(original)
    if args.expected_manifest_sha256 and source_sha != args.expected_manifest_sha256:
        raise SystemExit("Manifest changed since review; inspect the final deployment and plan again")
    document = parse(original)
    release = parse((root / "website-release.json").read_bytes())
    if (document.get("component") != "web" or release.get("component") != "web"
            or document.get("version") != release.get("version")
            or release.get("resources") != "/oz-031/web-resources.json"
            or not isinstance(document.get("files"), dict)
            or not isinstance(document.get("core"), list)):
        raise SystemExit("Unexpected or inconsistent release/manifest contract; no changes made")
    discovery = discovery_assets(root)
    independent_paths = (*PATHS, *(item["path"] for item in discovery))
    if any(path in document["core"] for path in independent_paths):
        raise SystemExit("Knowledge path is a core resource in this baseline; stop and review its release contract")
    if not all(isinstance(path, str) and path in document["files"] for path in document["core"]):
        raise SystemExit("Baseline already contains an invalid core inventory; no changes made")
    knowledge = []
    for path in PATHS:
        target = root / path.lstrip("/")
        if target.is_symlink():
            raise SystemExit(f"Refusing a symlinked knowledge document: {path}")
        data = target.read_bytes()
        text = data.decode("utf-8", errors="strict")
        if not text.startswith("# ") or "\x00" in text or "<!doctype html" in text.lower():
            raise SystemExit(f"Knowledge file is not the expected UTF-8 Markdown document: {path}")
        knowledge.append({"path": path, "bytes": len(data), "sha256": digest(data)})
    updated = copy.deepcopy(document)
    removed = {path: updated["files"].pop(path) for path in independent_paths if path in updated["files"]}
    # Explicit semantic guard: removal of only the verified entries is the complete change.
    check = copy.deepcopy(updated)
    check["files"].update(removed)
    if check != document:
        raise SystemExit("Unexpected manifest change detected; no changes made")
    if removed:
        # Preserve compact vs indented JSON presentation and the existing final newline.
        if b"\n" in original.rstrip(b"\r\n"):
            replacement = json.dumps(updated, ensure_ascii=False, indent=2).encode("utf-8")
        else:
            replacement = json.dumps(updated, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        if original.endswith(b"\n"):
            replacement += b"\n"
    else:
        replacement = original
    report = {
        "operation": "exclude independent knowledge assets from new web snapshots",
        "mode": "apply" if args.apply else "plan",
        "component_version_unchanged": document["version"],
        "manifest_relative_path": "oz-031/web-resources.json",
        "manifest_before_sha256": source_sha,
        "manifest_after_sha256": digest(replacement),
        "removed_noncore_entries": removed,
        "other_entries_and_fields_semantically_unchanged": True,
        "knowledge_documents": knowledge,
        "discovery_assets": discovery,
        "changed": bool(removed),
        "applied": False,
        "existing_service_worker_snapshots_repaired": False,
        "limitation": "Already committed snapshots, same-version cached manifests and old objects remain unchanged. Online direct HTTP and top-level navigation must be verified separately.",
    }
    if args.report:
        report_path = args.report.resolve()
        if report_path == root or root in report_path.parents:
            raise SystemExit("Engineering report must be outside deployment root")
    if args.apply and removed:
        # Last-moment lease guard. Run on a quiescent final assembly, not in parallel with a release build.
        if manifest_path.read_bytes() != original:
            raise SystemExit("Manifest changed during planning; no changes made")
        old_mode = stat.S_IMODE(manifest_path.stat().st_mode)
        fd, temporary = tempfile.mkstemp(prefix=".knowledge-manifest-", dir=manifest_path.parent)
        try:
            with os.fdopen(fd, "wb") as output:
                output.write(replacement)
                output.flush()
                os.fsync(output.fileno())
            os.chmod(temporary, old_mode)
            if manifest_path.read_bytes() != original:
                raise SystemExit("Manifest changed before replacement; no changes made")
            os.replace(temporary, manifest_path)
            report["applied"] = True
        finally:
            if os.path.exists(temporary):
                os.unlink(temporary)
    elif args.apply:
        report["applied"] = True
    output = json.dumps(report, indent=2) + "\n"
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(output, encoding="utf-8")
    print(output, end="")


if __name__ == "__main__":
    main()
