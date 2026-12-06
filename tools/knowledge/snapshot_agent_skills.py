#!/usr/bin/env python3
"""Snapshot the two skills and their documentation closure from one Agent commit.

Read only committed public source. Documentation is copied to an independent
staging directory; runtime and executable links stay pinned repository links.
"""
import argparse
import hashlib
import json
import posixpath
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

from build_agent_skills import LINK, REPO, SKILLS, json_bytes

LICENSE_NAMES = {"LICENSE", "LICENSE.md", "LICENSE.txt", "COPYING", "COPYING.md", "COPYING.txt"}


def git(repository, *args):
    return subprocess.check_output(["git", "-C", str(repository), *args])


def snapshot(repository, ref, output, manifest_path):
    commit = git(repository, "rev-parse", "--verify", ref + "^{commit}").decode().strip()
    tree = {}
    for record in git(repository, "ls-tree", "-rz", "--full-tree", commit).split(b"\0"):
        if not record:
            continue
        metadata, path = record.split(b"\t", 1)
        mode, kind, blob = metadata.decode().split()
        tree[path.decode()] = (mode, kind, blob)
    package = json.loads(git(repository, "show", commit + ":package.json"))
    queue = set(SKILLS.values()) | {"NOTICE.md", "docs/SOURCE-PROVENANCE.json", "docs/THIRD-PARTY-NOTICES.txt"}
    queue.update(path for path in LICENSE_NAMES if path in tree)
    sources, external = {}, {}

    def item(path, data, blob):
        return {"path": path, "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest(),
                "gitBlobSha": blob, "url": f"https://raw.githubusercontent.com/{REPO}/{commit}/{path}"}

    while queue:
        path = sorted(queue)[0]
        queue.remove(path)
        if path in sources:
            continue
        if path not in tree or tree[path][1] != "blob" or tree[path][0] not in {"100644", "100755"}:
            raise ValueError("Missing or unsafe committed documentation: " + path)
        mode, _, blob = tree[path]
        data = git(repository, "cat-file", "blob", blob)
        data.decode("utf-8", errors="strict")
        sources[path] = (data, item(path, data, blob))
        if not path.endswith(".md"):
            continue
        for target in LINK.findall(data.decode()):
            parts = urlsplit(target)
            if parts.scheme or parts.netloc or not parts.path:
                continue
            resolved = posixpath.normpath(posixpath.join(posixpath.dirname(path), unquote(parts.path)))
            if resolved.startswith(("/", "../")) or "\\" in resolved:
                raise ValueError(f"Unsafe local link: {path} -> {target}")
            if resolved in tree:
                mode, kind, blob = tree[resolved]
                if kind != "blob" or mode not in {"100644", "100755"}:
                    raise ValueError("Unsafe local reference: " + resolved)
                if (resolved in LICENSE_NAMES or resolved.endswith((".md", ".txt", ".json"))) and not resolved.startswith(("src/", "client/", "test/", "qualification/")):
                    queue.add(resolved)
                else:
                    content = git(repository, "cat-file", "blob", blob)
                    external[resolved] = item(resolved, content, blob)
            elif any(candidate.startswith(resolved.rstrip("/") + "/") for candidate in tree):
                external[resolved] = {"path": resolved, "url": f"https://github.com/{REPO}/tree/{commit}/{resolved}"}
            else:
                raise ValueError(f"Broken local link: {path} -> {target}")

    manifest = {"schema": "oz-agent-skills-source-manifest-v1", "repository": REPO,
                "sourceCommit": commit, "sourceRelease": "OZ-AGENT-003 / " + package["version"],
                "acquisition": "Committed public Git source; exact Git blob bytes and SHA-256",
                "files": [sources[path][1] for path in sorted(sources)],
                "externalImplementationReferences": [external[path] for path in sorted(external) if path.startswith(("src/", "client/"))],
                "externalRepositoryReferences": [external[path] for path in sorted(external) if not path.startswith(("src/", "client/"))]}
    for path, (data, _) in sources.items():
        target = output / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_bytes(json_bytes(manifest))
    return {"sourceCommit": commit, "sourceRelease": manifest["sourceRelease"],
            "documents": len(sources), "repositoryReferences": len(external)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source-repo", type=Path, required=True)
    parser.add_argument("--source-ref", required=True, help="Reviewed commit or release ref")
    parser.add_argument("--output", type=Path, required=True, help="Separate source staging directory")
    parser.add_argument("--manifest", type=Path, default=Path(__file__).with_name("agent-skills-source.json"))
    args = parser.parse_args()
    if args.output.resolve() == args.source_repo.resolve():
        parser.error("output must be separate from the source checkout")
    print(json.dumps(snapshot(args.source_repo, args.source_ref, args.output, args.manifest), indent=2))


if __name__ == "__main__":
    main()
