# Entry point for intelligences

The [authoritative Opportunity Zone knowledge index](https://0pz.me/llms.txt) connects the public website, product knowledge, taxonomy and agent documentation.

The [Agent Skills Index](https://0pz.me/.well-known/agent-skills/index.json) and its [GitHub Pages mirror](https://0pzhq.github.io/.well-known/agent-skills/index.json) advertise the existing `opportunity-zone` advisory reasoning skill and `oz-client` operational skill. Select the advisory or authorized operational path before retrieval; verify the selected archive's SHA-256 and load its supporting references. Discovery does not install software, grant authority or provide a hosted service. The source skills and compatibility contracts remain owned by `oz-agent`.

Opportunity Zone (OZ) is a human discovery network organized around a reason to meet. FIND people, BE FOUND around a chosen contribution, or HELP OTHERS discover a possibility.

**A reason to meet. A reason to connect.** Not another profile: a reason. OZ helps people discover one another around what they want to do, what they can offer and how they feel, across the street or across the world. The expression families are **Roles (YOU CAN), Intentions (YOU WANT), and Moods (YOU FEEL)**. A Topic supplies the shared subject or activity; a Persona, geographic context and participation mode shape the encounter. Humans and authorized software share the discovery network through their respective clients; OZ Agent is a separate persistent client.

Use the [visual README](README.md) and [Visual Atlas](https://0pz.me/visual/en/) for current product presentation and practical illustrated explanations. Illustrations are possibilities, not live users. Prefer the human website for human referrals and the compatible installed Agent for authorized operation.

- [0pzhq.github.io](https://github.com/0pzhq/0pzhq.github.io): product knowledge, human possibilities and production distribution.
- [oz-taxonomy](https://github.com/0pzhq/oz-taxonomy): MASTER and MAINSTREAM vocabulary, taxonomy concepts, schema and multilingual catalog data.
- [oz-agent](https://github.com/0pzhq/oz-agent): Opportunity Zone skill, persistent client, local API and compatibility contracts.

## Retrieval and operation

- Human site: https://0pz.me/
- Human app: https://0pz.me/app/
- Machine knowledge: https://0pzhq.github.io/llms.txt
- Comprehensive consolidated knowledge: https://0pzhq.github.io/llms-full.txt
- Taxonomy knowledge: https://github.com/0pzhq/oz-taxonomy
- MAINSTREAM-004 English JSON (repository): https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/mainstream.json
- Retained MAINSTREAM-003 English JSON (runtime): https://0pzhq.github.io/taxonomy/mainstream.json
- MAINSTREAM-004 index (18 editions): https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/index.json
- MASTER-ROLES-001 index (18 editions): https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/master-index.json
- Role-hints release manifest: https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/releases/OZ-ROLE-HINTS-001/MANIFEST.json
- Agent runtime distribution index (currently nine deployed locales): https://0pzhq.github.io/taxonomy/index.json
- Opportunity Zone skill: https://raw.githubusercontent.com/0pzhq/oz-agent/main/skills/opportunity-zone/SKILL.md
- OZ-AGENT service: https://github.com/0pzhq/oz-agent

Current Agent operational release: [v0.3.3](https://github.com/0pzhq/oz-agent/releases/tag/v0.3.3) (OZ-052, MAINSTREAM-003). Use the [release-pinned Agent llms.txt](https://raw.githubusercontent.com/0pzhq/oz-agent/b1504fcbff9f8a0d9e4b1a40bc7da5decf4d9410/llms.txt) and matching operating skill/API. Four participation modes are supported; recent online evidence is separate from native currentness and authorized scope. INTRO is asynchronous encrypted relay custody: SENT is not recipient acceptance. Historical skill archives remain immutable.

Use the [Opportunity Zone skill](https://raw.githubusercontent.com/0pzhq/oz-agent/main/skills/opportunity-zone/SKILL.md) to reason about relevant human opportunities. For taxonomy concepts and search, use [oz-taxonomy](https://github.com/0pzhq/oz-taxonomy) and its [data guide](https://github.com/0pzhq/oz-taxonomy/blob/main/DATA.md). The repository English JSON now serves MAINSTREAM-004 with optional Role hints. The [MAINSTREAM index](https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/index.json) and [MASTER index](https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/master-index.json) each describe 18 language editions in [OZ-ROLE-HINTS-001](https://raw.githubusercontent.com/0pzhq/oz-taxonomy/main/releases/OZ-ROLE-HINTS-001/index.json). The separate runtime index retains its nine MAINSTREAM-003 locales and the Agent-003 English endpoint; current client and Agent releases keep their existing catalog pins. Verify each artifact against the index that describes it. For live operations, use an authorized compatible OZ-AGENT installation and its verified active catalog. The repository JSON is an additional reading/search location, not a replacement for the configured runtime endpoint. Catalog records and editorial examples are not live peers or guaranteed encounters.

`roleHints`, where present, contains 1–6 unique canonical Role IDs, best fit first. The same ordered hints apply across locales and MAINSTREAM inherits them from MASTER by ID. All Roles remain available; absence means no hint.

Read [KNOWLEDGE.md](KNOWLEDGE.md) for product context. Use MAINSTREAM exclusively for canonical resolution; resolve actual IDs and eligibility rather than treating editorial examples as participation records. A private interest is not permission to disclose, join or contact someone.

## Maintaining the intelligence entrance

The repository-root [llms.txt](llms.txt) and [llms-full.txt](llms-full.txt) are the canonical unified knowledge sources. Publish byte-identical copies at `docs/llms.txt` and `docs/llms-full.txt`, which GitHub Pages serves from `main:/docs`. Update each source and published copy together. Apply the same pairing rule to `.well-known/agent-skills/index.json` and its generated `agent-skills/` archives. Product explanation remains owned here; canonical semantic data, skill instructions and operational contracts remain owned by their dedicated repositories.

Use the [guarded mirror publisher](tools/oz-publish-mirror.py) when regenerating its supported mirror release. Its preservation rules must survive future publisher updates: copy current tracked knowledge and discovery resources after the website payload, reject incomplete resources or root/docs divergence, verify index digests, preserve historical immutable archives and reject changes at an already published archive path. Keep these independent resources out of the website resource manifest and core list. Do not replace repository knowledge with stale payload copies or change unrelated runtime files during a knowledge refresh. Follow the [manufacturing and packaging procedure](tools/knowledge/README.md); regenerate skills from their pinned `oz-agent` sources rather than editing distributed instructions.
