#!/usr/bin/env python3
"""Deterministically package public skills, supporting documents and contracts.

No service is installed or invoked. Sources must match the reviewed manifest.
Existing source-pinned archives are immutable: differing bytes cause an error.
"""
import argparse
import hashlib
import io
import json
import posixpath
import re
import stat
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit, urlunsplit
from urllib.request import Request, urlopen
import zipfile

SCHEMA = "https://schemas.agentskills.io/discovery/0.2.0/schema.json"
REPO = "0pzhq/oz-agent"
INDEX_PATH = ".well-known/agent-skills/index.json"
SKILLS = {"opportunity-zone": "skills/opportunity-zone/SKILL.md", "oz-client": "SKILL.md"}
LINK = re.compile(r"\[[^\]]*\]\(([^\s)]+)(?:\s+[^)]*)?\)")
SECRET = re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{30,}")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def json_bytes(value):
    return (json.dumps(value, indent=2, ensure_ascii=False) + "\n").encode("utf-8")


def frontmatter(data):
    text = data.decode("utf-8", errors="strict")
    match = re.match(r"\A---\n(.*?)\n---\n", text, re.S)
    if not match:
        raise ValueError("Missing YAML frontmatter")
    values = {}
    for line in match.group(1).splitlines():
        key, separator, value = line.partition(":")
        if not separator or key not in {"name", "description"}:
            raise ValueError("Frontmatter changed; review parser before packaging")
        values[key] = value.strip()
    name = values.get("name", "")
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name) or len(name) > 64:
        raise ValueError("Invalid skill name")
    if not 1 <= len(values.get("description", "")) <= 1024:
        raise ValueError("Invalid description")
    return values, match.group(0)


def relocate_links(data, source_path, packaged_path, destinations, manifest, records):
    """Relocate only Markdown link destinations after moving a skill to ZIP root."""
    text = data.decode("utf-8")
    external = {item["path"]: item["url"] for item in
                manifest.get("externalImplementationReferences", []) + manifest.get("externalRepositoryReferences", [])}

    def replace(match):
        target = match.group(1)
        parts = urlsplit(target)
        if parts.scheme or parts.netloc or not parts.path:
            return match.group(0)
        resolved = posixpath.normpath(posixpath.join(posixpath.dirname(source_path), unquote(parts.path)))
        if resolved.startswith("../") or resolved.startswith("/") or "\\" in resolved:
            raise ValueError(f"Unsafe source reference: {source_path} -> {target}")
        if resolved in destinations:
            path = posixpath.relpath(destinations[resolved], posixpath.dirname(packaged_path) or ".")
            destination = urlunsplit(("", "", path, parts.query, parts.fragment))
        elif resolved in external:
            parsed = urlsplit(external[resolved])
            destination = urlunsplit((parsed.scheme, parsed.netloc, parsed.path, parts.query, parts.fragment))
        else:
            raise ValueError(f"Reference missing from source manifest: {source_path} -> {target}")
        if destination != target:
            records.append({"packagedPath": packaged_path, "from": target, "to": destination,
                            "kind": "markdown-link-destination-only"})
        start, end = match.start(1) - match.start(), match.end(1) - match.start()
        return match.group(0)[:start] + destination + match.group(0)[end:]

    return LINK.sub(replace, text).encode("utf-8")


def check_local_links(files):
    local, external = [], []
    for path, data in files.items():
        text = data.decode("utf-8", errors="strict")
        if SECRET.search(text):
            raise ValueError(f"Potential credential in {path}")
        if path.endswith(".json"):
            json.loads(text)
        if not path.endswith(".md"):
            continue
        for target in LINK.findall(text):
            parts = urlsplit(target)
            if parts.scheme or parts.netloc:
                external.append({"from": path, "url": target})
                continue
            resolved = posixpath.normpath(posixpath.join(posixpath.dirname(path), unquote(parts.path))) if parts.path else path
            if resolved.startswith("../") or resolved.startswith("/") or resolved not in files:
                raise ValueError(f"Unresolved supporting reference: {path} -> {target}")
            if parts.fragment:
                headings = []
                for heading in re.findall(r"^#{1,6}\s+(.+)$", files[resolved].decode("utf-8"), re.M):
                    headings.append(re.sub(r"[^\w\- ]", "", heading.lower()).replace(" ", "-"))
                if unquote(parts.fragment) not in headings:
                    raise ValueError(f"Missing reference anchor: {path} -> {target}")
            local.append({"from": path, "target": target, "resolved": resolved})
    return local, external


def make_zip(files):
    output = io.BytesIO()
    with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_STORED) as archive:
        for path in sorted(files):
            parts = PurePosixPath(path).parts
            if not parts or path.startswith("/") or ".." in parts or "\\" in path:
                raise ValueError("Unsafe archive path: " + path)
            info = zipfile.ZipInfo(path, (1980, 1, 1, 0, 0, 0))
            info.create_system = 3
            info.external_attr = (stat.S_IFREG | 0o644) << 16
            info.compress_type = zipfile.ZIP_STORED
            archive.writestr(info, files[path])
    data = output.getvalue()
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        if "SKILL.md" not in archive.namelist() or archive.testzip() is not None:
            raise ValueError("Invalid archive")
        if len(set(archive.namelist())) != len(archive.namelist()):
            raise ValueError("Duplicate archive entries")
        for info in archive.infolist():
            if not stat.S_ISREG(info.external_attr >> 16) or (info.external_attr >> 16) & 0o111:
                raise ValueError("Archive contains executable or special file")
        if {name: archive.read(name) for name in archive.namelist()} != files:
            raise ValueError("Archive round-trip mismatch")
    return data


def load_sources(source_dir, manifest):
    commit = manifest["sourceCommit"]
    if not re.fullmatch(r"[0-9a-f]{40}", commit) or manifest["repository"] != REPO:
        raise ValueError("Manifest must pin the public oz-agent repository commit")
    sources = {}
    for item in manifest["files"]:
        path = item["path"]
        if PurePosixPath(path).is_absolute() or ".." in PurePosixPath(path).parts:
            raise ValueError("Unsafe source path")
        local = source_dir / path
        if local.is_symlink():
            raise ValueError("Symlink source rejected")
        data = local.read_bytes()
        blob = hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()
        if digest(data) != item["sha256"] or len(data) != item["bytes"] or blob != item["gitBlobSha"]:
            raise ValueError("Source integrity mismatch: " + path)
        data.decode("utf-8", errors="strict")
        sources[path] = data
    return sources


def build_package(name, source_files, manifest):
    commit = manifest["sourceCommit"]
    prefix = "source/" if name == "opportunity-zone" else ""
    source_paths = {prefix + path: path for path in source_files}
    destinations = {path: prefix + path for path in source_files}
    if name == "opportunity-zone":
        source_paths["SKILL.md"] = SKILLS[name]
        destinations[SKILLS[name]] = "SKILL.md"
        reference_prefix = "skills/opportunity-zone/references/"
        for path in source_files:
            if path.startswith(reference_prefix):
                alias = "references/" + path.removeprefix(reference_prefix)
                source_paths[alias] = path
                destinations[path] = alias
    transformations = []
    files = {}
    for packaged_path, source_path in source_paths.items():
        data = source_files[source_path]
        files[packaged_path] = (relocate_links(data, source_path, packaged_path, destinations, manifest, transformations)
                               if source_path.endswith(".md") else data)
    metadata, original_frontmatter = frontmatter(source_files[SKILLS[name]])
    current_metadata, current_frontmatter = frontmatter(files["SKILL.md"])
    if metadata != current_metadata or original_frontmatter != current_frontmatter or metadata["name"] != name:
        raise ValueError("Entry skill metadata changed")
    files["DISCOVERY-PACKAGE.md"] = (
        f"# {name}: discovery transport package\n\n"
        "This archive contains public skill instructions, supporting documentation and API contracts. "
        "It is not an OZ-AGENT installation, hosted API, MCP endpoint or execution service. "
        "Commands in the source documentation apply only to a separate compatible installed OZ-AGENT release "
        "and require the user's authorization. Retrieval, verification and extraction grant no authority to act.\n\n"
        f"Authoritative repository: https://github.com/{REPO}\n\n"
        f"Source commit: `{commit}`. Source release: `{manifest['sourceRelease']}`.\n\n"
        "The root SKILL.md is derived automatically from its authoritative source. "
        "Only Markdown link destinations needed for transport are changed; frontmatter and operational instructions "
        "remain unchanged. Implementation references in API.md point to immutable public repository source. "
        "PACKAGE-PROVENANCE.json records original and packaged hashes and every destination rewrite. "
        "Supporting Markdown references resolve inside this archive; public product and taxonomy references remain external.\n\n"
        "No runtime, dependencies, catalog payload, private state, credentials or executable scripts are bundled. "
        "Public build and source documentation describes the separately distributed service, "
        "not a runtime contained in this archive. Preserve the original notices; this packaging grants no new license.\n"
    ).encode()
    local_links, external_links = check_local_links(files)
    provenance = {
        "schema": "oz-agent-skills-transport-provenance-v1", "skill": name,
        "repository": REPO, "sourceCommit": commit, "sourceRelease": manifest["sourceRelease"],
        "entrySourcePath": SKILLS[name], "sourceFiles": manifest["files"],
        "externalImplementationReferences": manifest.get("externalImplementationReferences", []),
        "externalRepositoryReferences": manifest.get("externalRepositoryReferences", []),
        "transformations": transformations,
        "packagedFiles": [{"path": path, "bytes": len(data), "sha256": digest(data)} for path, data in sorted(files.items())],
        "zipEncoding": "ZIP_STORED; sorted entries; 1980-01-01; regular files 0644; no directories/symlinks",
    }
    files["PACKAGE-PROVENANCE.json"] = json_bytes(provenance)
    archive = make_zip(files)
    if archive != make_zip(files):
        raise ValueError("Non-deterministic archive")
    return archive, metadata, {"name": name, "bytes": len(archive), "sha256": digest(archive),
        "entries": len(files), "uncompressedBytes": sum(len(data) for data in files.values()),
        "localReferences": local_links, "externalReferences": external_links,
        "transformations": transformations, "frontmatterUnchanged": True,
        "deterministicRebuild": True, "safeArchiveEntries": True, "noExecutables": True,
        "credentialPatternScan": "PASS", "requiredRootSkill": True}


def validate_index(index):
    if set(index) != {"$schema", "skills"} or index["$schema"] != SCHEMA or not isinstance(index["skills"], list):
        raise ValueError("Invalid v0.2.0 index root")
    seen = set()
    for skill in index["skills"]:
        if set(skill) != {"name", "description", "type", "url", "digest"}:
            raise ValueError("Unexpected skill fields")
        if skill["name"] in seen or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", skill["name"]) or len(skill["name"]) > 64:
            raise ValueError("Invalid or duplicate name")
        seen.add(skill["name"])
        if not 1 <= len(skill["description"]) <= 1024 or skill["type"] != "archive":
            raise ValueError("Invalid skill description/type")
        url = urlsplit(skill["url"])
        if url.scheme != "https" or not url.netloc or url.query or url.fragment or not url.path.endswith(".zip"):
            raise ValueError("Invalid artifact URL")
        if not re.fullmatch(r"sha256:[0-9a-f]{64}", skill["digest"]):
            raise ValueError("Invalid digest")
    if seen != set(SKILLS):
        raise ValueError("Expected the two authoritative skills")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source-dir", type=Path, required=True)
    parser.add_argument("--manifest", type=Path, default=Path(__file__).with_name("agent-skills-source.json"))
    parser.add_argument("--output-root", type=Path, required=True)
    parser.add_argument("--artifact-base", "--artifact-origin", dest="artifact_base", default="https://0pzhq.github.io",
                        help="HTTPS artifact base URL; may include an immutable repository commit and deployment-root path")
    parser.add_argument("--revision", default="", help="New filename suffix when packaging changes for the same source commit")
    parser.add_argument("--mirror-docs", action="store_true")
    parser.add_argument("--archives-only", action="store_true", help="Publish immutable archives first; leave the current index untouched")
    parser.add_argument("--verify-external", action="store_true", help="GET and hash immutable external implementation references")
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    if args.revision and not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", args.revision):
        parser.error("Invalid revision")
    origin = urlsplit(args.artifact_base)
    if (origin.scheme != "https" or not origin.netloc or origin.username or origin.password or origin.query or origin.fragment
            or "\\" in unquote(origin.path) or any(part in (".", "..") for part in unquote(origin.path).split("/"))):
        parser.error("artifact-base must be an absolute HTTPS URL without credentials, query, fragment or traversal")
    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    sources = load_sources(args.source_dir, manifest)
    base = "agent-skills/" + manifest["sourceCommit"]
    suffix = "-" + args.revision if args.revision else ""
    index, results, writes = {"$schema": SCHEMA, "skills": []}, [], []
    for name in SKILLS:
        archive, metadata, report = build_package(name, sources, manifest)
        path = base + "/" + name + suffix + ".zip"
        index["skills"].append({"name": name, "description": metadata["description"], "type": "archive",
            "url": args.artifact_base.rstrip("/") + "/" + path, "digest": "sha256:" + digest(archive)})
        report["path"] = path
        results.append(report)
        writes.append((path, archive))
    validate_index(index)
    external_checks = []
    if args.verify_external:
        for item in manifest["externalImplementationReferences"]:
            with urlopen(Request(item["url"], headers={"User-Agent": "OZ-LEAP5-skills-validator"}), timeout=30) as response:
                data = response.read(2_000_001)
                check = {"url": item["url"], "status": response.status, "contentType": response.headers.get("Content-Type"),
                         "bytes": len(data), "sha256": digest(data)}
            if check["status"] != 200 or len(data) != item["bytes"] or digest(data) != item["sha256"]:
                raise ValueError("External implementation source mismatch: " + item["url"])
            external_checks.append(check)
    roots = [args.output_root] + ([args.output_root / "docs"] if args.mirror_docs else [])
    for root in roots:
        for path, data in writes:
            destination = root / path
            if destination.exists() and destination.read_bytes() != data:
                raise ValueError("Immutable artifact collision: " + str(destination) + ". Use a new --revision.")
    for root in roots:
        for path, data in writes:
            target = root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
        if not args.archives_only:
            target = root / INDEX_PATH
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(json_bytes(index))
    result = {"result": "PASS", "sourceCommit": manifest["sourceCommit"], "sourceRelease": manifest["sourceRelease"],
        "sourceManifestSha256": digest(args.manifest.read_bytes()), "sourceFilesVerified": len(sources),
        "index": {"written": not args.archives_only, "path": INDEX_PATH, "schema": SCHEMA, "bytes": len(json_bytes(index)), "sha256": digest(json_bytes(index)),
                  "validation": "Normative RFC v0.2.0 requirements; schema URI is an opaque identifier"},
        "archives": results, "externalImplementationChecks": external_checks,
        "immutableWritePolicy": "Refuse different bytes at existing source-commit/package-revision paths"}
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_bytes(json_bytes(result))
    print(json.dumps({"result": "PASS", "sourceFiles": len(sources), "archives": [
        {key: report[key] for key in ("name", "path", "bytes", "sha256", "entries")} for report in results], "index": result["index"]}, indent=2))


if __name__ == "__main__":
    main()
