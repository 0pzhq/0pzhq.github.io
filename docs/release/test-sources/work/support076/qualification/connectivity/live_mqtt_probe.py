"""Live protocol qualification: fresh ephemeral admission keys, no identity or Pins.

Uses the normal admission proof and MQTT 3.1.1 protocol; no credentials persisted.
Only publishes non-retained test payloads on one random qualification topic.
This proves broker transport, not full UI or geographic workflow qualification.
"""
import asyncio, base64, datetime, json, pathlib, struct, urllib.request, urllib.error, uuid
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, utils
from websockets.asyncio.client import connect

OUT = pathlib.Path(__file__).parent
BROKER = 'wss://oz001.mooo.com/mqtt'
ORIGIN = 'https://0pz.pages.dev'

def b64(data):
    return base64.urlsafe_b64encode(data).decode().rstrip('=')

def txt(s):
    b=s.encode() if isinstance(s,str) else s
    return struct.pack('!H',len(b))+b

def packet(header,payload=b''):
    n=len(payload);length=b''
    while True:
        b=n%128;n//=128
        length+=bytes([b | (128 if n else 0)])
        if not n:break
    return bytes([header])+length+payload

def parse_packets(data):
    p=0
    while p<len(data):
        h=data[p];p+=1;n=0;mult=1
        while True:
            b=data[p];p+=1;n+=(b&127)*mult;mult*=128
            if b<128:break
        yield h,data[p:p+n];p+=n

def credentials(origin,client_id):
    req=urllib.request.Request('https://oz001.mooo.com/admission/v1/challenge',method='POST',headers={'Origin':origin})
    with urllib.request.urlopen(req,timeout=12) as r:challenge=json.load(r)
    key=ec.generate_private_key(ec.SECP256R1())
    pub=b64(key.public_key().public_bytes(serialization.Encoding.X962,serialization.PublicFormat.UncompressedPoint))
    to_sign='\n'.join(['oz-admission-v1',BROKER,challenge['nonce'],client_id,pub]).encode()
    der=key.sign(to_sign,ec.ECDSA(hashes.SHA256()))
    r,s=utils.decode_dss_signature(der)
    password=json.dumps({'nonce':challenge['nonce'],'publicKey':pub,'signature':b64(r.to_bytes(32,'big')+s.to_bytes(32,'big'))},separators=(',',':'))
    return password

class Peer:
    def __init__(self,label):
        self.label=label;self.events=[]
        self.client_id='oz-'+str(uuid.uuid4())
    async def open(self):
        password=await asyncio.to_thread(credentials,ORIGIN,self.client_id)
        self.ws=await connect(BROKER,origin=ORIGIN,subprotocols=['mqtt'],compression=None,ping_interval=None,open_timeout=12)
        await self.ws.send(packet(0x10,txt('MQTT')+bytes([4,194])+struct.pack('!H',30)+txt(self.client_id)+txt('oz-admission-v1')+txt(password)))
        await self.expect(2)
    async def expect(self,kind,payload=None):
        async with asyncio.timeout(12):
            while True:
                raw=await self.ws.recv()
                for h,data in parse_packets(raw):
                    entry={'type':h>>4,'bytes':len(data)}
                    if h>>4==2:entry['connack_return_code']=data[1]
                    if h>>4==9:entry['grants']=list(data[2:])
                    if h>>4==3:
                        n=struct.unpack('!H',data[:2])[0]
                        entry['topic']=data[2:2+n].decode()
                        data=data[2+n:]
                        if h&6:data=data[2:]
                        entry['payload']=data.decode()
                    self.events.append(entry)
                    if h>>4==kind and (payload is None or data.decode()==payload):
                        if kind==2 and entry['connack_return_code']!=0:raise RuntimeError('CONNACK rejected')
                        return entry
    async def sub(self,topic):
        await self.ws.send(packet(0x82,b'\x00\x01'+txt(topic)+b'\x00'))
        grant=await self.expect(9)
        if grant['grants']!=[0]:raise RuntimeError('SUBACK rejected')
    async def pub(self,topic,value):
        await self.ws.send(packet(0x30,txt(topic)+value.encode()))
    async def close(self):
        if hasattr(self,'ws'):
            await self.ws.send(b'\xe0\x00')
            await self.ws.close()

async def main():
    evidence={'at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'broker':BROKER,'origin':ORIGIN,'scope':'live protocol transport; independent ephemeral admission identities; no stored data, no Pins, no geography','retained':False}
    a,b=Peer('A'),Peer('B')
    topic='/oz/qualification/076/'+uuid.uuid4().hex
    try:
        await asyncio.gather(a.open(),b.open())
        await asyncio.gather(a.sub(topic),b.sub(topic))
        await a.pub(topic,'OZ-076 A to B')
        await b.expect(3,'OZ-076 A to B')
        await b.pub(topic,'OZ-076 B to A')
        await a.expect(3,'OZ-076 B to A')
        await a.ws.send(b'\xc0\x00');await a.expect(13)
        evidence['result']='PASS'
    except Exception as err:evidence.update(result='BLOCKED_OR_FAILED',error=str(err),error_type=type(err).__name__)
    finally:
        evidence['peers']={'A':a.events,'B':b.events}
        await asyncio.gather(a.close(),b.close(),return_exceptions=True)
    (OUT/'live-mqtt-two-peers.json').write_text(json.dumps(evidence,indent=2))
    print(json.dumps(evidence,indent=2))

if __name__ == '__main__':
    asyncio.run(main())
