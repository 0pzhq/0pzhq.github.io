"""Ephemeral local OZ-SERVER-053 + trusted TLS proxy for real client qualification.

No production network mutation. The proxy's explicitly supplied test-source
address is a controlled fixture, never a claim about the operator's real IP.
Private keys, admission proofs and server data stay in a temporary scratch tree.
"""
import asyncio,base64,datetime,hashlib,json,os,pathlib,signal,socket,ssl,struct,sys,tempfile,uuid
from aiohttp import web,ClientSession,WSMsgType
from cryptography import x509
from cryptography.x509.oid import NameOID
from cryptography.hazmat.primitives import hashes,serialization
from cryptography.hazmat.primitives.asymmetric import rsa,ec,utils
from live_mqtt_probe import packet,txt,parse_packets,b64

def free_port():
    with socket.socket() as s:s.bind(('127.0.0.1',0));return s.getsockname()[1]

def emit(value):
    print(json.dumps(value,separators=(',',':')),flush=True)

class Local:
    async def start(self,server,database):
        self.temp=tempfile.TemporaryDirectory(prefix='oz076-053-')
        self.root=pathlib.Path(self.temp.name).resolve();self.clients={};self.tasks=[]
        self.token=uuid.uuid4().hex+uuid.uuid4().hex
        self.tlsport=free_port();ports=[free_port() for _ in range(5)]
        self.backend='http://127.0.0.1:'+str(ports[2]);self.endpoint='wss://localhost:'+str(self.tlsport)+'/mqtt'
        env={k:v for k,v in os.environ.items() if not k.startswith('OZ_')}
        env.update({k:'127.0.0.1:'+str(v) for k,v in zip(['OZ_TCP_ADDR','OZ_ADMIN_ADDR','OZ_WS_ADDR','OZ_ENROL_ADDR','OZ_TLS_ADDR'],ports)})
        env.update(OZ_DATA_DIR=str(self.root/'data'),OZ_GEOIP_DATABASE=str(database),OZ_INGRESS_TOKEN=self.token,OZ_ADMISSION_AUDIENCE=self.endpoint)
        self.log=(self.root/'private-server.log').open('wb')
        self.process=await asyncio.create_subprocess_exec(str(server),cwd=self.root,env=env,stdout=self.log,stderr=self.log)
        self.http=ClientSession(trust_env=False)
        headers={'Origin':'https://0pz.me','X-OZ-Ingress':self.token,'X-OZ-Source':'127.0.0.1'}
        for _ in range(160):
            if self.process.returncode is not None:raise RuntimeError('Local server exited before readiness; private scratch log retained until cleanup')
            try:
                async with self.http.get(self.backend+'/health/v1',headers=headers) as res:
                    health=await res.json()
                    if health.get('release')=='OZ-SERVER-053':break
            except Exception:pass
            await asyncio.sleep(.1)
        else:raise RuntimeError('Local server startup deadline')
        key=rsa.generate_private_key(public_exponent=65537,key_size=2048)
        name=x509.Name([x509.NameAttribute(NameOID.COMMON_NAME,'localhost')])
        now=datetime.datetime.now(datetime.timezone.utc)
        import ipaddress
        cert=(x509.CertificateBuilder().subject_name(name).issuer_name(name).public_key(key.public_key()).serial_number(x509.random_serial_number()).not_valid_before(now-datetime.timedelta(minutes=1)).not_valid_after(now+datetime.timedelta(days=1)).add_extension(x509.SubjectAlternativeName([x509.DNSName('localhost'),x509.IPAddress(ipaddress.ip_address('127.0.0.1'))]),critical=False).add_extension(x509.BasicConstraints(ca=True,path_length=None),critical=True).sign(key,hashes.SHA256()))
        keypath=self.root/'tls.key';certpath=self.root/'tls.crt'
        keypath.write_bytes(key.private_bytes(serialization.Encoding.PEM,serialization.PrivateFormat.PKCS8,serialization.NoEncryption()));keypath.chmod(0o600)
        certpath.write_bytes(cert.public_bytes(serialization.Encoding.PEM))
        server_ssl=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER);server_ssl.load_cert_chain(certpath,keypath)
        self.trust=ssl.create_default_context(cafile=str(certpath))
        app=web.Application();app.router.add_route('*','/{tail:.*}',self.proxy)
        self.runner=web.AppRunner(app,access_log=None);await self.runner.setup()
        self.site=web.TCPSite(self.runner,'127.0.0.1',self.tlsport,ssl_context=server_ssl);await self.site.start()
        emit({'event':'ready','server_release':health['release'],'secure_endpoint':self.endpoint,'database_sha256':hashlib.sha256(database.read_bytes()).hexdigest(),'server_sha256':hashlib.sha256(server.read_bytes()).hexdigest(),'database_kind':'synthetic fixture' if 'synthetic' in database.name else 'shipped real MMDB','tls_verification':'temporary localhost CA explicitly trusted; no disabled certificate validation'})

    async def proxy(self,request):
        source=request.headers.get('X-OZ-Test-Source','127.0.0.1')
        if source not in ['127.0.0.1','8.8.8.8']:return web.Response(status=400)
        headers={'Origin':request.headers.get('Origin',''),'X-OZ-Ingress':self.token,'X-OZ-Source':source}
        if request.path=='/mqtt':
            upstream=await self.http.ws_connect(self.backend+'/mqtt',headers=headers,protocols=['mqtt'],autoping=False)
            downstream=web.WebSocketResponse(protocols=['mqtt'],autoping=False);await downstream.prepare(request)
            async def relay(src,dst):
                async for msg in src:
                    if msg.type==WSMsgType.BINARY:await dst.send_bytes(msg.data)
                    elif msg.type==WSMsgType.TEXT:await dst.send_str(msg.data)
                    elif msg.type in (WSMsgType.CLOSE,WSMsgType.CLOSED,WSMsgType.ERROR):break
            tasks=[asyncio.create_task(relay(upstream,downstream)),asyncio.create_task(relay(downstream,upstream))]
            await asyncio.wait(tasks,return_when=asyncio.FIRST_COMPLETED)
            for task in tasks:task.cancel()
            await asyncio.gather(*tasks,return_exceptions=True);await upstream.close();await downstream.close();return downstream
        if request.path not in ['/admission/v1/challenge','/health/v1']:return web.Response(status=404)
        async with self.http.request(request.method,self.backend+request.path,headers=headers,data=await request.read()) as response:
            body=await response.read();keep={k:v for k,v in response.headers.items() if k.lower() in ['content-type','access-control-allow-origin','cache-control','vary','retry-after']}
            return web.Response(status=response.status,body=body,headers=keep)

    async def open(self,peer,source):
        client_id='oz-'+str(uuid.uuid4());origin='https://0pz.me'
        headers={'Origin':origin,'X-OZ-Test-Source':source}
        url='https://localhost:'+str(self.tlsport)+'/admission/v1/challenge'
        async with self.http.post(url,headers=headers,ssl=self.trust) as response:
            if response.status!=200:raise RuntimeError('Admission status '+str(response.status))
            challenge=await response.json()
        key=ec.generate_private_key(ec.SECP256R1());pub=b64(key.public_key().public_bytes(serialization.Encoding.X962,serialization.PublicFormat.UncompressedPoint))
        message='\n'.join(['oz-admission-v1',self.endpoint,challenge['nonce'],client_id,pub]).encode()
        r,s=utils.decode_dss_signature(key.sign(message,ec.ECDSA(hashes.SHA256())))
        password=json.dumps({'nonce':challenge['nonce'],'publicKey':pub,'signature':b64(r.to_bytes(32,'big')+s.to_bytes(32,'big'))},separators=(',',':'))
        ws=await self.http.ws_connect(self.endpoint,headers=headers,protocols=['mqtt'],ssl=self.trust,autoping=False)
        await ws.send_bytes(packet(0x10,txt('MQTT')+bytes([4,194])+struct.pack('!H',30)+txt(client_id)+txt('oz-admission-v1')+txt(password)))
        async with asyncio.timeout(10):
            first=await ws.receive()
        connack=list(parse_packets(first.data))
        if not any(h>>4==2 and p==b'\0\0' for h,p in connack):raise RuntimeError('MQTT CONNACK rejected')
        row={'ws':ws,'serial':0,'pending':{},'source':source};self.clients[peer]=row
        row['reader']=asyncio.create_task(self.read(peer,row))
        return {'connack':0}

    async def read(self,peer,row):
        try:
            async for msg in row['ws']:
                if msg.type!=WSMsgType.BINARY:continue
                for header,data in parse_packets(msg.data):
                    kind=header>>4
                    if kind in [9,11]:
                        serial=int.from_bytes(data[:2],'big');cmd=row['pending'].pop(serial,None)
                        if cmd:emit({'reply':cmd,'ok':True,'grants':list(data[2:])})
                    elif kind==3:
                        n=int.from_bytes(data[:2],'big');topic=data[2:2+n].decode();payload=data[2+n:]
                        if header&6:payload=payload[2:]
                        emit({'event':'message','peer':peer,'topic':topic,'qos':(header>>1)&3,'retain':bool(header&1),'payload':base64.b64encode(payload).decode()})
                    elif kind==13:
                        cmd=row.pop('ping',None)
                        if cmd:emit({'reply':cmd,'ok':True,'pingresp':True})
        except Exception as error:emit({'event':'reader-error','peer':peer,'error':type(error).__name__})

    async def command(self,cmd):
        cid=cmd['command'];op=cmd['op'];peer=cmd.get('peer','A')
        try:
            if op=='connect':
                result=await self.open(peer,cmd.get('source','127.0.0.1'));emit({'reply':cid,'ok':True,**result});return
            row=self.clients[peer];ws=row['ws']
            if op in ['subscribe','unsubscribe']:
                row['serial']+=1;n=row['serial'];row['pending'][n]=cid
                await ws.send_bytes(packet(0x82 if op=='subscribe' else 0xa2,struct.pack('!H',n)+txt(cmd['topic'])+(b'\0' if op=='subscribe' else b'')));return
            if op=='publish':
                await ws.send_bytes(packet(0x30 | int(bool(cmd.get('retain'))),txt(cmd['topic'])+cmd['payload'].encode()))
            elif op=='ping':
                row['ping']=cid;await ws.send_bytes(b'\xc0\0');return
            elif op=='close':
                await ws.send_bytes(b'\xe0\0');await ws.close();row['reader'].cancel();await asyncio.gather(row['reader'],return_exceptions=True)
            else:raise RuntimeError('Unknown command')
            emit({'reply':cid,'ok':True})
        except Exception as error:emit({'reply':cid,'ok':False,'error':type(error).__name__+': '+str(error)})

    async def close(self):
        for row in self.clients.values():
            try:await row['ws'].close();row['reader'].cancel()
            except Exception:pass
        if hasattr(self,'runner'):await self.runner.cleanup()
        if hasattr(self,'http'):await self.http.close()
        if hasattr(self,'process') and self.process.returncode is None:
            self.process.send_signal(signal.SIGTERM)
            try:await asyncio.wait_for(self.process.wait(),15)
            except asyncio.TimeoutError:self.process.kill();await self.process.wait()
        if hasattr(self,'log'):self.log.close()
        if hasattr(self,'temp'):self.temp.cleanup()

async def main():
    local=Local()
    try:
        await local.start(pathlib.Path(sys.argv[1]).resolve(),pathlib.Path(sys.argv[2]).resolve())
        while True:
            line=await asyncio.to_thread(sys.stdin.readline)
            if not line:break
            cmd=json.loads(line)
            if cmd.get('op')=='shutdown':break
            task=asyncio.create_task(local.command(cmd));local.tasks.append(task)
    finally:
        await asyncio.gather(*local.tasks,return_exceptions=True);await local.close()

if __name__ == '__main__':
    asyncio.run(main())
