"""Exercise real mirror protection against stale knowledge payloads."""
import importlib.util
import json
import pathlib
import subprocess
import tempfile

PUBLISHER = pathlib.Path(__file__).resolve().parents[1] / 'oz-publish-mirror.py'
SPEC = importlib.util.spec_from_file_location('mirror', PUBLISHER)
MIRROR = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MIRROR)


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(data, encoding='utf-8')


def fixture(root, canonical=True):
    repo, stage = root / 'repo', root / 'stage'
    repo.mkdir(); stage.mkdir()
    subprocess.run(['git', 'init', '-q', str(repo)], check=True)
    for name in MIRROR.KNOWLEDGE_FILES:
        text = '# Opportunity Zone\n\nCurrent ' + name + '\n'
        if canonical:
            write(repo / name, text)
        write(repo / 'docs' / name, text)
        write(stage / name, 'STALE GENERATED PAYLOAD\n')
    write(repo / 'README.md', '# Existing rich README\n')
    write(repo / 'docs/knowledge/OZ.md', '# Preserved concepts\n')
    write(stage / 'oz-031/web-resources.json', json.dumps({'version': '106', 'files': {'/llms.txt': ['105', 1], '/llms-full.txt': ['105', 1]}, 'core': []}))
    subprocess.run(['git', 'add', '.'], cwd=repo, check=True)
    return repo, stage


results = []
with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    expected = {name: (repo / name).read_bytes() for name in MIRROR.KNOWLEDGE_FILES}
    hashes = MIRROR.protect(repo, stage)
    assert all((stage / name).read_bytes() == data for name, data in expected.items())
    assert (stage / 'knowledge/OZ.md').read_bytes() == (repo / 'docs/knowledge/OZ.md').read_bytes()
    manifest = json.loads((stage / 'oz-031/web-resources.json').read_text())
    assert all('/' + name not in manifest['files'] and '/' + name not in manifest['core'] for name in expected)
    assert all(MIRROR.sha(stage / name) == digest for name, digest in hashes.items())
    results.append('PASS: paired root sources replace both stale payload files; independent knowledge registrations removed and unrelated protected content preserved')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    write(repo / 'docs/llms-full.txt', 'divergent docs copy\n')
    try:
        MIRROR.protect(repo, stage)
        raise AssertionError('Divergence not rejected')
    except RuntimeError as exc:
        assert 'Root/docs knowledge differs' in str(exc)
    results.append('PASS: root/docs drift aborts before mirror replacement')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    (repo / 'llms-full.txt').unlink()
    try:
        MIRROR.protect(repo, stage)
        raise AssertionError('Incomplete pair not rejected')
    except RuntimeError as exc:
        assert 'Incomplete canonical knowledge pair' in str(exc)
    results.append('PASS: incomplete canonical pair aborts')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp), canonical=False)
    MIRROR.protect(repo, stage)
    assert all((stage / name).read_bytes() == (repo / 'docs' / name).read_bytes() for name in MIRROR.KNOWLEDGE_FILES)
    results.append('PASS: legacy repository with no root pair preserves existing docs knowledge')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    write(stage / 'knowledge/OZ.md', '# Unrelated collision\n')
    try:
        MIRROR.protect(repo, stage)
        raise AssertionError('Unrelated collision not rejected')
    except RuntimeError as exc:
        assert 'Protected file collides with new deployment' in str(exc)
    results.append('PASS: unrelated protected collisions still abort')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    manifest_path = stage / 'oz-031/web-resources.json'
    manifest = json.loads(manifest_path.read_text())
    manifest['core'].append('/llms.txt')
    write(manifest_path, json.dumps(manifest))
    original = manifest_path.read_bytes()
    try:
        MIRROR.protect(repo, stage)
        raise AssertionError('Unexpected core knowledge not rejected')
    except RuntimeError as exc:
        assert 'Knowledge resources unexpectedly registered as core' in str(exc)
    assert manifest_path.read_bytes() == original
    results.append('PASS: unexpected knowledge core registration aborts without changing the core manifest')

print(json.dumps({'tests': results, 'status': 'PASS'}, indent=2))
