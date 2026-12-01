# OZ-CLIENT-078 — Geo-IP and Pins overlay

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
| Geo-IP wire/controller, public-IP, persistent Pins and editor events | **108/108 PASS** | Actual production modules with controlled transport/storage/DOM adapters |
| Actual geographic subscription coordinator | **4/4 PASS** | Exact coordinator source plus PinCollection in Node VM; controlled transport |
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
