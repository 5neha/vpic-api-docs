# NHTSA vPIC API Documentation

Unofficial, verified documentation for the NHTSA vPIC Vehicle API: free VIN
decoding and vehicle specifications. No API key. No signup.

**Live site:** https://5neha.github.io/vpic-api-docs/
**Guide:** https://5neha.github.io/vpic-api-guide/
**Upstream audited:** vPIC 4.10 (code change 2026-10-17), verified 2026-12-18.

[![Deploy](https://github.com/<your-username>/vpic-api-docs/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/<your-username>/vpic-api-docs/actions/workflows/pages.yml)
[![Verify](https://github.com/<your-username>/vpic-api-docs/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/<your-username>/vpic-api-docs/actions/workflows/verify.yml)

## What this adds to the official one-pager

- OpenAPI 3.1 description (`openapi/vpic.yaml`) with real response schemas
- Data dictionary: 145 catalog variables reconciled with 154 flat-decode fields
- All 15 error codes, pulled live from variable 143
- Empirically probed rate limits with methodology and date
- 26-card live Endpoint Explorer, batch decoding, VIN check-digit validator,
  one-click smoke tests, and a weekly CI verification report

## Run locally (Windows / Git Bash)

    py -3 -m venv .venv
    pip install -r scripts/requirements.txt
    python scripts/build_dictionary.py
    python scripts/verify_endpoints.py
    python scripts/probe_rate_limit.py
    python scripts/build_site.py
    python -m http.server 8080 --directory _site

Open http://localhost:8080. Never open index.html via file:// — the page
fetches local files, which browsers block on file:// origins.

## Update model

| Layer | Cadence |
|---|---|
| Explorer, Batch, Dictionary, Error Codes, Smoke Tests | Live on every click |
| Verification reports + badge | Weekly, auto-published by CI |
| Dictionary snapshot, OpenAPI, prose | Monthly, or on NHTSA release notes |

## License

MIT for docs and code. NHTSA data is public domain.
