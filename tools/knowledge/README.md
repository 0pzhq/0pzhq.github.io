# Maintaining the OZ intelligence entrance

The canonical documents are repository-root `llms.txt` and `llms-full.txt`. Their byte-identical `docs/` copies publish through the established GitHub Pages source, `main:/docs`. Product Knowledge, Taxonomy and Agent remain their specialized authorities. This process refreshes their shared entrance; it does not create a new ontology or runtime dependency.

## Refresh procedure

1. Read the current branches and pin exact commits in the three public repositories. Retrieve actual files through authenticated GitHub access. Start from the source paths recorded in `source-provenance.json`; inspect any changed authoritative references rather than relying on this edition's prose.
2. Read the latest applicable website release's public English creative assets and explanatory pages. Record the source release separately from the actually observed live deployment. Illustrations are not live listings. Do not ingest private catalogs, participant state or unpublished strategy.
3. Recheck taxonomy `index.json`: catalog identity, release, locale set, count, bytes and digests. Inspect representative verified payload records programmatically. Keep the whole catalog outside model context and both outputs. Distinguish the eighteen-language advisory index from the independently versioned runtime distribution.
4. Recheck the Agent's actual release, operating skill, reasoning skill, API/OpenAPI, architecture, implementation where necessary and qualification report. Separate documented, implemented and tested behavior. Never infer runtime features from a newer human UI.
5. Reconcile meaning under one editorial owner. Revise the concise orientation and substantial reference together. Preserve human objectives, complementary contributions, exact canonical identity, authorization and state distinctions. Do not concatenate worker reports. Keep historical sources' snapshot provenance intact.
6. Verify every literal Topic ID and example against approved public MAINSTREAM. Follow the index's actual URLs. Inspect the final texts for credentials, private data, invented participants, unsupported endpoints, license assertions and guarantees. Automated pattern checks supplement human review; they do not certify absence of all sensitive content.
7. Give only the orientation to an unfamiliar evaluator and test the fifteen core product/semantic/operational questions. Independently test the full reference with learning, collaboration, hobbies, assistance, research, creativity and local scenarios. Require accurate uncertainty instead of invented IDs, people or availability. Correct ambiguity and record final input hashes.
8. Copy the approved root pair into `docs/`. Run the validator, qualify external links and record actual HTTP status/content types. Distinguish environmental fetch failures from broken links. Confirm UTF-8, successful public text retrieval, no JS/authentication requirement and no application shell. Record limitations in existing browser caches separately.
9. Update source provenance, reconciliation decisions and output hashes. Use a narrowly scoped fast-forward commit based on the freshly inspected main head. Preserve unrelated files and the rich README. Let the established Pages deployment run, then compare live document bytes to the approved files.
10. Package exactly the two texts for the primary website. Do not deploy Cloudflare without the required owner authorization. Keep qualification reports and tools outside the public deployment payload.

## Reproduce validation and packaging

These scripts use Python's standard library only. Run them against a checkout that contains both root and `docs/` copies.

```sh
python3 tools/knowledge/validate_knowledge.py --root . --http --report /tmp/oz-knowledge-validation.json
python3 tools/knowledge/package_knowledge.py --root . --output /tmp/OZ-LEAP5-INTELLIGENCE-ENTRANCE-OVERLAY.zip
python3 tools/knowledge/test_mirror_knowledge.py
```

The validator's `--catalog` option accepts an independently verified local catalog for literal-ID checks. Token figures are estimates based on Unicode characters divided by four, not an exact tokenizer count. `--skip-http-domain` is for a documented environment limitation, not for concealing broken links. The report exposes skipped and unsuccessful checks.

The ZIP is deterministic for the same document bytes and Python/zlib behavior. It contains only `llms.txt` and `llms-full.txt`, with fixed metadata. It does not contain a copied website inventory, a runtime change or engineering evidence.

## Integrating with any current website baseline

The inspected website inventory registered old `/llms.txt` bytes as a non-core UI resource. That can make a service-worker fetch from a pinned page serve an older object or fail the old byte-size check. These independent knowledge documents should use ordinary network retrieval in newly acquired snapshots.

Apply the two-file overlay to the final assembled deployment, after selecting and applying the current website release. Then run the merge tool against that deployment; it reads its current inventory rather than substituting this operation's older inventory.

```sh
python3 tools/knowledge/merge_knowledge_manifest.py /path/to/final-deployment
```

The first command is a read-only plan. For the reviewed plan, apply with the exact `manifest_before_sha256` returned above:

```sh
python3 tools/knowledge/merge_knowledge_manifest.py /path/to/final-deployment --expected-manifest-sha256 REVIEWED_INPUT_SHA256 --apply --report /path/outside-deployment/knowledge-merge.json
```

The merge removes only `/llms.txt` and `/llms-full.txt` from `files` when they are non-core. It preserves all other entries, the core list, version and release metadata, refuses unexpected core registration, guards against concurrent input changes and is idempotent. Run it after all release overlays and before deployment, with the final assembly quiescent. Do not restore an older `web-resources.json` over ongoing performance work.

This is not a repair of already committed browser snapshots. Existing pinned subresource fetches can retain the old document; offline navigation can fall back to the application's HTML shell. Ordinary online HTTP retrieval and online top-level navigation are separate and must be verified. A universal repair of existing browser state requires a separately coordinated runtime/release change; this knowledge operation makes none.

## Mirror preservation

`tools/oz-publish-mirror.py` retains the existing publisher's release and approval guards. Its supported complete payload remains BASELINE-104 / WEB-106 / CLIENT-103; do not reinterpret it as a generic deployment tool for a later runtime.

The knowledge-preservation rule is independent of that payload: require a complete tracked root pair, require root/docs byte identity, copy the root pair after a generated payload, reject unrelated protected collisions, and keep the knowledge files out of the UI resource inventory. Legacy repositories without root copies still retain their existing `docs/` pair. The original older publisher also preserved these files; a stale full-reference collision caused an abort rather than silent replacement. Future publisher versions must preserve the rule.

## Discovery metadata and indexing policy

The inspected llms.txt specification is v2.1. The orientation uses one H1, a summary blockquote, a primary Base URL, standalone guidance and H2 sections with descriptive file lists, including `Optional`. `rel="describedby"` can point to the covering llms.txt in an HTML link or HTTP Link header. A Markdown alternative uses `rel="alternate"` and the relevant type.

The existing human app already exposes a more specific `/app/llms.txt` with a link to the root entrance. Existing website and developer references also lead to it. A future site-wide HTTP `Link: </llms.txt>; rel="describedby"` would provide clearer discovery without editing page bodies. It is optional here: this operation does not modify runtime, page headers, routing, robots, sitemap, canonical policy, analytics or creative engines. The primary domain remains `https://0pz.me/`; GitHub Pages provides the public mirror and repository authority.

Public knowledge provides context, not a guarantee of crawling, training inclusion, indexing or recommendations. Preserve existing licensing and runtime security contracts.

## Provenance boundaries

`source-provenance.json` records the source commits, inspected public file hashes, website source release, taxonomy and Agent versions, output hashes and reconciliation decisions. Its publication destinations are intended stable locations; actual publication commit and HTTP evidence are recorded in the operation's separate qualification report to avoid a self-referential commit/hash cycle.
