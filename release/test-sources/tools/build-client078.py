#!/usr/bin/env python3
"""Deterministically finalize the complete OZ-CLIENT-078 source component.

Python 3 standard library only. No network calls, dependency installation or
source-generation ancestor packages are required. The supplied app/ source is
authoritative. This script does not deploy or archive files.

  python3 tools/build-client078.py --source work/client078
  python3 tools/build-client078.py --source source --output build

The output directory contains app/ and, when supplied, the compatible root
_oz/engine.js. The neighboring parent receipt retains original resource revisions
for exactly preserved 077 files. Rebuilding the finalized tree is idempotent.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
from pathlib import Path

VERSION = "078"
LOGICAL_BASE = "/app/"
MUTABLE_FILES = {"build-info.json", "resources.json", "network.json", "runtime-config.json"}
MARKED_SUFFIXES = {".js", ".mjs", ".css", ".html"}
SCRIPT_FOOTER = re.compile(r"\s*/\* OZ resource \d{3,} \*/\s*$")
HTML_FOOTER = re.compile(r"\s*<!-- OZ resource \d{3,} -->\s*$")
WORKER_ENTRY = ["assets/shared.js", "assets/worker.js"]
IMPORT_RE = re.compile(r"(?:\b(?:import|export)\s[^;\n]*?\bfrom\s*|\bimport\s*\()([\"'])([^\"']+)\1")


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def write_json(path: Path, value: object) -> None:
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def stamp(path: Path, revision: str) -> None:
    text = path.read_text(encoding="utf-8")
    pattern = HTML_FOOTER if path.suffix == ".html" else SCRIPT_FOOTER
    # Remove existing release footers before writing one stable footer.
    while pattern.search(text):
        text = pattern.sub("", text)
    footer = f"<!-- OZ resource {revision} -->" if path.suffix == ".html" else f"/* OZ resource {revision} */"
    path.write_text(text.rstrip() + "\n\n" + footer + "\n", encoding="utf-8")


def worker_closure(app: Path, available: dict[str, list]) -> dict[str, list]:
    pending = [app / entry for entry in WORKER_ENTRY]
    closure: set[Path] = set()
    while pending:
        file = pending.pop().resolve()
        if file in closure:
            continue
        if not file.is_relative_to(app.resolve()) or not file.is_file():
            raise ValueError(f"Worker dependency escapes or is missing: {file}")
        closure.add(file)
        for match in IMPORT_RE.finditer(file.read_text(encoding="utf-8")):
            ref = match.group(2)
            if ref.startswith("."):
                pending.append((file.parent / ref.split("?", 1)[0]).resolve())
    names = sorted(LOGICAL_BASE + file.relative_to(app.resolve()).as_posix() for file in closure)
    return {name: available[name] for name in names}


def build(source: Path, output: Path, parent_receipt: Path) -> dict:
    source, output = source.resolve(), output.resolve()
    if not (source / "app/index.html").is_file():
        raise ValueError("--source must contain the complete app/ component")
    if source != output:
        output.mkdir(parents=True, exist_ok=True)
        shutil.copytree(source / "app", output / "app", dirs_exist_ok=True)
        if (source / "_oz/engine.js").is_file():
            (output / "_oz").mkdir(exist_ok=True)
            shutil.copyfile(source / "_oz/engine.js", output / "_oz/engine.js")
    app = output / "app"
    parent = json.loads(parent_receipt.read_text(encoding="utf-8"))
    expected = parent["files"]

    # One maintained runtime source; the worker copy stays within the legacy
    # immutable /app/assets/ graph while the raw boot avoids old asset caches.
    runtime = app / "_host/runtime.mjs"
    # Preserve the established worker runtime bytes unless the maintained
    # runtime source was deliberately changed in this release.
    if runtime.read_bytes() != (app / "assets/runtime-076.js").read_bytes():
        stamp(runtime, VERSION)
        shutil.copyfile(runtime, app / "assets/runtime-076.js")

    build_info = json.loads((app / "build-info.json").read_text(encoding="utf-8"))
    build_info.update({"schema": 1, "component": "client", "version": VERSION,
                       "parent": "077", "hostContract": 1, "protocol": "OZ-052",
                       "catalogTransport": "HTTPS", "resources": "/app/resources.json",
                       "runtimeConfig": "./runtime-config.json", "networkConfig": "./network.json"})
    write_json(app / "build-info.json", build_info)

    manifest = json.loads((app / "manifest.webmanifest").read_text(encoding="utf-8"))
    manifest.update({"version": VERSION, "id": "./", "start_url": "./", "scope": "./",
                     "latest_release_manifest": "./build-info.json"})
    write_json(app / "manifest.webmanifest", manifest)

    stamp(app / "index.html", VERSION)
    html = (app / "index.html").read_text(encoding="utf-8")
    body = re.search(r"<body[^>]*>(.*?)</body>", html, flags=re.S)
    if not body:
        raise ValueError("Client entry has no body")
    shell = json.loads((app / "shell.json").read_text(encoding="utf-8"))
    shell.update({"hostContract": 1, "body": body.group(1), "_ozResource": VERSION})
    write_json(app / "shell.json", shell)

    # Catalogs retain their own content-addressed descriptors and lazy transfer
    # workflow. Runtime/network configuration remains mutable without requiring
    # a resource-inventory rebuild. The HTML binary aliases index.html exactly.
    files: dict[str, list] = {}
    for file in sorted(app.rglob("*")):
        if not file.is_file():
            continue
        relative = file.relative_to(app).as_posix()
        if relative.startswith("catalog/") or relative in MUTABLE_FILES or relative == "_host/index.bin":
            continue
        logical = LOGICAL_BASE + relative
        data = file.read_bytes()
        old = expected.get(logical)
        preserved = old is not None and sha(data) == old["sha256"]
        revision = old["revision"] if preserved else VERSION
        if not preserved and file.suffix in MARKED_SUFFIXES:
            stamp(file, revision)
            data = file.read_bytes()
        files[logical] = [revision, len(data)]

    missing = set(expected) - set(files)
    if missing:
        raise ValueError("Required parent resources were removed: " + ", ".join(sorted(missing)))
    resources = {"component": "client", "version": VERSION, "core": sorted(files),
                 "files": files, "workerRevision": VERSION,
                 "workers": worker_closure(app, files)}
    required_workers = {"/app/assets/shared.js", "/app/assets/worker.js", "/app/assets/protocol-controllers.js",
                        "/app/assets/runtime-076.js", "/app/assets/transport-errors-076.js"}
    if not required_workers.issubset(resources["workers"]):
        raise ValueError("Immutable worker graph is incomplete")
    write_json(app / "resources.json", resources)
    shutil.copyfile(app / "index.html", app / "_host/index.bin")

    for name in ("network.json", "runtime-config.json", "icon192.png", "icon512.png", "_host/boot.mjs",
                 "_host/engine.js", "_host/runtime.mjs", "shared/verify-schnorr.mjs", "shared/secp256k1.wasm"):
        if not (app / name).is_file():
            raise ValueError(f"Required deployment file is absent: {name}")
    if (app / "_host/index.bin").read_bytes() != (app / "index.html").read_bytes():
        raise ValueError("Portable HTML byte alias differs from index.html")
    records = [{"path": "app/" + file.relative_to(app).as_posix(), "bytes": file.stat().st_size,
                "sha256": sha(file.read_bytes())} for file in sorted(app.rglob("*")) if file.is_file()]
    if (output / "_oz/engine.js").is_file():
        file = output / "_oz/engine.js"
        records.append({"path": "_oz/engine.js", "bytes": file.stat().st_size, "sha256": sha(file.read_bytes())})
    records.sort(key=lambda row: row["path"])
    return {"schema": 1, "component": "OZ-CLIENT-078", "parent": "OZ-CLIENT-077",
            "coreResources": len(files), "workerResources": len(resources["workers"]),
            "deploymentFiles": len(records), "files": records,
            "manifestSha256": sha((app / "resources.json").read_bytes()),
            "indexSha256": sha((app / "index.html").read_bytes()),
            "sourceTreeSha256": sha(json.dumps(records, ensure_ascii=False, separators=(",", ":")).encode())}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--parent-receipt", type=Path, default=Path(__file__).with_name("client078-parent-resources.json"))
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    receipt = build(args.source, args.output or args.source, args.parent_receipt)
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        write_json(args.report, receipt)
    print(json.dumps({key: value for key, value in receipt.items() if key != "files"}, indent=2))


if __name__ == "__main__":
    main()
