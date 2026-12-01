#!/usr/bin/env python3
"""Package only changed/new app files over the verified 077 parent and release evidence."""
from pathlib import Path
import hashlib, json, shutil, subprocess, tempfile, zipfile
from datetime import datetime
from zoneinfo import ZoneInfo

ROOT=Path(__file__).resolve().parents[1]
PARENT=ROOT/'work/parent077'
CANDIDATE=ROOT/'work/client078'
STAGE=ROOT/'work/overlay078'
OUTPUT=ROOT/'deliverables/OZ-CLIENT-078-OVERLAY.zip'
def sha(data): return hashlib.sha256(data).hexdigest()
def files(root): return {p.relative_to(root).as_posix():p.read_bytes() for p in root.rglob('*') if p.is_file()}
def write_json(path,value):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(value,indent=2,ensure_ascii=False)+'\n')

a,b=({k:v for k,v in files(root).items() if k.startswith('app/')} for root in [PARENT,CANDIDATE])
assert not set(a)-set(b),'Overlay would require deleting parent files'
assert json.loads(a['app/build-info.json'])['version']=='077'
assert json.loads(b['app/build-info.json'])['version']=='078'
assert json.loads(b['app/build-info.json'])['parent']=='077'
changed={k:v for k,v in b.items() if a.get(k)!=v}
assert len(changed)==13,(len(changed),list(changed))
assert b['app/index.html']==b['app/_host/index.bin']
resources=json.loads(b['app/resources.json'])
assert resources['version']=='078' and resources['workerRevision']=='078'
assert len(resources['core'])==len(set(resources['core']))==len(resources['files'])==94
for name,(revision,size) in resources['files'].items():
    data=b[name.removeprefix('/')]
    assert len(data)==size,(name,len(data),size)
    if name.endswith(('.js','.mjs','.css','.html')):
        tail=f'<!-- OZ resource {revision} -->' if name.endswith('.html') else f'/* OZ resource {revision} */'
        assert data.decode().rstrip().endswith(tail),name
for name,entry in resources['workers'].items(): assert resources['files'][name]==entry
for name in changed:
    if name.endswith(('.js','.mjs')): subprocess.run(['node','--check',str(CANDIDATE/name)],check=True,capture_output=True)

report_paths=[
 'evidence/geoip/geoip-contract-results.json','evidence/geoip/public-ip-tests.json',
 'evidence/geoip/pins-integration-results.json','evidence/geoip/pin-manager-dom-results.json',
 'evidence/pins/pins-078-results.json','evidence/browser/live-078-results.json',
 'evidence/browser/deployment078-contracts-results.json','evidence/browser/http078-delivery-results.json',
 'evidence/geoip/geographic-coordinator-results.json']
reports={}
for name in report_paths:
    value=json.loads((ROOT/name).read_text())
    assert value.get('result')=='PASS' or value.get('passed') is True,(name,'not passed')
    reports[name]=value
    for key,digest in value.get('sourceHashes',{}).items():
        candidate=CANDIDATE/'app/assets'/key
        if candidate.is_file(): assert sha(candidate.read_bytes())==digest,(name,key,'stale hash')
    for key,digest in value.get('loaded_sha256',{}).items(): assert sha(b[key])==digest,(name,key,'stale live hash')
assert reports['evidence/browser/live-078-results.json']['source_changed_during_run']==[]
assert reports['evidence/browser/deployment078-contracts-results.json']['candidate_manifest_sha256']==sha(b['app/resources.json'])
http=reports['evidence/browser/http078-delivery-results.json']
assert http['http_requests']==294 and all(row['result']=='PASS' for row in http['results'])

if STAGE.exists(): shutil.rmtree(STAGE)
STAGE.mkdir(parents=True)
for name,data in changed.items():
    target=STAGE/name;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(data)

unit_paths=report_paths[:5]
unit_count=sum(len(reports[name]['checks']) for name in unit_paths)
coordinator_count=len(reports['evidence/geoip/geographic-coordinator-results.json']['checks'])
manifest={'component':'OZ-CLIENT-078','parent':'OZ-CLIENT-077','kind':'incremental-overlay',
 'date':'2026-12-01','deployment_files':len(changed),'new_files':sum(k not in a for k in changed),'replaced_files':sum(k in a for k in changed),'deleted_files':[],
 'parent_archives':{p.name:{'bytes':p.stat().st_size,'sha256':sha(p.read_bytes())} for p in sorted((ROOT/'inputs').glob('*.zip')) if 'SOURCE' not in p.name},
 'resource_manifest_sha256':sha(b['app/resources.json']),
 'files':[{'path':k,'bytes':len(v),'sha256':sha(v),'parent_sha256':sha(a[k]) if k in a else None} for k,v in sorted(changed.items())]}
write_json(STAGE/'release/overlay-manifest.json',manifest)
for name in report_paths+['evidence/pins/country-data-provenance.json','evidence/browser/native-browser-blocked.json','evidence/browser/local-origin-admission.json']:
    target=STAGE/'release/qualification'/Path(name).name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/name,target)
# Retain the implementation tests and exact build tools used to make this release.
# They are qualification source records, with workspace-relative dependencies;
# they do not run or deploy simply by extracting the overlay.
for folder in ['evidence/geoip','evidence/pins','evidence/browser']:
    for src in (ROOT/folder).iterdir():
        if src.suffix in ['.mjs','.py'] and 'legacy' not in src.name:
            dst=STAGE/'release/test-sources'/folder/src.name;dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src,dst)
for name in ['tools/build-client078.py','tools/client078-parent-resources.json','tools/package-client078.py']:
    dst=STAGE/'release/test-sources'/name;dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/name,dst)
for name in ['qualification/bootstrap/dom_environment.mjs','qualification/connectivity/local_geoip_bridge.py','qualification/connectivity/live_mqtt_probe.py']:
    src=ROOT/'work/support076'/name
    dst=STAGE/'release/test-sources/work/support076'/name;dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src,dst)
shutil.copyfile(PARENT/'app/assets/pins.js',STAGE/'release/test-sources/pins-parent077.js')

readme=f'''# OZ-CLIENT-078 — Geo-IP and Pins overlay

Release date: **1 December 2026** (Asia/Jerusalem). Parent: **OZ-CLIENT-077**.

This is an incremental overlay: **13 deployment files — 11 replacements and two new modules**. Apply it over a complete 077 installation. It is not a standalone client or an overlay directly over 076.

## Deploy

1. Merge the archive's `app/` directory into your existing 077 `app/`, replacing matching files and adding the two new modules. Keep the other existing client files. Deploy all 13 files together. If your host cannot publish atomically, transfer the assets first and publish `resources.json` and `build-info.json` after the other files.
2. Keep `app/_host/index.bin` byte-for-byte as supplied. It is the portable HTML alias used by the existing hosting contract.
3. Reload existing OZ tabs and confirm the running badge says **078**. Keep site data: the migration preserves existing Pins and identities.
4. For the final graphical smoke check, open a fresh profile and the Pins screen. After the connection and lookup complete, expect **HOME plus CC-1, CC-2, CC-3, CC-4**. For an IL lookup, these are **IL-1 through IL-4**. Edit HOME and a district, select a map point or city, save, then reload. Test one existing profile as well.

`README-OZ-CLIENT-078.md` and `release/` are release documentation and evidence; only the archive's `app/` files are deployment payload.

The live qualification used the existing **OZ-SERVER-054**, its DB-IP City Lite database, and the existing `oz-geoip-1` contract. This client overlay does not require a new server protocol or a new authorization key.

## First visit and existing-user migration

- The client requests its public address once from the configured HTTPS IP-echo service. It validates IPv4/IPv6 before including the address in the authenticated MQTT Geo-IP query.
- If the echo service is unavailable, the query uses the broker-observed connection address. An explicit address that cannot produce usable geography can also fall back to that connection address within the bounded retry budget.
- A usable server location configures HOME and repairs identifiable Pins without a valid location. Existing valid manual locations, names, enabled states and requested ranges are preserved.
- Every profile missing the four-slot country set receives it, including profiles whose HOME was already valid before 078. New generated Pins are enabled and use the current widest supported range: GeoHash precision **3**.
- When the server knows a recognized country but has no usable point, the bundled country catalogue supplies a representative starting area. The UI says **Approximate country area**. It is a discovery starting point, not a claim about the user's precise position.
- The automatic path does not request GPS permission. Raw public IP addresses are transient and are not stored in Pins or diagnostic snapshots.

The four default cells form an adjacent **2×2 square**: **1 = NW, 2 = NE, 3 = SW, 4 = SE**. They are discovery areas, not official administrative districts or guaranteed coverage of the whole country. HOME normally overlaps one of these four cells, so **five Pins can correctly produce four deduplicated subscriptions**.

An existing manually positioned HOME remains the grid anchor. Its known saved country provenance takes priority; otherwise the lookup country supplies the label, without reverse-geocoding the manually chosen point. The generated set is a persistent starting configuration and does not silently follow later travel or overwrite a user's edits.

## Persistence and recovery

The migration stores a stable four-slot plan before writing its rows. Reloads, duplicate replies, concurrent 078 tabs and interrupted writes resume the same IDs. Corrupt or missing planned records are repaired. Deliberately deleted generated Pins have tombstones and remain deleted; renamed, moved or disabled Pins retain those choices.

New generated Pins also carry the older completion marker so a still-open 077 tab can write a deletion tombstone that 078 understands. Refresh old tabs for full 078 behavior, particularly for existing user Pins adopted into the set without rewriting their records.

Unknown country information, unavailable databases, exhausted requests and failed storage writes remain visible as unresolved. The client does not report success until the required Pin state is persisted. A **Retry location** action starts another bounded sequence; it does not create a polling watchdog.

## Pin editor fixes

- HOME now supports map and coordinate placement, alongside the explicit device/manual-area controls.
- Choosing **Use city** commits the city's coordinates; it no longer only pans the map.
- Add Pin starts from the usable HOME/source location when available. A late Geo-IP reply cannot overwrite a point or name the user has entered.
- Saving a valid point works when map tiles fail; coordinates remain available.
- Renaming or changing a Pin's non-location settings preserves its exact saved center and untouched requested range.
- A disabled fixed HOME displays its own saved center. A pending, denied or stale device fix does not displace that center.
- Duplicate submits are guarded and storage errors are shown. New Pins always receive a valid identifier.

## Qualification

| Check group | Result | Execution boundary |
|---|---:|---|
| Geo-IP wire/controller, public-IP, persistent Pins and editor events | **{unit_count}/{unit_count} PASS** | Actual production modules with controlled transport/storage/DOM adapters |
| Actual geographic subscription coordinator | **{coordinator_count}/{coordinator_count} PASS** | Exact coordinator source plus PinCollection in Node VM; controlled transport |
| Production Geo-IP and discovery | **10/10 PASS** | Actual 078 modules and real signed admission, TLS/WebSocket/MQTT against server 054 |
| Deployment, versioned caches and offline update contracts | **13/13 PASS** | Shipped host/runtime executed with CacheStorage/API fixtures |
| HTTP delivery | **294/294 PASS** | Exact bytes and MIME types at three deployment base paths |
| Graphical browser / native SharedWorker / native service worker acceptance | **Not completed** | Browser installation and cloud access were blocked in the execution environment |

The final live run succeeded from the three configured origins: `https://0pz.me`, `https://0pz.pages.dev`, and `https://0pzhq.github.io`. The public-IP service succeeded for all three, the IPv6 addresses were included in the requests, DB-IP country information was returned, and each fresh profile received HOME plus four enabled Pins. The live addresses were execution-environment addresses, not the user's device address.

Two independently bootstrapped clients subscribed to all four routes: eight real SUBACKs, signed updates received in both directions, and signed withdrawals received in both directions. The test used a randomized topic, QoS 0, no retained messages, short leases, withdrawal and disconnect. It did not join or post to a real social topic.

Reload without another IP/Geo-IP lookup, live IPv4/IPv6 lookups, connection-directed reply privacy, unavailable-provider fallback and existing manual-Pin preservation also passed. The live suite uses a transport adapter; the browser SharedWorker has not been claimed as executed. The coordinator is covered separately by the VM integration check. The deployment suite also models the historical root-host shell using explicit unexecuted fixtures.

The final browser smoke check in the deployment steps remains the unverified acceptance step. No external deployment was performed during this delivery.

## Included evidence and provenance

`release/overlay-manifest.json` gives each changed file's size, SHA-256, and parent SHA-256. The qualification reports retain tested source hashes and describe their adapters. `release/test-sources/` records the exact test/build sources; some runners expect the original complete 076/077 source workspace and its relative paths. These are evidence sources, not an additional deployed app.

The country fallback includes all **249 ISO country/territory entries**. The representative points come from the public-domain [IANA tzdb 2026c](https://ftp.iana.org/tz/tzdb-2026c/) `zone.tab` and `iso3166.tab`; the two territories without rows use Australian Antarctic Division sources recorded in `country-data-provenance.json`. A representative time-zone place is neither a national centroid nor necessarily a capital. [IANA's explanation](https://ftp.iana.org/tz/tzdb-2026c/tz-link.html) describes these representative locations.

DB-IP attribution is retained in the Pins UI. The existing OpenStreetMap attribution is retained in the map.
'''
(STAGE/'README-OZ-CLIENT-078.md').write_text(readme)
assessment={'version':'078','parent':'077','status':'IMPLEMENTED_AND_CHECKS_PASSED_WITH_GRAPHICAL_ACCEPTANCE_UNVERIFIED',
 'checked_at':datetime.now(ZoneInfo('Asia/Jerusalem')).isoformat(),
 'controlled_checks':unit_count,'coordinator_checks':coordinator_count,'live_checks':10,'deployment_checks':13,'http_checks':294,
 'graphical_browser_executed':False,'native_shared_worker_executed':False,'native_service_worker_executed':False,
 'cloud_browser_attempt':{'local_host':'connection refused','inspection':'blocked by browser URL policy','workaround_attempted':False},
 'deployed_externally':False,'resource_manifest_sha256':sha(b['app/resources.json'])}
write_json(STAGE/'release/qualification-summary.json',assessment)
OUTPUT.parent.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(OUTPUT,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for p in sorted(STAGE.rglob('*')):
        if p.is_file():
            info=zipfile.ZipInfo(p.relative_to(STAGE).as_posix(),date_time=(2026,12,1,0,0,0));info.external_attr=0o100644<<16;info.compress_type=zipfile.ZIP_DEFLATED
            z.writestr(info,p.read_bytes(),compresslevel=9)
with zipfile.ZipFile(OUTPUT) as z:
    assert z.testzip() is None
    assert len([name for name in z.namelist() if name.startswith('app/')])==13
    with tempfile.TemporaryDirectory(prefix='oz078-overlay-proof-') as tmp:
        target=Path(tmp);shutil.copytree(PARENT/'app',target/'app')
        for name in z.namelist():
            assert not name.startswith('/') and '..' not in Path(name).parts
            if name.startswith('app/'): z.extract(name,target)
        assert files(target)==b,'Applying overlay to077 differs from tested078'
receipt={'artifact':str(OUTPUT),'bytes':OUTPUT.stat().st_size,'sha256':sha(OUTPUT.read_bytes()),
 'app_payload_files':len(changed),'full_deployment_files':len(b),'overlay_reconstruction_matches_tested_candidate':True,
 'resource_manifest_sha256':sha(b['app/resources.json']),'syntax_checks':sum(k.endswith(('.js','.mjs')) for k in changed),
 'source_tree_sha256':json.loads((ROOT/'evidence/release/build-receipt.json').read_text())['sourceTreeSha256']}
write_json(ROOT/'evidence/release/overlay-verification.json',receipt)
print(json.dumps(receipt,indent=2))
