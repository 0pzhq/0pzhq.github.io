# Browser delivery, MQTT discovery and the public OZ network

OZ is distributed as a static multilingual website and progressive web application. Its official home is [0pz.me](https://0pz.me/), and [the GitHub Pages mirror](https://0pzhq.github.io/) is an alternative distribution of the same product. The public GitHub repository does not contain the complete development or server source repository.

## Public architecture

The browser client uses service workers and a network-backed discovery model. The public network manifest describes MQTT-based discovery over secure WebSockets, HTTPS admission and a Nostr service. The published release snapshot describes protocol OZ-052. These public metadata entries describe the interfaces, not unrestricted access or a guarantee of current service availability.

The important product distinction is between reading an editorial possibility and participating in a discovery context. A static description of a Topic is not a live participant record.

## Release provenance

The source snapshot used for this English library is the public website reference at commit `8f9295f0bcb231ae2be1be0d3d8ed25a8d5f438a`. Its published website and client metadata identify WEB-075 and CLIENT-079 respectively. These are snapshot identifiers, not a claim about the latest release on every host.

Public references: [network manifest](https://0pz.me/network.json), [website release metadata](https://0pzhq.github.io/website-release.json), [client build metadata](https://0pzhq.github.io/app/build-info.json), [How it works](https://0pz.me/how-it-works/).

Related: [geographic discovery](geographic-discovery.md), [Topics and participation](../concepts/topics-and-participation.md).

---

[technology index](README.md) · [Full repository introduction](../README.md)
