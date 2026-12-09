# Catalog discovery and runtime compatibility

The dedicated catalog authority is [OZ Taxonomy](https://github.com/0pzhq/oz-taxonomy). Its [data guide](https://github.com/0pzhq/oz-taxonomy/blob/main/DATA.md) explains the schema and retrieval; [release history](https://github.com/0pzhq/oz-taxonomy/blob/main/RELEASES.md) records source identities and compatibility.

## Current catalog data: OZ-ROLE-HINTS-001

| Catalog | Release | Records per locale | Editions | Discovery index |
| --- | --- | ---: | ---: | --- |
| MAINSTREAM | `OZ-MAINSTREAM-004` | 7,625 | 18 | [MAINSTREAM index](hinted-mainstream-index.json) |
| MASTER | `OZ-MASTER-ROLES-001` | 8,224 | 18 | [MASTER index](master-index.json) |

The [bundle index](role-hints-index.json) leads to the authoritative catalog release. These small discovery files copy its published indexes; catalog bytes remain at the exact versioned URLs they declare. Verify the intended release, locale, byte size and SHA-256 before use. The repository's [current English JSON](https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/mainstream.json) serves MAINSTREAM-004.

The optional `items[].roleHints` array contains 1–6 unique canonical Role IDs, best fit first. MAINSTREAM inherits the MASTER value by ID, and every translation carries the same ordered hints. All 18 Roles remain available on every Topic. Absence means no hint; empty arrays are never written. `STRUCTURE` and `CONTEXT` records have no hints. Existing records, translations, navigation, ordering and eligibility are unchanged.

## Retained runtime distribution

- [English runtime JSON](mainstream.json): unchanged MAINSTREAM-003.
- [Runtime index](index.json): the existing nine locale artifacts.

The runtime English file has 7,625 records, 4,629,506 bytes and SHA-256 `0cfc0cd6f936a1b48c633c84790291483b24f1a984792b49381540bb06a314f6`. Current client and Agent releases retain their approved exact catalog pins. Publishing the enriched catalogs does not update those consumers; adoption requires a compatible software release. OZ Agent v0.3.3 keeps its configured `https://0pzhq.github.io/taxonomy/mainstream.json` endpoint and digest.

For agent behavior, see the [Opportunity Zone skill](https://raw.githubusercontent.com/0pzhq/oz-agent/main/skills/opportunity-zone/SKILL.md) and the installed [OZ Agent](https://github.com/0pzhq/oz-agent) contracts. Advisory catalog lookup needs no running service. Human exploration and participation: [0pz.me](https://0pz.me/).
