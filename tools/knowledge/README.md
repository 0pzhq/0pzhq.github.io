# Maintaining the OZ intelligence entrance

The canonical documents are repository-root `llms.txt` and `llms-full.txt`. Their byte-identical `docs/` copies publish through the established GitHub Pages source, `main:/docs`. The same paired-copy rule applies to `.well-known/agent-skills/index.json` and its generated archives under `agent-skills/`. Product Knowledge, Taxonomy and Agent remain their specialized authorities. This process refreshes their shared entrance; it does not create a new ontology, independently maintained skill or runtime dependency.

## Refresh procedure

1. Read the current branches and pin exact commits in the three public repositories. Retrieve actual files through authenticated GitHub access. Start from the source paths recorded in `source-provenance.json`; inspect any changed authoritative references rather than relying on this edition's prose.
2. Read the latest applicable website release's public English creative assets and explanatory pages. Record the source release separately from the actually observed live deployment. Illustrations are not live listings. Do not ingest private catalogs, participant state or unpublished strategy.
3. Recheck taxonomy `index.json`: catalog identity, release, locale set, count, bytes and digests. Inspect representative verified payload records programmatically. Keep the whole catalog outside model context and both outputs. Distinguish the eighteen-language advisory index from the independently versioned runtime distribution.
4. Recheck the Agent's actual release, operating skill, reasoning skill, API/OpenAPI, architecture, implementation where necessary and release notes. Describe behavior from the matching version. Never infer runtime features from a newer human UI.
5. Reconcile meaning under one editorial owner. Revise the concise orientation and substantial reference together. Preserve human objectives, complementary contributions, exact canonical identity, authorization and state distinctions. Do not concatenate worker reports. Keep historical sources' snapshot provenance intact.
6. Verify every literal Topic ID and example against approved public MAINSTREAM. Follow the index's actual URLs. Inspect the final texts for credentials, private data, invented participants, unsupported endpoints, license assertions and guarantees. Automated pattern checks supplement human review; they do not certify absence of all sensitive content.
7. Give only the orientation to an unfamiliar evaluator and test the fifteen core product/semantic/operational questions. Independently test the full reference with learning, collaboration, hobbies, assistance, research, creativity and local scenarios. Require accurate uncertainty instead of invented IDs, people or availability. Correct ambiguity and record final input hashes.
8. Copy the approved root pair into `docs/`. Run the validator, qualify external links and record actual HTTP status/content types. Distinguish environmental fetch failures from broken links. Confirm UTF-8, successful public text retrieval, no JS/authentication requirement and no application shell. Record limitations in existing browser caches separately.
9. Update source provenance, reconciliation decisions and output hashes. Use a narrowly scoped fast-forward commit based on the freshly inspected main head. Preserve unrelated files and the rich README. Let the established Pages deployment run, then compare live document bytes to the approved files.
10. Refresh the two existing skill packages as described below, then package the two texts, Skills Index and its currently referenced archives for the primary website. Do not deploy Cloudflare without the required owner authorization. Keep qualification reports and tools outside the public deployment payload.

## Reproduce validation and packaging

These scripts use Python's standard library only. Run them against a checkout that contains both root and `docs/` copies.

```sh
python3 tools/knowledge/validate_knowledge.py --root . --http --report /tmp/oz-knowledge-validation.json
python3 tools/knowledge/package_knowledge.py --root . --output /tmp/OZ-LEAP5-INTELLIGENCE-ENTRANCE-OVERLAY.zip
python3 tools/knowledge/test_mirror_knowledge.py
python3 tools/knowledge/qualify_delivery.py --root . --origin https://0pzhq.github.io --report /tmp/oz-public-delivery.json
```

The validator's `--catalog` option accepts an independently verified local catalog for literal-ID checks. Token figures are estimates based on Unicode characters divided by four, not an exact tokenizer count. `--skip-http-domain` is for a documented environment limitation, not for concealing broken links. The report exposes skipped and unsuccessful checks.

The overlay ZIP is deterministic for the same input bytes and Python/zlib behavior. It contains only `llms.txt`, `llms-full.txt`, `.well-known/agent-skills/index.json`, and the two archives referenced by that index, with fixed metadata. It does not contain historical archives, a copied website inventory, a runtime change or engineering evidence.

## Refreshing Agent Skills Discovery

The [discovery RFC](https://github.com/cloudflare/agent-skills-discovery-rfc) is draft v0.2.0. Its exact schema identifier is `https://schemas.agentskills.io/discovery/0.2.0/schema.json`. The RFC defines that URI as an opaque version identifier that need not resolve; local validation implements the inspected field rules and must not be represented as a downloaded official schema.

The authoritative skills are `skills/opportunity-zone/SKILL.md` (`opportunity-zone`, opportunity reasoning) and root `SKILL.md` (`oz-client`, authorized service operation) in `0pzhq/oz-agent`. Their responsibilities and authorization boundaries remain unchanged. Discovery and download grant no execution authority.

1. Resolve the current Agent commit through authenticated GitHub access. Use `snapshot_agent_skills.py` to read both skills and their relative documentation closure from that committed source into a separate staging directory. The script writes `agent-skills-source.json` with exact paths, Git blob SHAs, SHA-256 values, byte sizes, source release and external repository references. Review new links and frontmatter when the source changes.
2. Run `build_agent_skills.py` against those verified sources and the reviewed manifest. It checks every source byte against both Git and SHA-256, generates each archive deterministically, checks frontmatter and relative-reference closure, and derives descriptions directly from the authoritative skill frontmatter.
3. The archive root contains `SKILL.md`, as the RFC requires. The advisory skill's repository-relative operating references are relocated into its bundled `source/` tree. Repository implementation and installer links point to immutable public source URLs. Only link destinations change; every transformation and original/packaged hash is recorded in the archive's provenance. Source instructions and frontmatter are preserved; only link destinations change when a document moves or a referenced executable remains outside the archive. No runtime, dependencies, complete catalog, credentials or executable scripts are bundled.
4. The builder uses stored ZIP entries, sorted names, fixed timestamps and mode `0644`; no compression-library variation affects the skill artifact bytes. It hashes the final archive bytes and writes the index. Use `--mirror-docs` for paired publication. Existing artifact paths are immutable: different bytes cause an abort. If transport packaging changes for the same source commit, use a new explicit `--revision package2` suffix and preserve the old archive.
5. Independently inspect archive safety, supporting links, source equivalence and sensitive data. Give the final orientation/full reference to independent evaluators and confirm the advisory/operational distinction survives discovery integration. Regenerate the overlay only after the knowledge and packages are final.
6. Publish new immutable archives first through a narrow commit, then generate the final index using that publication commit's raw GitHub URL base. Qualify the exact advertised URLs before switching the index. GitHub Pages serves ZIP copies as `application/x-zip-compressed`; commit-pinned raw GitHub serves the same bytes as the RFC-required `application/zip`. This edition therefore advertises the qualified immutable raw URLs and preserves the corresponding Pages copies. Verify GET/HEAD, JSON/ZIP MIME types, exact downloaded digests, CORS, caching, missing-resource 404s and no HTML shell. The index is shared unchanged between the primary origin and mirror.

```sh
python3 tools/knowledge/snapshot_agent_skills.py --source-repo /path/to/oz-agent --source-ref AGENT_SOURCE_COMMIT --output /path/to/pinned-public-agent-sources
python3 tools/knowledge/build_agent_skills.py --source-dir /path/to/pinned-public-agent-sources --output-root . --mirror-docs --archives-only
python3 tools/knowledge/build_agent_skills.py --source-dir /path/to/pinned-public-agent-sources --manifest tools/knowledge/agent-skills-source.json --output-root . --artifact-origin https://raw.githubusercontent.com/0pzhq/0pzhq.github.io/ARTIFACT_PUBLICATION_COMMIT/docs --mirror-docs --verify-external --report /tmp/oz-skills-build.json
```

Replace `ARTIFACT_PUBLICATION_COMMIT` with the actual forty-character commit that already contains those exact archive bytes; never use `main` for a raw artifact URL. During the first stage, use `--archives-only --mirror-docs` and publish the generated root/docs archive pairs while retaining the previous working index. Then regenerate the index with the verified new publication commit and publish it. The filename contains the authoritative Agent source commit; the raw URL separately pins the Knowledge repository artifact publication commit. These are distinct identities.

`PACKAGE-PROVENANCE.json` inside each archive describes its source mapping and link relocations. Refresh from the source repository, never by editing the distributed archive's instructions. The archive is not an installed service; commands in its operating documentation require a separately installed compatible OZ-AGENT release and the appropriate user authority.

## Integrating with any current website baseline

The inspected website inventory registered old `/llms.txt` bytes as a non-core UI resource. That can make a service-worker fetch from a pinned page serve an older object or fail the old byte-size check. These independent knowledge documents should use ordinary network retrieval in newly acquired snapshots.

Apply the five-file knowledge/discovery overlay to the final assembled deployment, after selecting and applying the current website release. Then run the merge tool against that deployment; it reads its current inventory rather than substituting this operation's older inventory.

```sh
python3 tools/knowledge/merge_knowledge_manifest.py /path/to/final-deployment
```

The first command is a read-only plan. For the reviewed plan, apply with the exact `manifest_before_sha256` returned above:

```sh
python3 tools/knowledge/merge_knowledge_manifest.py /path/to/final-deployment --expected-manifest-sha256 REVIEWED_INPUT_SHA256 --apply --report /path/outside-deployment/knowledge-merge.json
```

The merge removes only independent knowledge/discovery resources from `files` when they are non-core: the two texts, a present valid index, its verified current archives and recognized historical versioned archives. It validates index digests, preserves all unrelated entries, the core list, version and release metadata, refuses unexpected core registration, guards against concurrent input changes and is idempotent. With no Skills Index it retains the earlier two-document behavior. Run it after all release overlays and before deployment, with the final assembly quiescent. Do not restore an older `web-resources.json` over ongoing performance work.

This is not a repair of already committed browser snapshots. Existing pinned subresource fetches can retain the old document; offline navigation can fall back to the application's HTML shell. Ordinary online HTTP retrieval and online top-level navigation are separate and must be verified. A universal repair of existing browser state requires a separately coordinated runtime/release change; this knowledge operation makes none.

## Mirror preservation

`tools/oz-publish-mirror.py` retains the existing publisher's release and approval guards. Its supported complete payload remains BASELINE-104 / WEB-106 / CLIENT-103; do not reinterpret it as a generic deployment tool for a later runtime.

The preservation rule is independent of that payload: require complete tracked canonical resources, require root/docs byte identity, copy canonical resources after a generated payload, validate Skills Index digests, preserve historical immutable archives, reject conflicting artifact bytes and unrelated protected collisions, and keep independent resources out of the UI resource inventory. Legacy repositories without root knowledge copies still retain their existing `docs/` pair. The original older publisher also preserved those files; a stale full-reference collision caused an abort rather than silent replacement. Future publisher versions must preserve these rules.

## Discovery metadata and indexing policy

The inspected llms.txt specification is v2.1. The orientation uses one H1, a summary blockquote, a primary Base URL, standalone guidance and H2 sections with descriptive file lists, including `Optional`. `rel="describedby"` can point to the covering llms.txt in an HTML link or HTTP Link header. A Markdown alternative uses `rel="alternate"` and the relevant type.

The existing human app already exposes a more specific `/app/llms.txt` with a link to the root entrance. Existing website and developer references also lead to it. A future site-wide HTTP `Link: <https://0pz.me/llms.txt>; rel="describedby"` would provide clearer discovery without editing page bodies. The requested `Link: <https://0pz.me/.well-known/agent-skills/index.json>; rel="agent-skills"; type="application/json"` can be an additional convention, but `agent-skills` is not defined by the inspected RFC or registered in the inspected IANA relation registry. The well-known index supplies discovery without that header.

Coordinate response-header changes with ZERO DRAG. The accompanying `zero-drag-headers.fragment` contains only proposed resource-scoped static-header additions; it is engineering input, not a replacement `_headers` file and is excluded from the overlay. Merge against the final release, preserving existing security, cache and app-specific Link rules. Any site-wide Link addition is a separate coordinated merge. This operation does not change runtime, page headers, routing, robots, sitemap, canonical policy, analytics or creative engines. The primary domain remains `https://0pz.me/`; GitHub Pages provides the public mirror and repository authority.

After authorized primary deployment, run `qualify_delivery.py --root . --origin https://0pz.me --report /tmp/oz-primary-delivery.json` and rescan `https://isitagentready.com/0pz.me`. The public scanner also documents POST `https://isitagentready.com/api/scan` with JSON `{"url":"https://0pz.me","format":"json"}`. Record the actual `checks.discovery.agentSkills.status`. A blocked API request is not a scan result; the normal browser UI is an available alternative. A mirror scan does not prove the primary endpoint is deployed.

Public knowledge provides context, not a guarantee of crawling, training inclusion, indexing or recommendations. Preserve existing licensing and runtime security contracts.

## Provenance boundaries

`source-provenance.json` records the source commits, inspected public file hashes, website source release, taxonomy and Agent versions, output hashes and reconciliation decisions. Its publication destinations are intended stable locations; actual publication commit and HTTP evidence are recorded in the operation's separate qualification report to avoid a self-referential commit/hash cycle.
