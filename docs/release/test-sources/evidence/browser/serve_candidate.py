"""Local candidate host for real service-worker/SharedWorker browser checks.

One exact app directory is mounted at three independent base paths. This is
test infrastructure only; app source/configuration bytes remain unchanged.
"""
import argparse, pathlib, urllib.parse
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

parser=argparse.ArgumentParser()
parser.add_argument('--app', default='work/client078/app')
parser.add_argument('--port', type=int, default=8798)
args=parser.parse_args()
app=pathlib.Path(args.app).resolve()
mounts=('/app/','/preview/','/nested/client.v1/')

class Handler(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        pathname=urllib.parse.unquote(urllib.parse.urlsplit(path).path)
        for mount in mounts:
            if pathname.startswith(mount):
                candidate=(app/pathname[len(mount):]).resolve()
                if candidate==app or app in candidate.parents: return str(candidate)
        return str(app/'__qualification_missing__')
    def log_message(self, *args): pass
    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()

print('Exact candidate mounted at http://127.0.0.1:'+str(args.port)+'/app/, /preview/, /nested/client.v1/',flush=True)
ThreadingHTTPServer(('0.0.0.0',args.port),Handler).serve_forever()
