"""HTTP delivery checks for the exact candidate at independent deployment bases.

This verifies bytes and module media types. It does not execute a browser.
"""
import concurrent.futures, datetime, hashlib, json, pathlib, socket, subprocess, sys, time, urllib.request

root=pathlib.Path('work/client078/app')
manifest=json.loads((root/'resources.json').read_text())
bases=['/app/','/preview/','/nested/client.v1/']
paths=sorted(set(manifest['core']+['/app/resources.json','/app/runtime-config.json','/app/network.json','/app/_host/index.bin']))
with socket.socket() as reservation:
    reservation.bind(('127.0.0.1',0))
    port=reservation.getsockname()[1]

def check(item):
    base,logical=item
    relative=logical.removeprefix('/app/')
    url='http://127.0.0.1:'+str(port)+base+relative
    row={'base':base,'resource':logical}
    try:
        expected=(root/relative).read_bytes()
        with urllib.request.urlopen(url,timeout=5) as response:
            body=response.read();mime=response.headers.get_content_type()
            row.update(status=response.status,bytes=len(body),content_type=mime,sha256=hashlib.sha256(body).hexdigest())
        if body!=expected: raise RuntimeError('HTTP bytes differ from candidate')
        if relative.endswith(('.js','.mjs')) and 'javascript' not in mime and 'ecmascript' not in mime:
            raise RuntimeError('Invalid module media type')
        if logical in manifest['files'] and len(body)!=manifest['files'][logical][1]:
            raise RuntimeError('HTTP size differs from published manifest')
        row['result']='PASS'
    except Exception as error:
        row.update(result='FAIL',error=str(error))
    return row

host=subprocess.Popen([sys.executable,'evidence/browser/serve_candidate.py','--port',str(port)],stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
try:
    deadline=time.monotonic()+3
    while True:
        try:
            with socket.create_connection(('127.0.0.1',port),timeout=.2): break
        except OSError:
            if host.poll() is not None or time.monotonic()>deadline: raise RuntimeError('Local HTTP fixture did not start')
            time.sleep(.01)
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        results=list(pool.map(check,[(base,resource) for base in bases for resource in paths]))
finally:
    host.terminate()
    host.wait(timeout=3)
report={
    'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),
    'scope':'Real local HTTP delivery of exact app bytes at three deployment base paths; no graphical browser execution',
    'client_version':manifest['version'],'core_count':len(manifest['core']),'http_requests':len(results),
    'bases':bases,'resources_per_base':len(paths),'results':results,
    'manifest_sha256':hashlib.sha256((root/'resources.json').read_bytes()).hexdigest(),
    'result':'PASS' if all(row['result']=='PASS' for row in results) else 'FAIL',
    'browser_executed':False
}
pathlib.Path('evidence/browser/http078-delivery-results.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({key:report[key] for key in ['client_version','core_count','http_requests','bases','resources_per_base','result','browser_executed']},indent=2))
for row in [row for row in results if row['result']!='PASS'][:10]: print(json.dumps(row))
raise SystemExit(0 if report['result']=='PASS' else 1)
