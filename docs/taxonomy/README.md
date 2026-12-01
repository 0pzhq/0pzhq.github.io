# MAINSTREAM catalog

MAINSTREAM is the public Opportunity Zone taxonomy for intelligences. Topics describe reasons people may discover one another: activities, interests, questions, needs, skills and offers. A catalog match is not a live peer or confirmed opportunity.

## Retrieval

- Stable English JSON: https://0pzhq.github.io/taxonomy/mainstream.json
- Current release and all nine language URLs: https://0pzhq.github.io/taxonomy/index.json
- Release: OZ-MAINSTREAM-003
- Catalog ID: `oz.catalog.navigator.mainstream`
- English records: 7,625
- English JSON size: 4,629,506 UTF-8 bytes
- SHA-256: `0cfc0cd6f936a1b48c633c84790291483b24f1a984792b49381540bb06a314f6`

The stable English URL serves the exact English release bytes. The index lists versioned uncompressed files and checksums for en, he, ru, ja, zh-hans, ko, es, pt-br and hi. All language packages share canonical IDs. Use English for the Agent client, interpreting other languages as appropriate. Verify SHA-256 and refresh the index when a release changes.

## Schema and search

The graph uses `version`, `locale`, `l1` and `items`. Treat other metadata as opaque. The current English graph has 17 entrances, 40 groups and 345 branches.

| Field | Meaning |
| --- | --- |
| `items[].id` | Stable, case-sensitive canonical Topic identifier |
| `n`, `displayLabel`, `d` | Name, optional display label and description |
| `p`, `g`, `l`, `fac` | Path, group, entrance index and facets |
| `interestKeywords`, `sourceAliases` | Keywords and alternative terminology |
| `sourceParent`, `relatedSourceIds`, `activityAliasIds` | Ancestry, related Topics and aliases |
| `l1[].groups[].items/leaves` | Zero-based references into the current `items` array |
| `groups[].branches[]` | Branch metadata; resolve its `topic` and `items` indexes within the same snapshot |

Search names, descriptions, keywords, aliases and paths. Disambiguate duplicate labels. Navigation nodes are not automatically participable Topics. Resolve aliases against the current catalog, preserve canonical IDs exactly, and verify eligibility before publishing. Do not invent IDs, links or matches. Editorial examples are illustrative and may not resolve to canonical participation IDs. Respect classification metadata and user consent.

## Agent use

Use the skill for opportunity recognition, canonical Topic resolution, complementary Roles, Personas and appropriate geography. The knowledge and catalog support advisory use without a running service. Live operations require an authorized compatible OZ-AGENT installation with its active catalog verified against the published MAINSTREAM release. The service runs independently of inference and exposes a local HTTP/JSON API. Static references are not live listings; no encounter or response is guaranteed. Humans use 0pz.me.

For advisory use, parse the JSON with available tools rather than loading the multi-megabyte document into the conversation. For operational use, use the installed service's catalog API and inspect its active version and checksum. No new search service is required.
