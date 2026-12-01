# English OZ MASTER taxonomy

The MASTER taxonomy is the complete English catalog used by Opportunity Zone's Navigator. Its Topics describe possible reasons for people to discover one another, including interests, activities, questions, needs and offers. A Topic match identifies a catalog entry. Participant presence, opportunity availability and current activity require live network data.

## Fetch and verify

[GitHub Pages JSON](https://0pzhq.github.io/taxonomy/master.json) · [Raw GitHub JSON](https://raw.githubusercontent.com/0pzhq/0pzhq.github.io/main/docs/taxonomy/master.json) · [Repository file](https://github.com/0pzhq/0pzhq.github.io/blob/main/docs/taxonomy/master.json)

The snapshot is the exact UTF-8 JSON obtained by decompressing the English `packages.en` entry in the [production bootstrap manifest](https://0pz.me/app/catalog/bootstrap/manifest.json). The source catalog ID is `oz.catalog.navigator.expanded-review`, and its release and schema are `oz.navigator.v4.expanded-review`.

- **Inventory** — 8,224 Topic records, including structural records and 304 records with `adult: true`.
- **Hierarchy** — 17 entrances, 43 groups and 365 branches.
- **File size** — 5,018,474 bytes.
- **SHA-256** — `cd282d4bf4a38196c10962838af90363a48a409671b53727429df07d820313f5`, equal to the English manifest entry's `descriptor.hash`.

## Schema and traversal

| Field | Meaning |
| --- | --- |
| `version`, `locale`, `masterSha256` | Navigator catalog version, package locale (`en`) and upstream source digest. Use the file checksum above to verify the published bytes. |
| `l1[]` | Ordered browse entrances with `id`, `label`, `desc`, `icon`, `axes` and `groups`. |
| `groups[].items` and `groups[].leaves` | Zero-based references into the top-level `items` array. `items` lists all browse records in the group. `leaves` lists its direct Topics. |
| `groups[].branches[]` | Branch metadata with its own `id` and label `n`. Resolve `topic` as the anchor Topic index when it is non-null, and `items` as the Topic indexes under the branch. |
| `items[].id`, `n`, `d`, `p`, `g` | Canonical Topic ID, name, description when populated, source or browse path text, and group label. An optional `displayLabel` supplies an alternate display name. |
| `items[].l`, `promoted`, `fac` | Entrance index (`-1` means unassigned), browse promotion flag and optional facet assignments. |
| `items[].sourceParent`, `relatedSourceIds`, `activityAliasIds` | Optional source parent ID, references to related source Topics and activity aliases. The source tree is rooted at `oz:root`. An alias may exist only as metadata. |

Use `items[].id` as the opaque, case-sensitive canonical identifier. Labels, display paths, branch IDs and array positions can change between snapshots. To browse, start at `l1[].groups`, dereference the indexes within the same snapshot, and use `sourceParent` for source ancestry. Use the full `items` array when you need structural or reference Topics outside the browse hierarchy.

## Classification

`items[].adult` is the Navigator adult classification. `tiers`, `treat`, optional `disposition` and other catalog fields retain the source and editorial metadata. For source-backed records, `sourceEligibility` carries an upstream `adultRequired` flag, `reasonCodes` and `classificationVersion`. The two adult flags can differ. Use `adult` for the Navigator classification and read the upstream fields separately if they are relevant to your policy.

## Search and update

1. Index names (`n` and optional `displayLabel`), descriptions (`d`), `interestKeywords`, `sourceAliases` and path text (`p`). Use entrance, group and facet context to disambiguate similar labels.
2. Extract the activity, subject and constraints from the person's wording. Retrieve candidates by keywords or semantic similarity, then use branch context and `promoted` to prioritize browseable Topics for discovery. Return the matching `id`, label and context from the snapshot.
3. Refresh from the stable JSON URL. Check the file SHA-256 for changes even when `version` stays the same. Rebuild indexes, resolve saved IDs against the refreshed snapshot, and use a commit-pinned raw GitHub URL for reproducible results.
