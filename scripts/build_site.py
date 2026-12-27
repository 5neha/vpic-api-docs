import re
import shutil
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "_site"
MD = markdown.Markdown(extensions=["tables", "fenced_code", "toc", "sane_lists"])

THEME_INIT = '<script>(function(){try{var t=localStorage.getItem("vpic-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();</script>'

SECTIONS = [
    {"id": "quickstart", "title": "Quickstart", "desc": "First successful call in under a minute.", "md": "quickstart", "extra": ""},
    {"id": "auth-formats", "title": "Authentication & Formats", "desc": "No key, open CORS, and the JSON/CSV/XML quirks.", "md": "auth-formats", "extra": ""},
    {"id": "endpoint-explorer", "title": "Endpoint Explorer", "desc": "26 live endpoints: pick, edit, run, view Table/JSON.", "md": None, "extra": '<p class="muted">Pick an endpoint, edit parameters, Run Live, toggle Table/JSON. Full reference: <a href="../docs/reference.html">reference page</a>.</p><div id="explorer-list"></div>'},
    {"id": "batch-decode", "title": "Batch Decode", "desc": "Decode up to 50 VINs per request in JSON, CSV, or XML.", "md": None, "extra": '<p class="muted">One VIN per line. Optional year per VIN: <code>5UXWX7C5*BA,2011</code>. Larger lists chunk automatically.</p><textarea id="batch-input">5UXWX7C5*BA,2011\n1HGCM82633A004352\nJN1TBNT30Z0000001</textarea><div class="controls"><label>format<select id="batch-format"><option value="json">json</option><option value="csv">csv</option><option value="xml">xml</option></select></label><button id="batch-run" type="button">Run Batch</button><span class="muted" id="batch-info"></span></div><div id="batch-status" aria-live="polite"></div><div class="out" id="batch-output"></div>'},
    {"id": "data-dictionary", "title": "Data Dictionary", "desc": "145 variables reconciled with 154 flat-decode fields.", "md": "data-dictionary", "extra": '<div class="controls"><button id="dict-load" type="button">Load Variables (Live)</button><span class="badge" id="dict-count"></span><input id="dict-filter" type="search" placeholder="Filter by name or group" aria-label="Filter variables"><a href="../data/variables.csv">CSV</a><a href="../data/variables.json">JSON</a><a href="../docs/data-dictionary-full.html">Full dictionary</a></div><div class="out" id="dict-output"></div>'},
    {"id": "error-codes", "title": "Error Codes", "desc": "All 15 official codes, pulled live from variable 143.", "md": "error-codes", "extra": '<div class="controls"><button id="codes-load" type="button">Load Error Codes (Live)</button><span class="badge" id="codes-count"></span></div><div class="out" id="codes-output"></div>'},
    {"id": "http-errors-quirks", "title": "HTTP Errors & Verified Quirks", "desc": "The behaviors that break naive clients, with defenses.", "md": "errors", "extra": ""},
    {"id": "rate-limits", "title": "Rate Limits", "desc": "Measured thresholds, methodology, and caching etiquette.", "md": "rate-limits", "extra": '<div class="out" id="probe-output"></div>'},
    {"id": "vin-check-digit", "title": "VIN Check Digit", "desc": "Validate position 9 locally before calling the API.", "md": "vin-check-digit", "extra": '<div class="controls"><input id="cd-vin" value="1HGCM82633A004352" size="24" aria-label="VIN to validate"><button id="cd-run" type="button">Validate Check Digit</button></div><div class="out" id="cd-output" aria-live="polite"></div>'},
    {"id": "smoke-tests", "title": "One-click Smoke Tests", "desc": "Twelve live checks against the API, run in your browser.", "md": "testing", "extra": '<div class="controls"><button id="smoke-run" type="button">Run All Smoke Tests</button><span id="smoke-summary" aria-live="polite"></span></div><div class="out" id="smoke-output"></div>'},
    {"id": "verification-status", "title": "Verification Status", "desc": "The published weekly CI audit, with timestamps.", "md": None, "extra": '<p class="muted">Reports: <a href="../reports/endpoint-verification.md">verification</a> · <a href="../reports/rate-limit-probe.md">rate probe</a>.</p><div class="out" id="verify-output"></div>'},
    {"id": "case-study", "title": "Case Study", "desc": "How the missing manual was built from observation.", "md": "case-study", "extra": ""},
    {"id": "swagger-ui", "title": "Swagger UI", "desc": "The OpenAPI 3.1 spec, rendered and try-it-out live.", "md": None, "extra": '<p class="muted">Rendered from <a href="../openapi/vpic.yaml">openapi/vpic.yaml</a> (Swagger UI 5.36.0).</p><div class="swagger-panel"><div id="swagger-ui"></div></div>', "swagger": True},
    {"id": "faq", "title": "FAQ", "desc": "Keys, cost, limits, empty fields, CORS, and more.", "md": "faq", "extra": "", "faq": True},
    {"id": "glossary", "title": "Glossary", "desc": "VIN, WMI, VDS, VIS, glider, and the coined terms.", "md": "glossary", "extra": ""},
    {"id": "guide", "title": "NHTSA vPIC API Guide", "desc": "The twelve-chapter tutorial, published separately.", "md": "guide", "extra": '<p><a class="btn" href="https://<username>.github.io/vpic-api-guide/">Open the full guide →</a></p>'},
]

SECTION = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__ — vPIC API Docs</title>
__THEME__
<link rel="stylesheet" href="../assets/style.css">
__HEAD_EXTRA__
<script defer src="../assets/theme.js"></script>
<script>window.VPIC_BASE="../";</script>
<script defer src="../assets/app.js"></script>
</head>
<body>
<header class="topbar">
<a class="brand" href="../index.html">vPIC API Docs</a>
<span class="tag">Unofficial · Verified 2026-12-18</span>
<button class="theme-toggle" type="button" aria-label="Toggle color theme"></button>
</header>
<main class="content wide">
<p><a href="../index.html">&larr; All sections</a></p>
<h1>__H1__</h1>
__PROSE__
__EXTRA__
<div class="pager">__PAGER__</div>
</main>
<footer class="foot">Community project. Not affiliated with NHTSA. Docs &amp; code: MIT · Data: US Government public domain.</footer>
</body>
</html>
"""

STANDALONE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
__THEME__
<link rel="stylesheet" href="../assets/style.css">
<script defer src="../assets/theme.js"></script>
</head>
<body>
<header class="topbar">
<a class="brand" href="../index.html">vPIC API Docs</a>
<span class="tag">__CRUMB__</span>
<button class="theme-toggle" type="button" aria-label="Toggle color theme"></button>
</header>
<main class="content wide">
__HERO__
__FILTER__
<article class="prose">__BODY__</article>
<p><a href="../index.html">&larr; Back to the hub</a></p>
</main>
<footer class="foot">Community project. Not affiliated with NHTSA. Data: US Government public domain.</footer>
</body>
</html>
"""


def render(text):
    MD.reset()
    return MD.convert(text)


def strip_h1(text):
    return re.sub(r"^#\s+.+\n+", "", text, count=1)


def pager_html(i):
    parts = []
    if i > 0:
        p = SECTIONS[i - 1]
        parts.append('<a href="' + p["id"] + '.html">&larr; ' + str(i) + ". " + p["title"] + "</a>")
    else:
        parts.append("<span></span>")
    if i < len(SECTIONS) - 1:
        n = SECTIONS[i + 1]
        parts.append('<a href="' + n["id"] + '.html">' + str(i + 2) + ". " + n["title"] + " &rarr;</a>")
    return "".join(parts)


def build_sections(docs):
    (SITE / "sections").mkdir(exist_ok=True)
    for i, s in enumerate(SECTIONS):
        prose = '<div class="prose' + ('" id="faq-accordion' if s.get("faq") else '') + '">' + docs.get(s["md"], "") + "</div>" if s["md"] else ""
        if s.get("faq"):
            prose = '<div class="controls"><button id="faq-expand" type="button" class="ghost">Expand all</button><button id="faq-collapse" type="button" class="ghost">Collapse all</button></div>' + prose
        head_extra = ""
        if s.get("swagger"):
            head_extra = ('<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5.36.0/swagger-ui.css">'
                          '<link rel="stylesheet" href="../assets/swagger.css">'
                          '<script defer src="https://unpkg.com/swagger-ui-dist@5.36.0/swagger-ui-bundle.js"></script>')
        html = (SECTION.replace("__TITLE__", s["title"]).replace("__THEME__", THEME_INIT)
                .replace("__HEAD_EXTRA__", head_extra)
                .replace("__H1__", str(i + 1) + ". " + s["title"]).replace("__PROSE__", prose)
                .replace("__EXTRA__", s["extra"]).replace("__PAGER__", pager_html(i)))
        (SITE / "sections" / (s["id"] + ".html")).write_text(html, encoding="utf-8")


def cards_html():
    out = []
    for i, s in enumerate(SECTIONS, 1):
        out.append('<a class="card link" href="sections/' + s["id"] + '.html"><span class="card-num">' +
                   str(i).zfill(2) + '</span><h2>' + s["title"] + '</h2><p>' + s["desc"] +
                   '</p><span class="go">Open &rarr;</span></a>')
    return "\n".join(out)


def standalone(name, title, body, crumb):
    hero = ""
    if name == "reference":
        hero = ('<h1>' + title + '</h1><p class="lede">Every endpoint with a live test URL and its verified result. '
                'Base: <code>https://vpic.nhtsa.dot.gov/api/vehicles</code>. Append <code>?format=json</code> to everything.</p>'
                '<div class="banner">Default format is XML — always send <code>format=json</code>. Errors arrive with HTTP 200; read <code>ErrorCode</code>.</div>')
        body = re.sub(r"<h1>.*?</h1>\s*", "", body, count=1, flags=re.S)
    filt = '<div class="row"><input id="table-filter" type="search" placeholder="Filter rows…" aria-label="Filter table rows"></div>' if "<table" in body else ""
    return (STANDALONE.replace("__TITLE__", title).replace("__THEME__", THEME_INIT)
            .replace("__CRUMB__", crumb).replace("__HERO__", hero).replace("__FILTER__", filt).replace("__BODY__", body))


def main():
    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir()
    docs = {}
    for folder in ["docs", "reports"]:
        src = ROOT / folder
        if not src.exists():
            continue
        (SITE / folder).mkdir(exist_ok=True)
        for path in sorted(src.glob("*.md")):
            text = path.read_text(encoding="utf-8")
            html = render(text)
            m = re.search(r"^#\s+(.+)$", text, re.MULTILINE)
            title = m.group(1) if m else path.stem
            if folder == "docs":
                docs[path.stem] = render(strip_h1(text))
            (SITE / folder / (path.stem + ".html")).write_text(standalone(path.stem, title, html, folder + " / " + path.stem), encoding="utf-8")
    build_sections(docs)
    template = (ROOT / "index.html").read_text(encoding="utf-8")
    out = re.sub(r'<div class="cards" data-cards="sections"></div>', '<div class="cards">' + cards_html() + "</div>", template)
    out = re.sub(r'<div class="prose" data-md="([a-z-]+)"></div>', lambda m: '<div class="prose">' + docs.get(m.group(1), "") + "</div>", out)
    (SITE / "index.html").write_text(out, encoding="utf-8")
    for folder in ["assets", "openapi", "data", "playground", "reports", "docs"]:
        src = ROOT / folder
        if src.exists():
            shutil.copytree(src, SITE / folder, dirs_exist_ok=True)
    (SITE / ".nojekyll").write_text("", encoding="utf-8")
    print("built _site:", len(SECTIONS), "section pages + hub + standalone")


if __name__ == "__main__":
    main()