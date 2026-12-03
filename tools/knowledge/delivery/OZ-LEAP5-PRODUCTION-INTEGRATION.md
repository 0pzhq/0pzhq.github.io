# LEAP 5 production integration

Apply this ZIP after the completed ZERO DRAG baseline has been assembled. Do not use an earlier baseline or replace any shared infrastructure. The ZIP contains exactly the five approved public resources, relative to the deployment root. All five match the published Knowledge commit e92123bebb86b648cb452921c3cfe7792322201c and its provenance digests. Outer ZIP uses stored compression; member bytes remain unchanged.

Archive SHA-256: `2d797e59d682ab3072d62c41babaed5c570f7864f99a755fb53e38153240136d`.

## Apply

Keep the archive and checksum file outside the deployment root. Verify the outer checksum with `sha256sum OZ-LEAP5-INTELLIGENCE-ENTRANCE-OVERLAY.zip` and compare to the value above. Run `unzip -t OZ-LEAP5-INTELLIGENCE-ENTRANCE-OVERLAY.zip` and review `unzip -l OZ-LEAP5-INTELLIGENCE-ENTRANCE-OVERLAY.zip`. Then run `unzip -o OZ-LEAP5-INTELLIGENCE-ENTRANCE-OVERLAY.zip -d /path/to/final-deployment`. Only the five knowledge paths may be overwritten. Do not deploy the delivery branch or evidence folder.

## Final assembly checks (ZERO DRAG owns shared files)

If the latest web resource inventory still registers the knowledge documents, index or skill archives, remove only the independent, non-core discovery entries using the reviewed manifest-merge procedure at https://github.com/0pzhq/0pzhq.github.io/blob/e92123bebb86b648cb452921c3cfe7792322201c/tools/knowledge/README.md. Do not substitute an old manifest or alter release metadata. Confirm the resources bypass locale/application-shell routing and are not startup dependencies. ZERO DRAG owns shared HTTP header and discovery metadata integration; no _headers replacement is included. Check text/plain UTF-8 for the knowledge texts, application/json for the index, public CORS, revalidation for the index and immutable caching for versioned artifacts. The index advertises immutable raw GitHub archive URLs with the required application/zip MIME type. Existing browser service-worker caches need separate qualification.

## Post-deployment

Use the existing qualification script pinned to the approved commit:

```sh
curl -fsSLo /tmp/oz-qualify-delivery.py https://raw.githubusercontent.com/0pzhq/0pzhq.github.io/e92123bebb86b648cb452921c3cfe7792322201c/tools/knowledge/qualify_delivery.py
python3 /tmp/oz-qualify-delivery.py --root /path/to/final-deployment --origin https://0pz.me --report /tmp/oz-primary-delivery.json
curl -fsSI https://0pz.me/llms.txt
curl -fsSI https://0pz.me/llms-full.txt
curl -fsSI https://0pz.me/.well-known/agent-skills/index.json
```

Rescan https://isitagentready.com/0pz.me?checks=agentSkills. Confirm both entries pass and no redirect or HTML shell is served. The qualification script checks the advertised immutable artifacts, not the primary-origin duplicate archive URLs; additionally GET/HEAD both primary archive paths and compare their bytes to SHA256SUMS. No Cloudflare deployment was performed by this operation. The real final ZERO DRAG filesystem was unavailable, so validate on that final assembly before deploying.
