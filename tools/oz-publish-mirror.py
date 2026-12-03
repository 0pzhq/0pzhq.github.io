#!/usr/bin/env python3
"""Guarded OZ Pages mirror publisher (Python 3.9+, git, gh)."""
import argparse, hashlib, json, pathlib, re, shutil, subprocess, sys, tempfile, zipfile
from urllib.parse import unquote, urlsplit
P=pathlib.Path
REPO='0pzhq/0pzhq.github.io'
BASE_SHA='db1598e5868c2e4051756e1e210cd456f1d50b1cb1290d6f60f3e733ea8f3c01'
CLIENT_SHA='2923a478f55052efcba30eb1fa752f6f032c9c9c97b59b4c37b3e9c1db2d5be0'
LOCALES='en he ru ja zh ko es pt hi de fr it pl uk nl el cs sv'.split()
LIMIT=1_000_000_000
PAYLOAD_SHA='6c168ead2030cc0364e217170606b02955428a8d6940d06e47780b5d4fb01ac2'
KNOWLEDGE_FILES=('llms.txt','llms-full.txt')
SKILLS_INDEX='.well-known/agent-skills/index.json'
SKILLS_SCHEMA='https://schemas.agentskills.io/discovery/0.2.0/schema.json'
SKILL_ARTIFACT=re.compile(r'agent-skills/[0-9a-f]{40}/[a-z0-9]+(?:-[a-z0-9]+)*\.(?:zip|tar\.gz)\Z')

def require(ok,msg):
    if not ok:raise RuntimeError(msg)
def sha(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for b in iter(lambda:f.read(1048576),b''):h.update(b)
    return h.hexdigest()
def readj(p):return json.loads(p.read_bytes())
def writej(p,v):p.write_text(json.dumps(v,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
def skill_artifact_relative_path(value):
    """Map an allowed public artifact URL to its canonical deployment-relative path."""
    require(isinstance(value,str),'Invalid skill artifact URL')
    try:url=urlsplit(value)
    except ValueError as exc:raise RuntimeError('Invalid skill artifact URL') from exc
    rel=url.path.removeprefix('/')
    if url.netloc=='raw.githubusercontent.com':
        # Immutable Knowledge-repository delivery provides the exact ZIP MIME.
        pin=re.fullmatch(r'/0pzhq/0pzhq\.github\.io/[0-9a-f]{40}/docs/(.+)',url.path)
        rel=pin.group(1) if pin else ''
    require(url.scheme=='https' and url.netloc in {'0pz.me','0pzhq.github.io','raw.githubusercontent.com'} and not url.query and not url.fragment and SKILL_ARTIFACT.fullmatch(rel),'Noncanonical skill artifact URL: '+value)
    return rel
def discovery_resources(repo,tracked=None,include_history=True):
    """Validate paired discovery sources; return only repository-owned resources.

    Historical archives remain public because their URLs are immutable. The
    overlay packager requests only the index and its currently referenced files.
    """
    index=repo/SKILLS_INDEX;docs=repo/'docs';tracked=set(tracked) if tracked is not None else None
    if not index.exists():
        require(not (docs/SKILLS_INDEX).exists(),'Missing canonical Skills Index')
        require(not tracked or not any(x.startswith(('agent-skills/','docs/agent-skills/')) for x in tracked),'Skill archives exist without a canonical Skills Index')
        return {}
    def paired(rel):
        for base in (repo,docs):
            require(not base.is_symlink(),'Symlink in discovery root')
            p=base
            for part in P(rel).parts:
                p=p/part;require(not p.is_symlink(),'Symlink in discovery path: '+rel)
        require((repo/rel).is_file() and (docs/rel).is_file(),'Missing paired discovery resource: '+rel)
        require(tracked is None or (rel in tracked and 'docs/'+rel in tracked),'Discovery copies must be tracked: '+rel)
        require(sha(repo/rel)==sha(docs/rel),'Root/docs discovery differs: '+rel)
    def unique_object(items):
        obj={}
        for key,value in items:
            require(key not in obj,'Duplicate Skills Index key: '+key);obj[key]=value
        return obj
    paired(SKILLS_INDEX)
    try:j=json.loads(index.read_text(encoding='utf-8'),object_pairs_hook=unique_object)
    except (UnicodeError,json.JSONDecodeError) as exc:raise RuntimeError('Invalid UTF-8 Skills Index JSON') from exc
    require(isinstance(j,dict) and j.get('$schema')==SKILLS_SCHEMA,'Unsupported Skills Index schema')
    require(isinstance(j.get('skills'),list) and j['skills'],'Missing Skills Index entries')
    resources={SKILLS_INDEX:index};names=set();current=set()
    for skill in j['skills']:
        require(isinstance(skill,dict) and all(k in skill for k in ('name','description','type','url','digest')),'Incomplete Skills Index entry')
        name=skill['name'];require(isinstance(name,str) and len(name)<=64 and re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*',name),'Invalid skill name')
        require(name not in names,'Duplicate skill name: '+name);names.add(name)
        require(isinstance(skill['description'],str) and 0<len(skill['description'])<=1024,'Invalid skill description: '+name)
        require(skill['type']=='archive','Discovery preservation expects a packaged archive: '+name)
        require(isinstance(skill['url'],str),'Invalid skill URL: '+name)
        rel=skill_artifact_relative_path(skill['url'])
        require(isinstance(skill['digest'],str) and re.fullmatch(r'sha256:[0-9a-f]{64}',skill['digest']),'Invalid skill digest: '+name)
        require(rel not in current,'Repeated skill artifact URL: '+rel);current.add(rel)
        paired(rel);require('sha256:'+sha(repo/rel)==skill['digest'],'Skill artifact digest mismatch: '+rel)
        resources[rel]=repo/rel
    if include_history:
        history={x.removeprefix('docs/') for x in (tracked or ()) if x.startswith(('agent-skills/','docs/agent-skills/'))}
        for rel in history:
            require(SKILL_ARTIFACT.fullmatch(rel),'Unexpected historical skill artifact path: '+rel)
            paired(rel);resources[rel]=repo/rel
    return resources
def run(*args,cwd=None,capture=False):
    r=subprocess.run(args,cwd=cwd,check=True,stdout=subprocess.PIPE if capture else None,text=True)
    return r.stdout if capture else None
def extract(zp,root,only_app=False):
    with zipfile.ZipFile(zp) as z:
        seen=set()
        for i in z.infolist():
            name=i.filename;path=pathlib.PurePosixPath(name)
            require(name and not path.is_absolute() and '..' not in path.parts and '\\' not in name and '.git' not in path.parts,'Unsafe archive path: '+name)
            require((i.external_attr>>16)&0o170000!=0o120000,'Archive symlink: '+name)
            if i.is_dir():continue
            require(name not in seen,'Duplicate ZIP entry: '+name);seen.add(name)
            require(not only_app or name.startswith('app/'),'Client ZIP outside app/: '+name)
            p=root/name;p.parent.mkdir(parents=True,exist_ok=True)
            with z.open(i) as a,p.open('wb') as b:shutil.copyfileobj(a,b)
        return len(seen)
def replace(p,old,new):
    b=p.read_bytes();require(b.count(old)==1,'Unexpected source: '+str(p));p.write_bytes(b.replace(old,new,1))
def marker(p,rev):
    pat=rb'(?:<!-- OZ resource \d+ -->|/\* OZ resource \d+ \*/)\s*$'
    b=p.read_bytes();require(re.search(pat,b),'Missing marker: '+str(p))
    suffix=(f'<!-- OZ resource {rev} -->' if p.suffix=='.html' else f'/* OZ resource {rev} */').encode()
    p.write_bytes(re.sub(pat,suffix+b'\n',b))
def refresh(root,manifest,paths,rev,marked=()):
    p=root/manifest;j=readj(p)
    for n in paths:
        f=root/n[1:];require(n in j['files'],'Missing manifest path: '+n)
        if n in marked:marker(f,rev)
        j['files'][n]=[rev,f.stat().st_size]
    writej(p,j)
def inspect(root):
    report={}
    for m,info,ver in [('oz-031/web-resources.json','website-release.json','106'),('app/resources.json','app/build-info.json','103')]:
        j=readj(root/m);require(j['version']==ver==readj(root/info)['version'],'Version mismatch: '+m)
        require(set(j['core'])<=set(j['files']),'Missing core manifest entry: '+m)
        for n,(r,size) in j['files'].items():
            require(n.startswith('/') and '..' not in pathlib.PurePosixPath(n).parts,'Unsafe manifest path: '+n)
            f=root/n[1:];require(f.is_file() and f.stat().st_size==size,'Missing/wrong size: '+n)
            if re.search(r'\.(html|m?js|css)$',n):
                with f.open('rb') as stream:stream.seek(max(0,size-160));tail=stream.read().rstrip()
                exp=(f'<!-- OZ resource {r} -->' if n.endswith('.html') else f'/* OZ resource {r} */').encode()
                require(tail.endswith(exp),'Wrong revision marker: '+n)
            elif n=='/app/shell.json' or n.startswith('/oz-031/routes/'):
                require(readj(f).get('_ozResource')==r,'Wrong JSON resource marker: '+n)
        report[m]={'entries':len(j['files']),'core':len(j['core'])}
    require((root/'app/index.html').read_bytes()==(root/'app/_host/index.bin').read_bytes(),'Client raw shell mismatch')
    for lang in LOCALES:require(((root if lang=='en' else root/lang)/'index.html').is_file(),'Missing locale '+lang)
    files=[p for p in root.rglob('*') if p.is_file()];size=sum(p.stat().st_size for p in files)
    require(size<LIMIT,f'Pages exceeds 1 GB: {size:,} bytes');require(all(p.stat().st_size<100_000_000 for p in files),'File exceeds GitHub 100 MB limit')
    require((root/'.nojekyll').is_file(),'Missing .nojekyll')
    report.update(files=len(files),bytes=size,locales=LOCALES);return report

def build(base,client,root):
    require(sha(base)==BASE_SHA,'Unexpected BASELINE-104 digest');require(sha(client)==CLIENT_SHA,'Unexpected CLIENT-103 digest')
    require(not root.exists() or not any(root.iterdir()),'Build directory must be empty');root.mkdir(parents=True,exist_ok=True)
    require(extract(base,root)==10010,'Unexpected baseline inventory');shutil.rmtree(root/'app');require(extract(client,root,True)==183,'Unexpected client inventory')
    worker=(root/'_worker.js').read_text(encoding='utf-8')
    match=re.search(r'return new Response\(request\.method === "HEAD" \? null : ("(?:[^"\\]|\\.)*"), \{ headers \}\);',worker)
    require(match,'Missing worker agent-discovery document');(root/'app/llms.txt').write_text(json.loads(match.group(1)),encoding='utf-8')
    for n in ('_worker.js','_routes.json','_redirects','_headers'):(root/n).unlink()
    (root/'.nojekyll').touch();(root/'_oz/locale-context.json').write_text('{"country":null}\n',encoding='utf-8')
    # No HTML copies: the static origin provides exact original document bytes.
    replace(root/'_oz/engine.js',b'function rawPath(path) { return path.endsWith(".html") ? "/_oz/raw" + path : path; }',b'function rawPath(path) { return path === "/app/index.html" ? "/app/_host/index.bin" : path.endsWith("/index.html") ? path.slice(0, -"index.html".length) : path; }')
    replace(root/'app/_host/engine.js',b'function rawPath(path) { return path === "/app/index.html" ? sourceURL("/app/_host/index.bin") : path.endsWith(".html") ? "/_oz/raw"+path : sourceURL(path); }',b'function rawPath(path) { return path === "/app/index.html" ? sourceURL("/app/_host/index.bin") : path.endsWith("/index.html") ? sourceURL(path.slice(0, -"index.html".length)) : sourceURL(path); }')
    replace(root/'_oz/boot.mjs',b'?oz-host=076',b'?oz-host=077');replace(root/'app/_host/boot.mjs',b'?oz-client-host=076',b'?oz-client-host=077')
    p=root/'oz-sw.js';p.write_bytes(p.read_bytes()+b'\n// GitHub Pages static host revision 077.\n');p=root/'app/sw.js';p.write_bytes(p.read_bytes().replace(b'// OZ-CLIENT-076:',b'// OZ GitHub Pages host 077:'))
    tags=b'\n<meta name="google-site-verification" content="ufDlsXl3jogivAAIGQXCqEuUV8nS_50vbHN8hkiQ0iY" />\n<link rel="describedby" href="https://0pzhq.github.io/knowledge/oz.json" type="application/json">\n<link rel="alternate" href="https://0pzhq.github.io/knowledge/possibilities.json" type="application/json">\n<link rel="alternate" href="https://0pzhq.github.io/llms.txt" type="text/plain">\n'
    replace(root/'index.html',b'<head>',b'<head>'+tags)
    taxlinks='<p><a href="https://github.com/0pzhq/oz-taxonomy">OZ Taxonomy</a> &middot; <a href="https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/mainstream.json">English repository JSON</a> &middot; <a href="/taxonomy/mainstream.json">Production JSON</a> &middot; <a href="/taxonomy/index.json">Release index</a></p>'
    needle='<div class="entrance-grid">';p=root/'taxonomy/index.html';b=p.read_bytes();require(needle.encode() in b,'Missing taxonomy insertion location');p.write_bytes(b.replace(needle.encode(),(taxlinks+needle).encode(),1))
    p=root/'oz-031/routes/taxonomy/page.json';j=readj(p);require(needle in j['content'],'Missing runtime taxonomy content');j['content']=j['content'].replace(needle,taxlinks+needle,1);j['_ozResource']='106';writej(p,j)
    replace(root/'app/index.html',b'<head>',b'<head>\n<link rel="describedby" href="./llms.txt" type="text/plain">\n<link rel="describedby" href="https://github.com/0pzhq/oz-agent">')
    refresh(root,'oz-031/web-resources.json',['/index.html','/taxonomy/index.html','/oz-031/routes/taxonomy/page.json'],'106',('/index.html','/taxonomy/index.html'))
    ap=['/app/_host/engine.js','/app/_host/boot.mjs','/app/sw.js','/app/index.html'];refresh(root,'app/resources.json',ap,'103',ap);shutil.copyfile(root/'app/index.html',root/'app/_host/index.bin')
    p=root/'baseline-release.json';j=readj(p);j['client']='103';j['deploymentStatus']='github-pages-candidate';j['mirror']={'sourceBaseline':'104','website':'106','client':'103','hosting':'GitHub Pages static','hostRevision':'077','sourceBaselineSHA256':BASE_SHA,'sourceClientSHA256':CLIENT_SHA};writej(p,j)
    return inspect(root)

def protect(repo,stage):
    docs=repo/'docs';require(docs.is_dir(),'Expected existing docs/ tree')
    original=[x for x in run('git','ls-files','-z',cwd=repo,capture=True).split('\0') if x];keep=set()
    # Root knowledge belongs to the repository, not to a generated website payload.
    # Paired copies are refreshed by knowledge manufacturing before any mirror run.
    canonical={n:repo/n for n in KNOWLEDGE_FILES if (repo/n).is_file()}
    require(not canonical or len(canonical)==len(KNOWLEDGE_FILES),'Incomplete canonical knowledge pair')
    for rel,src in canonical.items():
        require(not src.is_symlink(),'Invalid canonical knowledge file: '+rel)
        require(rel in original and 'docs/'+rel in original,'Canonical knowledge copies must be tracked: '+rel)
        require((docs/rel).is_file() and sha(src)==sha(docs/rel),'Root/docs knowledge differs; refresh both copies together: '+rel)
        keep.add(rel)
    discovery=discovery_resources(repo,original)
    canonical.update(discovery);keep.update(discovery)
    aliases={'il','br','in','jp','kr','zh-hans','r'}
    for x in original:
        if not x.startswith('docs/'):continue
        rel=x[5:];parts=P(rel).parts;name=parts[-1];first=parts[0]
        if first in {'knowledge','for-ai-agents','release'} or (first=='taxonomy' and rel!='taxonomy/index.html') or name.lower().endswith('.md') or rel in {'.nojekyll','llms.txt','llms-full.txt','CNAME'} or re.match(r'^(google|yandex|bing|BingSiteAuth|msvalidate)[^/]*\.(html|xml|txt)$',rel,re.I):keep.add(rel)
        elif first in aliases:
            p=docs/rel
            if p.suffix=='.html' and p.stat().st_size<4096 and re.search(rb'http-equiv=["\']?refresh|location\.(?:replace|href)',p.read_bytes(),re.I):keep.add(rel)
    for x in original:
        if x.startswith('docs/') or not x.lower().endswith('.md'):continue
        txt=(repo/x).read_text(encoding='utf-8',errors='replace')
        for hit in re.findall(r'(?:\.{1,2}/)+docs/[^\s"\'<>\)\]\?#]+',txt):
            f=((repo/x).parent/unquote(hit)).resolve()
            if f.is_relative_to(docs.resolve()) and f.is_file():keep.add(f.relative_to(docs).as_posix())
    web=readj(stage/'oz-031/web-resources.json');hashes={}
    for rel in sorted(keep):
        src=canonical.get(rel,docs/rel);dst=stage/rel;require(src.is_file() and not src.is_symlink(),'Invalid protected file: '+rel);hashes[rel]=sha(src)
        if dst.is_file() and sha(dst)!=hashes[rel]:require(rel in {*KNOWLEDGE_FILES,SKILLS_INDEX},'Protected file collides with new deployment: '+rel)
        dst.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(src,dst)
    # These independently maintained text resources must use network retrieval,
    # not a cached application snapshot tied to a website resource revision.
    knowledge_urls={'/'+rel for rel in (*KNOWLEDGE_FILES,*discovery)}
    require(not knowledge_urls.intersection(web.get('core',[])),'Knowledge resources unexpectedly registered as core; inspect the release before publishing')
    for url in knowledge_urls:web['files'].pop(url,None)
    writej(stage/'oz-031/web-resources.json',web);require(all(sha(stage/r)==h for r,h in hashes.items()),'Protected file mismatch');return hashes

def deploy(repo,payload,publish,allow_full_runtime):
    require(not run('git','status','--porcelain',cwd=repo,capture=True).strip(),'Repository must be clean');require(run('git','branch','--show-current',cwd=repo,capture=True).strip()=='main','Expected main branch');parent=run('git','rev-parse','HEAD',cwd=repo,capture=True).strip()
    if publish:
        require(allow_full_runtime,'Public repository would contain full client runtime catalogs. Explicit --allow-full-runtime-catalogs required.')
        setting=json.loads(run('gh','api',f'repos/{REPO}/pages',capture=True));require(setting.get('source',{}).get('branch')=='main' and setting.get('source',{}).get('path')=='/docs','Unexpected Pages publishing source')
        require(run('git','remote','get-url','origin',cwd=repo,capture=True).strip() in {f'https://github.com/{REPO}.git',f'https://github.com/{REPO}',f'git@github.com:{REPO}.git'},'Unexpected origin')
    with tempfile.TemporaryDirectory(prefix='oz-stage-',dir=str(repo.parent)) as tmp:
        stage=P(tmp)/'docs';stage.mkdir();extract(payload,stage);inspect(stage);hashes=protect(repo,stage);report=inspect(stage)
        print('Verified protected files:',len(hashes),flush=True);print(json.dumps(report,indent=2),flush=True)
        old=P(tmp)/'old-docs';(repo/'docs').rename(old);stage.rename(repo/'docs')
        try:
            run('git','add','-A','--','docs',cwd=repo)
            changed={x for x in run('git','diff','--cached','--name-only','-z',cwd=repo,capture=True).split('\0') if x}
            require(all(x.startswith('docs/') for x in changed),'Outside-docs change');require(not changed.intersection({'docs/'+r for r in hashes}),'Protected file staged as changed');require(all(sha(repo/'docs'/r)==h for r,h in hashes.items()),'Protected checksum mismatch')
            print(run('git','diff','--cached','--shortstat',cwd=repo,capture=True),flush=True)
        except BaseException:
            run('git','reset','--','docs',cwd=repo);shutil.rmtree(repo/'docs');old.rename(repo/'docs');raise
    if publish:
        remote=run('git','ls-remote','origin','refs/heads/main',cwd=repo,capture=True).split()[0];require(remote==parent,'Remote moved: re-clone before publishing')
        run('git','commit','-m','Regenerate GitHub Pages mirror: BASELINE-104 / WEB-106 / CLIENT-103',cwd=repo);run('git','push','origin','HEAD:main',cwd=repo);print('Pushed commit:',run('git','rev-parse','HEAD',cwd=repo,capture=True).strip());print('Verify Pages deployment: https://github.com/'+REPO+'/actions')
    else:print('Staged only. No commit or push. Repository:',repo)

def main():
    a=argparse.ArgumentParser(description=__doc__);s=a.add_subparsers(dest='cmd',required=True)
    b=s.add_parser('build');b.add_argument('baseline',type=P);b.add_argument('client',type=P);b.add_argument('output',type=P);b.add_argument('--tree',type=P)
    d=s.add_parser('deploy');d.add_argument('payload',type=P);d.add_argument('--checkout',type=P);d.add_argument('--publish',action='store_true');d.add_argument('--allow-full-runtime-catalogs',action='store_true');args=a.parse_args()
    if args.cmd=='build':
        with tempfile.TemporaryDirectory(prefix='oz-build-') as t:
            root=args.tree or P(t)/'docs';report=build(args.baseline,args.client,root);print(json.dumps(report,indent=2),flush=True)
            with zipfile.ZipFile(args.output,'w',zipfile.ZIP_DEFLATED,compresslevel=3,allowZip64=True) as z:
                for f in sorted(root.rglob('*')):
                    if f.is_file():z.write(f,f.relative_to(root).as_posix())
            print('Payload SHA256:',sha(args.output),flush=True)
    else:
        payload=args.payload.resolve();require(payload.is_file(),'Missing payload');require(sha(payload)==PAYLOAD_SHA,'Payload SHA-256 mismatch; use the exact manufactured release ZIP')
        if args.checkout:repo=args.checkout.resolve()
        else:
            repo=P(tempfile.mkdtemp(prefix='oz-mirror-'))/'0pzhq.github.io';run('gh','repo','clone',REPO,str(repo),'--','--branch','main','--depth','1')
        deploy(repo,payload,args.publish,args.allow_full_runtime_catalogs)
if __name__=='__main__':
    try:main()
    except (RuntimeError,subprocess.CalledProcessError,zipfile.BadZipFile) as e:print('ABORT:',e,file=sys.stderr);sys.exit(1)
