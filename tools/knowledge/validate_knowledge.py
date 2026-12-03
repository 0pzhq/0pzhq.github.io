#!/usr/bin/env python3
"""Validate OZ's paired Markdown knowledge entrance without runtime dependencies.

Run from a repository checkout with --root PATH. --http performs public GETs;
--catalog optionally checks every literal canonical ID against verified JSON.
The tool never installs, starts an Agent, publishes participation or modifies files.
"""
import argparse
import concurrent.futures
import datetime
import hashlib
import json
from pathlib import Path
import re
import urllib.error
import urllib.parse
import urllib.request

FILES = ("llms.txt", "llms-full.txt")
LINK = re.compile(r"\[([^\]\n]+)\]\((https?://[^\s)]+|#[^\s)]+)\)")
SECRET_PATTERNS = {
    "private_key": r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----",
    "github_credential": r"\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b",
    "credential_assignment": r"(?i)(?:api[_-]?token|api[_-]?key|password)\s*[=:]\s*[\"'][A-Za-z0-9_+/=-]{24,}[\"']",
    "signed_download": r"(?i)https?://[^\s)]+[?&](?:sig|X-Amz-Signature)=",
}


def sha(data):
    return hashlib.sha256(data).hexdigest()


def http_check(url):
    result = {"url": url}
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "OZ-Knowledge-Validation/1.0"})
        try:
            response = urllib.request.urlopen(request, timeout=20)
        except urllib.error.HTTPError as exc:
            response = exc
        with response:
            body = response.read(12_000_001)
            result.update(status=response.status, final_url=response.url,
                          content_type=response.headers.get("Content-Type", ""),
                          cache_control=response.headers.get("Cache-Control", ""),
                          bytes=len(body), sha256=sha(body))
        result["truncated"] = len(body) > 12_000_000
        try:
            text = body.decode("utf-8", errors="strict")
            result["utf8"] = True
        except UnicodeDecodeError:
            text = ""
            result["utf8"] = False
        path = urllib.parse.urlsplit(url).path
        expected_text = path.endswith((".txt", ".md", ".json"))
        html = bool(re.search(r"(?is)^\s*(?:<!doctype\s+html|<html\b)", text))
        result["unexpected_html"] = bool(expected_text and (html or "text/html" in result["content_type"].lower()))
        result["success"] = bool(200 <= result["status"] < 300 and not result["truncated"]
                                 and result["utf8"] and not result["unexpected_html"])
        if result["status"] == 403 and "error code: 1010" in text:
            result["limitation"] = "Cloudflare error 1010 from this execution environment"
    except Exception as exc:
        result.update(success=False, error=f"{type(exc).__name__}: {exc}")
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path.cwd())
    parser.add_argument("--http", action="store_true")
    parser.add_argument("--skip-http-domain", action="append", default=[])
    parser.add_argument("--catalog", type=Path)
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    root = args.root.resolve()
    report = {"checked_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
              "files": {}, "checks": [], "links": []}

    def check(name, ok, detail=None):
        report["checks"].append({"check": name, "pass": bool(ok), "detail": detail})

    ids = set()
    links = {}
    for filename in FILES:
        path = root / filename
        raw = path.read_bytes()
        text = raw.decode("utf-8", errors="strict")
        lines = text.splitlines()
        h1 = [line for line in lines if line.startswith("# ")]
        check(filename + ": one H1", len(h1) == 1)
        check(filename + ": Markdown, not HTML", text.startswith("# ") and "<!doctype html" not in text.lower())
        check(filename + ": UTF-8 text without NUL/BOM", "\x00" not in text and not raw.startswith(b"\xef\xbb\xbf"))
        check(filename + ": final newline", raw.endswith(b"\n"))
        check(filename + ": primary Base URL", "\nBase URL: https://0pz.me/\n" in text)
        check(filename + ": no full catalog/schema embedded", '"items": [' not in text and '"openapi": "3.' not in text)
        for pattern_name, pattern in SECRET_PATTERNS.items():
            check(filename + ": disclosure scan " + pattern_name, not re.search(pattern, text))
        canonical = sorted(set(re.findall(r"\boz:[A-Za-z0-9:_-]+", text)))
        ids.update(canonical)
        for label, url in LINK.findall(text):
            if url.startswith("#"):
                headings = [re.sub(r"[^\w\s-]", "", line.lstrip("# ").lower()).replace(" ", "-")
                            for line in lines if line.startswith("#")]
                check(filename + ": internal anchor " + url, url[1:] in headings)
                continue
            parsed = urllib.parse.urlsplit(url)
            check(filename + ": safe descriptive link " + label,
                  bool(label.strip()) and parsed.scheme == "https" and not parsed.username and not parsed.password)
            tracking = [key for key, _ in urllib.parse.parse_qsl(parsed.query)
                        if key.lower().startswith("utm_") or key.lower() in {"gclid", "fbclid"}]
            check(filename + ": no tracking " + label, not tracking)
            links.setdefault(url, {"url": url, "references": []})["references"].append({"file": filename, "label": label})
        if filename == "llms.txt":
            check("orientation: introductory blockquote", any(line.startswith("> ") for line in lines[:6]))
            sections = re.split(r"(?m)^## ", text)[1:]
            check("orientation: required resource sections",
                  [part.splitlines()[0] for part in sections] == ["UNDERSTAND OZ", "REASON WITH OZ", "PARTICIPATE IN OZ", "Optional"])
            for section in sections:
                check("orientation: resource file list " + section.splitlines()[0],
                      bool(re.search(r"(?m)^- \[[^\]]+\]\(https://", section)))
        else:
            check("full: 21 numbered coverage sections", len(re.findall(r"(?m)^## \d+\. ", text)) == 21)
        published = root / "docs" / filename
        check(filename + ": root/docs byte identity", published.exists() and published.read_bytes() == raw)
        report["files"][filename] = {"bytes": len(raw), "characters": len(text), "words": len(text.split()),
            "estimated_tokens": round(len(text) / 4), "token_estimate_method": "Unicode characters / 4, rounded; not a model tokenizer",
            "sha256": sha(raw), "literal_canonical_ids": canonical}
    if args.catalog:
        catalog = json.loads(args.catalog.read_text(encoding="utf-8"))
        available = {item["id"] for item in catalog["items"]}
        missing = sorted(ids - available)
        check("literal canonical IDs exist in supplied catalog", not missing, missing)
    report["links"] = list(links.values())
    if args.http:
        pending = [url for url in links if urllib.parse.urlsplit(url).hostname not in args.skip_http_domain]
        with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
            results = list(pool.map(http_check, pending))
        result_by_url = {result["url"]: result for result in results}
        for link in report["links"]:
            link["http"] = result_by_url.get(link["url"], {"skipped": True, "reason": "Explicitly recorded environment/source limitation"})
        report["http_summary"] = {"checked": len(results), "passed": sum(r["success"] for r in results),
                                  "failed": [r for r in results if not r["success"]],
                                  "skipped": len(links) - len(results)}
    report["static_pass"] = all(result["pass"] for result in report["checks"])
    output = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(output, encoding="utf-8")
    print(json.dumps({"static_pass": report["static_pass"], "check_count": len(report["checks"]),
                      "link_count": len(links), "files": report["files"], "http_summary": report.get("http_summary"),
                      "failures": [x for x in report["checks"] if not x["pass"]]}, ensure_ascii=False, indent=2))
    raise SystemExit(0 if report["static_pass"] else 1)


if __name__ == "__main__":
    main()
