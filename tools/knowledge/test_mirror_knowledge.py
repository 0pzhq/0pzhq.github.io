"""Exercise real mirror protection against stale knowledge payloads."""
import importlib.util
import hashlib
import io
import json
import pathlib
import subprocess
import tempfile
import zipfile

PUBLISHER = pathlib.Path(__file__).resolve().parents[1] / 'oz-publish-mirror.py'
SPEC = importlib.util.spec_from_file_location('mirror', PUBLISHER)
MIRROR = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MIRROR)
MERGE_SPEC = importlib.util.spec_from_file_location('knowledge_merge', pathlib.Path(__file__).with_name('merge_knowledge_manifest.py'))
MERGE = importlib.util.module_from_spec(MERGE_SPEC)
MERGE_SPEC.loader.exec_module(MERGE)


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


def skill_fixture(repo, stage, historical=True):
    entries = []
    paths = []
    for name in ('opportunity-zone', 'oz-client'):
        rel = 'agent-skills/' + 'a' * 40 + '/' + name + '.zip'
        buffer = io.BytesIO()
        with zipfile.ZipFile(buffer, 'w') as archive:
            archive.writestr('SKILL.md', '---\nname: ' + name + '\ndescription: Fixture for integrity tests.\n---\n# Fixture\n')
        data = buffer.getvalue()
        for base in (repo, repo / 'docs'):
            target = base / rel; target.parent.mkdir(parents=True, exist_ok=True); target.write_bytes(data)
        entries.append({'name': name, 'description': 'Fixture for integrity tests.', 'type': 'archive',
                        'url': 'https://0pzhq.github.io/' + rel,
                        'digest': 'sha256:' + hashlib.sha256(data).hexdigest()})
        paths.append(rel)
    index = json.dumps({'$schema': MIRROR.SKILLS_SCHEMA, 'skills': entries})
    for base in (repo, repo / 'docs'):
        write(base / MIRROR.SKILLS_INDEX, index)
    write(stage / MIRROR.SKILLS_INDEX, '{"skills": []}\n')
    if historical:
        old = 'agent-skills/' + 'b' * 40 + '/opportunity-zone.zip'
        for base in (repo, repo / 'docs'):
            target = base / old; target.parent.mkdir(parents=True, exist_ok=True); target.write_bytes(data)
        paths.append(old)
    subprocess.run(['git', 'add', '.'], cwd=repo, check=True)
    return paths


def failure(repo, stage, message):
    try:
        MIRROR.protect(repo, stage)
        raise AssertionError('Expected protection failure: ' + message)
    except RuntimeError as exc:
        assert message in str(exc), str(exc)


def pinned_index(repo, publication='2a599092e56e20c49ed192c17a3b66821d810529', repository='0pzhq/0pzhq.github.io'):
    index = json.loads((repo / MIRROR.SKILLS_INDEX).read_text())
    for entry in index['skills']:
        artifact = entry['url'].split('/agent-skills/', 1)[1]
        entry['url'] = 'https://raw.githubusercontent.com/' + repository + '/' + publication + '/docs/agent-skills/' + artifact
    for base in (repo, repo / 'docs'):
        write(base / MIRROR.SKILLS_INDEX, json.dumps(index))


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

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    paths = skill_fixture(repo, stage)
    manifest_path = stage / 'oz-031/web-resources.json'
    manifest = json.loads(manifest_path.read_text())
    manifest['files']['/' + MIRROR.SKILLS_INDEX] = ['105', 1]
    write(manifest_path, json.dumps(manifest))
    hashes = MIRROR.protect(repo, stage)
    assert all((stage / path).read_bytes() == (repo / path).read_bytes() for path in [MIRROR.SKILLS_INDEX, *paths])
    assert '/' + MIRROR.SKILLS_INDEX not in json.loads(manifest_path.read_text())['files']
    assert all(path in hashes for path in paths)
    results.append('PASS: canonical Skills Index replaces stale payload; current and historical immutable archives survive the mirror outside application snapshots')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    paths = skill_fixture(repo, stage)
    (repo / paths[0]).unlink()
    failure(repo, stage, 'Missing paired discovery resource')
    results.append('PASS: a missing referenced archive aborts mirror preservation')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    paths = skill_fixture(repo, stage)
    (repo / 'docs' / paths[0]).write_bytes(b'drift')
    failure(repo, stage, 'Root/docs discovery differs')
    results.append('PASS: archive root/docs drift aborts before copying')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    paths = skill_fixture(repo, stage)
    for base in (repo, repo / 'docs'):
        (base / paths[0]).write_bytes(b'changed authoritative bytes')
    failure(repo, stage, 'Skill artifact digest mismatch')
    results.append('PASS: matching root/docs copies cannot bypass the published index digest')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    paths = skill_fixture(repo, stage)
    write(stage / paths[0], 'conflicting immutable payload\n')
    failure(repo, stage, 'Protected file collides with new deployment')
    results.append('PASS: immutable archive URL reuse with different payload bytes aborts')

with tempfile.TemporaryDirectory() as temp:
    repo, stage = fixture(pathlib.Path(temp))
    skill_fixture(repo, stage)
    index = json.loads((repo / MIRROR.SKILLS_INDEX).read_text())
    index['skills'][0]['url'] = 'https://example.com/agent-skills/' + 'a' * 40 + '/opportunity-zone.zip'
    for base in (repo, repo / 'docs'):
        write(base / MIRROR.SKILLS_INDEX, json.dumps(index))
    failure(repo, stage, 'Noncanonical skill artifact URL')
    results.append('PASS: an index cannot cause the publisher to copy an unrelated external artifact')

with tempfile.TemporaryDirectory() as temp:
    root = pathlib.Path(temp)
    repo, stage = fixture(root)
    paths = skill_fixture(repo, stage)
    pinned_index(repo)
    hashes = MIRROR.protect(repo, stage)
    assert all(path in hashes for path in paths)
    assets = MERGE.discovery_assets(repo)
    assert {item['path'] for item in assets} == {'/' + path for path in [MIRROR.SKILLS_INDEX, *paths]}
    assert sum(item.get('index_digest_verified') is True for item in assets) == 2
    results.append('PASS: immutable raw Knowledge-repository URLs map to the verified local archives in both publisher and deployment merge')
    write(repo / 'tools/private-looking-fixture.txt', 'Do not package unreferenced engineering files.\n')
    packager = pathlib.Path(__file__).with_name('package_knowledge.py')
    outputs = [root / 'first.zip', root / 'second.zip']
    for output in outputs:
        result = subprocess.run(['python3', str(packager), '--root', str(repo), '--output', str(output)], check=True, capture_output=True, text=True)
        report = json.loads(result.stdout)
        assert report['current_skill_artifacts'] == 2
    assert outputs[0].read_bytes() == outputs[1].read_bytes()
    with zipfile.ZipFile(outputs[0]) as archive:
        expected = {*MIRROR.KNOWLEDGE_FILES, MIRROR.SKILLS_INDEX, *paths[:2]}
        assert set(archive.namelist()) == expected
        assert all(archive.read(path) == (repo / path).read_bytes() for path in expected)
        assert archive.testzip() is None
    results.append('PASS: deterministic overlay resolves immutable raw URLs and contains exactly the knowledge pair, Skills Index, and its two current archives; history and engineering files are excluded')

for label, publication, repository in (
        ('moving branch', 'main', '0pzhq/0pzhq.github.io'),
        ('foreign repository', '2a599092e56e20c49ed192c17a3b66821d810529', '0pzhq/another-repository'),
        ('malformed commit pin', 'g' * 40, '0pzhq/0pzhq.github.io')):
    with tempfile.TemporaryDirectory() as temp:
        repo, stage = fixture(pathlib.Path(temp))
        skill_fixture(repo, stage)
        pinned_index(repo, publication, repository)
        failure(repo, stage, 'Noncanonical skill artifact URL')
        try:
            MERGE.discovery_assets(repo)
            raise AssertionError('Deployment merge accepted ' + label)
        except SystemExit as exc:
            assert 'Noncanonical skill artifact URL' in str(exc)
        results.append('PASS: publisher and deployment merge reject raw URLs with a ' + label)

print(json.dumps({'tests': results, 'status': 'PASS'}, indent=2))
