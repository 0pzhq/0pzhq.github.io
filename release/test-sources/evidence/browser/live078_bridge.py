"""Read-only production054 Geo-IP/MQTT qualification network adapter.

Ephemeral admission identities; no credentials or public IPs persisted.
Uses the exact ordinary signed-admission/MQTT contract and normal TLS trust.
"""
import asyncio, json, pathlib, struct, sys, urllib.request, urllib.error, uuid
from types import SimpleNamespace
from aiohttp import WSMsgType
from websockets.asyncio.client import connect

SUPPORT = pathlib.Path(__file__).resolve().parents[2] / 'work/support076/qualification/connectivity'
sys.path.insert(0, str(SUPPORT))
from local_geoip_bridge import Local, emit
from live_mqtt_probe import credentials, packet, txt, parse_packets, BROKER

ORIGINS = ['https://0pz.me', 'https://0pz.pages.dev', 'https://0pzhq.github.io']

class Socket:
    def __init__(self, ws): self.ws = ws
    async def send_bytes(self, value): await self.ws.send(value)
    async def close(self): await self.ws.close()
    def __aiter__(self): return self
    async def __anext__(self):
        try: data = await self.ws.recv()
        except Exception: raise StopAsyncIteration
        return SimpleNamespace(type=WSMsgType.BINARY, data=data)

def request_provider(url, origin):
    if url not in ['https://api64.ipify.org/?format=json', 'https://api64.ipify.org?format=json']:
        raise ValueError('Unexpected provider URL')
    if origin not in ORIGINS: raise ValueError('Unexpected test origin')
    request = urllib.request.Request(url, headers={'Origin': origin, 'Cache-Control': 'no-store'}, method='GET')
    try: response = urllib.request.urlopen(request, timeout=3.5)
    except urllib.error.HTTPError as error: response = error
    with response:
        return {'status': response.status, 'cors_origin': response.headers.get('Access-Control-Allow-Origin'), 'body': response.read(513).decode('utf-8')}

class Live(Local):
    async def start(self):
        self.clients = {}; self.tasks = []
        with urllib.request.urlopen('https://oz001.mooo.com/health/v1', timeout=12) as response:
            health = json.load(response)
        if health.get('release') != 'OZ-SERVER-054': raise RuntimeError('Unexpected production release')
        emit({'event': 'ready', 'server_release': health['release'], 'secure_endpoint': BROKER, 'tls_verification': 'normal public certificate and hostname verification', 'server_environment': 'actual production'})

    async def open(self, peer, origin):
        if origin not in ORIGINS: raise ValueError('Unexpected test origin')
        client_id = 'oz-' + str(uuid.uuid4())
        password = await asyncio.to_thread(credentials, origin, client_id)
        raw = await connect(BROKER, origin=origin, subprotocols=['mqtt'], compression=None, ping_interval=None, open_timeout=12)
        ws = Socket(raw)
        await ws.send_bytes(packet(0x10, txt('MQTT') + bytes([4, 194]) + struct.pack('!H', 30) + txt(client_id) + txt('oz-admission-v1') + txt(password)))
        async with asyncio.timeout(12): first = await raw.recv()
        if not any(header >> 4 == 2 and data == b'\0\0' for header, data in parse_packets(first)):
            raise RuntimeError('MQTT CONNACK rejected')
        row = {'ws': ws, 'serial': 0, 'pending': {}, 'origin': origin}
        self.clients[peer] = row
        row['reader'] = asyncio.create_task(self.read(peer, row))
        return {'connack': 0, 'origin': origin}

    async def command(self, cmd):
        if cmd['op'] == 'provider':
            try:
                result = await asyncio.to_thread(request_provider, cmd['url'], cmd['origin'])
                emit({'reply': cmd['command'], 'ok': True, **result})
            except Exception as error:
                emit({'reply': cmd['command'], 'ok': False, 'error': type(error).__name__})
            return
        await super().command(cmd)

async def main():
    live = Live()
    try:
        await live.start()
        while True:
            line = await asyncio.to_thread(sys.stdin.readline)
            if not line: break
            cmd = json.loads(line)
            if cmd.get('op') == 'shutdown': break
            live.tasks.append(asyncio.create_task(live.command(cmd)))
    finally:
        await asyncio.gather(*live.tasks, return_exceptions=True)
        await live.close()

if __name__ == '__main__': asyncio.run(main())
