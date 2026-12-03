#!/usr/bin/env python3
"""Package the verified root knowledge pair as a deterministic two-file overlay."""
import argparse
import hashlib
import json
from pathlib import Path
import zipfile


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    root = args.root.resolve(strict=True)
    target = args.output.resolve()
    if (root / "docs") == target or (root / "docs") in target.parents:
        raise SystemExit("Release archives must stay outside the public docs tree")
    inputs = []
    for name in ("llms.txt", "llms-full.txt"):
        data = (root / name).read_bytes()
        text = data.decode("utf-8", errors="strict")
        if not text.startswith("# ") or "\x00" in text:
            raise SystemExit("Invalid knowledge text: " + name)
        if (root / "docs" / name).read_bytes() != data:
            raise SystemExit("Root/docs knowledge drift: " + name)
        inputs.append((name, data))
    target.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(target, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name, data in inputs:
            item = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            item.compress_type = zipfile.ZIP_DEFLATED
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            archive.writestr(item, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    with zipfile.ZipFile(target) as archive:
        assert archive.namelist() == [name for name, _ in inputs]
        assert all(archive.read(name) == data for name, data in inputs)
        assert archive.testzip() is None
    result = {"file": target.name, "bytes": target.stat().st_size,
              "sha256": hashlib.sha256(target.read_bytes()).hexdigest(),
              "paths": [name for name, _ in inputs],
              "includes_runtime_or_release_manifest": False,
              "assembly_note": "After all overlays, run merge_knowledge_manifest.py against the final selected baseline; do not copy an older manifest."}
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
