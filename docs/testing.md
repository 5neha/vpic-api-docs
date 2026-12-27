# Testing

Two layers of evidence, both reproducible:

**In-browser smoke tests (below).** Twelve checks against the live API:
clean decode, pair list, partial VIN, bad check digit, illegal character,
batch of 3, the batch-overflow signature, CSV, XML, variable catalog, error
codes, and the equipment-endpoint 404 canary. Run them any time; they call
NHTSA directly from the browser and change nothing on this site.

**Published CI verification.** `scripts/verify_endpoints.py` runs 35 checks
weekly (Monday 06:00 UTC) and on demand, writing
`reports/endpoint-verification.json` and `.md`. The header badge and the
Verification Status section render the latest published report. A visitor
running smoke tests does not update the badge — the badge is a dated,
published claim, not a live counter.

Re-run everything locally:

    python scripts/build_dictionary.py
    python scripts/verify_endpoints.py
    python scripts/probe_rate_limit.py
    python scripts/build_site.py

Screenshots are evidence, not documentation: dated captures live in
`reports/screenshots/YYYY-MM-DD/` (optional `scripts/make_screenshots.py`,
requires Playwright and the local server on port 8080). Reference pages
deliberately contain no screenshots — text stays current, images rot.

Regression policy: any FAIL in the weekly run is investigated against
NHTSA release notes before the docs are edited. The expected-404 check is
intentional: if the equipment endpoint ever returns 200, the run fails and
the docs get updated.