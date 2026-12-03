#!/usr/bin/env python3
"""Package verified knowledge and current skill discovery as a minimal overlay."""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import zipfile


def discovery_rules():
    """Share the mirror's integrity rules without adding a runtime dependency."""
    source = Path(__file__).resolve().parents[1] / "oz-publish-mirror.py"
    spec = importlib.util.spec_from_file_location("oz_mirror_resource_rules", source)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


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
    rules = discovery_rules()
    try:
        resources = rules.discovery_resources(root, include_history=False)
    except RuntimeError as exc:
        raise SystemExit(str(exc)) from exc
    if not resources:
        raise SystemExit("The LEAP 5 overlay requires its Skills Index and referenced archives")
    for name, path in sorted(resources.items()):
        inputs.append((name, path.read_bytes()))
    if target.suffix != ".zip" or any(target == (root / name).resolve() for name, _ in inputs):
        raise SystemExit("Output must be a separate .zip release archive")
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
              "skills_index": rules.SKILLS_INDEX,
              "current_skill_artifacts": len(resources) - 1,
              "includes_runtime_or_release_manifest": False,
              "assembly_note": "After all overlays, run merge_knowledge_manifest.py against the final selected baseline; do not copy an older manifest."}
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
