#!/usr/bin/env python3
"""Qualify anonymous HTTP delivery of the OZ knowledge and skill discovery files.

This is a release-time standard-library tool, never a website startup dependency.
It reads approved local bytes, performs GET/HEAD, and records actual observations.
It does not install skills, execute their contents, or change remote resources.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import hashlib
import importlib.util
import json
from pathlib import Path
import urllib.error
import urllib.parse
import urllib.request

INDEX = ".well-known/agent-skills/index.json"
HEADERS = ("content-type", "content-length", "cache-control", "etag",
           "last-modified", "access-control-allow-origin", "content-encoding",
           "x-content-type-options", "link")


def sha(data):
    return hashlib.sha256(data).hexdigest()


def artifact_path(url):
    """Share repository-owned URL mapping with the guarded mirror publisher."""
    source = Path(__file__).resolve().parents[1] / "oz-publish-mirror.py"
    spec = importlib.util.spec_from_file_location("oz_delivery_resource_rules", source)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.skill_artifact_relative_path(url)


def fetch(job):
    method, url, expected, mime, missing = job
    result = {"method": method, "url": url, "checks": {}}
    request = urllib.request.Request(url, method=method,
                                    headers={"Origin": "https://example.invalid"})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            data = response.read(8_000_001) if method == "GET" else b""
            result.update(status=response.status, final_url=response.url,
                          headers={h: response.headers.get(h) for h in HEADERS
                                   if response.headers.get(h) is not None})
    except urllib.error.HTTPError as error:
        data = error.read(4096) if method == "GET" else b""
        result.update(status=error.code, final_url=error.url,
                      headers={h: error.headers.get(h) for h in HEADERS
                               if error.headers.get(h) is not None},
                      error_excerpt=data.decode("utf-8", errors="replace")[:300])
    except (OSError, TimeoutError) as error:
        result.update(status=None, error=str(error))
        result["checks"]["http_response"] = False
        return result
    checks = result["checks"]
    if missing:
        checks["missing_resource_returns_404"] = result["status"] == 404
        return result
    checks["http_200"] = result["status"] == 200
    content_type = result["headers"].get("content-type", "").split(";", 1)[0].lower()
    checks["correct_mime"] = content_type in mime
    if method == "GET":
        result.update(bytes=len(data), sha256=sha(data), expected_sha256=sha(expected))
        checks["exact_approved_bytes"] = data == expected
        checks["within_size_limit"] = len(data) <= 8_000_000
        if content_type in {"text/plain", "text/markdown", "application/json"}:
            try:
                text = data.decode("utf-8", errors="strict")
                checks["valid_utf8"] = True
                checks["not_html_shell"] = not text.lstrip().lower().startswith(("<!doctype html", "<html"))
                if content_type == "application/json":
                    json.loads(text)
                    checks["valid_json"] = True
            except (UnicodeError, json.JSONDecodeError):
                checks["valid_utf8_or_json"] = False
    result["recommended_http"] = {
        "public_cors": result["headers"].get("access-control-allow-origin") == "*",
        "cache_control_present": bool(result["headers"].get("cache-control")),
    }
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, required=True)
    parser.add_argument("--origin", default="https://0pzhq.github.io")
    parser.add_argument("--report", type=Path, required=True)
    args = parser.parse_args()
    root = args.root.resolve(strict=True)
    origin = args.origin.rstrip("/")
    parsed = urllib.parse.urlsplit(origin)
    if parsed.scheme != "https" or parsed.path or parsed.query or parsed.fragment:
        raise SystemExit("Use an HTTPS origin without path, query or fragment")
    resources = [(origin + "/" + name, (root / name).read_bytes(), {"text/plain", "text/markdown"})
                 for name in ("llms.txt", "llms-full.txt")]
    index_bytes = (root / INDEX).read_bytes()
    index = json.loads(index_bytes.decode("utf-8"))
    resources.append((origin + "/" + INDEX, index_bytes, {"application/json"}))
    for skill in index["skills"]:
        url = urllib.parse.urljoin(origin + "/" + INDEX, skill["url"])
        parts = Path(artifact_path(url))
        data = (root / parts).read_bytes()
        if "sha256:" + sha(data) != skill["digest"]:
            raise SystemExit("Local artifact digest mismatch: " + skill["name"])
        resources.append((url, data, {"application/zip"} if url.endswith(".zip") else {"application/gzip"}))
    jobs = [(method, url, data, mime, False) for url, data, mime in resources
            for method in ("GET", "HEAD")]
    missing = origin + "/.well-known/agent-skills/oz-leap5-nonexistent-resource.json"
    jobs += [(method, missing, b"", set(), True) for method in ("GET", "HEAD")]
    with ThreadPoolExecutor(max_workers=6) as pool:
        observations = list(pool.map(fetch, jobs))
    passed = all(all(item["checks"].values()) for item in observations)
    report = {"checked_at_utc": datetime.now(timezone.utc).isoformat(), "origin": origin,
              "status": "PASS" if passed else "FAIL", "observations": observations,
              "scope": "Anonymous direct HTTP, no JavaScript or browser authentication. Existing service-worker state is a separate qualification.",
              "publication_claim": "Only URLs and bytes observed here are qualified; no other origin or CDN cache is implied."}
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"status": report["status"], "requests": len(observations),
                      "report": str(args.report), "failed": [x for x in observations if not all(x["checks"].values())]}, indent=2))
    raise SystemExit(0 if passed else 1)


if __name__ == "__main__":
    main()
