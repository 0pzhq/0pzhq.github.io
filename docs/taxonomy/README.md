# MAINSTREAM catalog distribution

The dedicated taxonomy knowledge repository is [oz-taxonomy](https://github.com/0pzhq/oz-taxonomy). Read [TAXONOMY.md](https://github.com/0pzhq/oz-taxonomy/blob/main/TAXONOMY.md) for canonical identity, [DATA.md](https://github.com/0pzhq/oz-taxonomy/blob/main/DATA.md) for schema and search, and [RELEASES.md](https://github.com/0pzhq/oz-taxonomy/blob/main/RELEASES.md) for the documented release. This existing documentation URL remains available as the distribution and compatibility entry point.

## Retrieval

- Stable English production JSON: https://0pzhq.github.io/taxonomy/mainstream.json
- Stable English repository JSON: https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/mainstream.json
- Published release index and nine language artifacts: https://0pzhq.github.io/taxonomy/index.json

The repository location is an additional retrieval URL for the same English data, not a new catalog. Check the intended release, file size and SHA-256 against the published index. Versioned locale URLs in the index are preferred for reproducibility. MAINSTREAM-003 has 7,625 canonical records in each locale, including navigation and reference entries; not every record is a participation Topic. The English artifact is 4,629,506 bytes with SHA-256 `0cfc0cd6f936a1b48c633c84790291483b24f1a984792b49381540bb06a314f6`.

## Runtime compatibility

Use the [Opportunity Zone skill](https://raw.githubusercontent.com/0pzhq/oz-agent/main/skills/opportunity-zone/SKILL.md) for agent behavior and [OZ-AGENT](https://github.com/0pzhq/oz-agent) for the actual runtime contract. OZ-AGENT-003 accepts the existing English production URL in its configuration and pins the approved release digest. Do not replace that configured URL with the repository retrieval URL or bypass the digest check. Future catalog releases require a compatible client update. Advisory lookup does not require a running service.

The static catalog is not a live listing. Human exploration and participation: [0pz.me](https://0pz.me/).
