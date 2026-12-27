# Rate Limits

NHTSA's official position is one sentence: traffic is “controlled by an
automated traffic rate control mechanism.” No numbers. No `X-RateLimit-*`
headers (verified by full header inspection). No documented quota.

So the limits here are **measured, not contractual** — and labeled with the
date and method of measurement.

## Methodology

`scripts/probe_rate_limit.py` performs a single polite pass:

- Stages: 1 → 2 → 4 → 8 → 12 requests/second, 10 requests per stage
- 20-second cooldown between stages; hard ceiling 12 req/s
- Stops at the first 403/429/503 or transport error; honors `Retry-After`
- Lightweight endpoint (`GetModelsForMakeId/474`), ≤50 requests total

## Preliminary observation (2026-12-18)

A 10-request burst at ~5 req/s returned all HTTP 200 at ~300 ms median.
No throttling headers appeared. The full staged probe results render below
once `reports/rate-limit-probe.json` exists.

## Etiquette that keeps everyone unblocked

- Batch instead of looping: 50 VINs per POST beats 50 GETs.
- Cache aggressively: makes/models/variables change rarely; weekly refresh is plenty.
- Keep interactive traffic under ~5 req/s per client; stay well below any observed ceiling.
- Identify the client with a descriptive `User-Agent`.
- Re-probe after NHTSA release notes, not on a timer — thresholds can move.

The measured stage table appears below this prose on the live site.