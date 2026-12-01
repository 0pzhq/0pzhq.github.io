# Public OZ technical architecture

A bounded technical reference based on the public static distribution and its published metadata.

Product: Opportunity Zone (OZ) | Official website: https://0pz.me/ | Language: English | Reference edition: 2026-12-01

## Distribution

- Official human website: https://0pz.me/
- Browser application: https://0pz.me/app/
- Alternative GitHub Pages distribution: https://0pzhq.github.io/
- Public repository: https://github.com/0pzhq/0pzhq.github.io

The website and browser client are delivered as static web resources. The website includes substantial human-readable HTML, descriptions, links and localized editions. The progressive web app uses service workers and a network-backed discovery model. The public distribution is not a complete server implementation or development repository.

## Published network description

The public network manifest at https://0pz.me/network.json describes server services using HTTPS admission and secure WebSockets. Its published capabilities include MQTT-based discovery and protocol OZ-052. The manifest also advertises a Nostr service with external-introduction-v1. These are descriptions of the published network interfaces; their existence does not establish unrestricted external access, a public agent-control API or current service availability.

Geographic discovery is represented in the public product using selected areas and GeoHash-related context. A geographic choice and virtual/IRL participation mode are distinct.

## Release identity

At public repository source commit `8f9295f0bcb231ae2be1be0d3d8ed25a8d5f438a`:

| Component | Public metadata |
| --- | --- |
| Website | WEB-075 |
| Client | CLIENT-079 |
| Client protocol | OZ-052 |
| Website resource manifest | /oz-031/web-resources.json |
| Client build metadata | /app/build-info.json |

The source metadata is available through [website-release.json](https://0pzhq.github.io/website-release.json) and [app/build-info.json](https://0pzhq.github.io/app/build-info.json). Version numbers describe this reference snapshot, not a claim about the latest deployment on every host.

## Knowledge and editorial layers

This knowledge library describes product concepts, public use cases, expression labels, references and possible encounters. A public Topic identifier connects examples referring to the same activity or subject. It is not a peer identity or proof of network activity.

The extracted public corpus contains 17 world categories, 51 featured category references and 675 scenario records linked to 246 distinct Topic identifiers across the 17 category pages. Editorial examples are not the catalog authority; resolve actual participation IDs in MAINSTREAM. The published Mood and Intention galleries each provide 24 labels.

The material is available as HTML, Markdown, plain text and JSON. It requires no execution of the OZ client to retrieve. Live discovery and private participation remain separate product functions.

## Agent integration

[oz-taxonomy](https://github.com/0pzhq/oz-taxonomy) is the dedicated MAINSTREAM vocabulary and schema reference. Its [English JSON](https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/mainstream.json) is an additional stable retrieval location for the same public data. The [production English JSON](https://0pzhq.github.io/taxonomy/mainstream.json) and [published release index](https://0pzhq.github.io/taxonomy/index.json) remain unchanged; verify artifact identity using the index.

Use the [Opportunity Zone skill](https://github.com/0pzhq/oz-agent/blob/main/skills/opportunity-zone/SKILL.md) for agent reasoning and authorized operation. [OZ-AGENT](https://github.com/0pzhq/oz-agent) owns the executable service, local API and compatibility contract. Use a compatible installation with its verified active MAINSTREAM catalog for live operations; the repository JSON is for retrieval, not a replacement for the 003 configured runtime endpoint. Humans participate at [0pz.me](https://0pz.me/). Catalog records and editorial examples are not evidence of live presence.
