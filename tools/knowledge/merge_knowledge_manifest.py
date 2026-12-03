#!/usr/bin/env python3
"""Detach independent root knowledge documents from an existing OZ web snapshot.

Run against the FINAL assembled deployment after applying the two-file overlay.
Default is a read-only plan. --apply removes only two non-core files-map entries.
No release number, runtime, client manifest or other resource entry is changed.
This does NOT repair already committed service-worker snapshots or cached objects.
"""

import argparse
import copy
import hashlib
import json
import os
from pathlib import Path
import stat
import tempfile

PATHS = ("/llms.txt", "/llms-full.txt")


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
    if any(path in document["core"] for path in PATHS):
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
    removed = {path: updated["files"].pop(path) for path in PATHS if path in updated["files"]}
    # Explicit semantic guard: removal of only these two entries is the complete change.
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
