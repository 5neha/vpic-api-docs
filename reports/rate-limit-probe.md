# Rate Limit Probe Report

Generated: 2026-12-27T17:50:18+00:00

Single pass. Stages 1,2,4,8,12 req/s, 10 requests each, 20 s cooldown between stages. Stops at first 403/429/503 or transport error. Hard ceiling 12 req/s. Observed, not contractual.

Max clean rate: 12 req/s. First blocked: None.
Outcome: completed all stages

| req/s | Requests | Clean | Status counts | Median ms |
|---|---|---|---|---|
| 1 | 10 | yes | {'200': 10} | 308 |
| 2 | 10 | yes | {'200': 10} | 374 |
| 4 | 10 | yes | {'200': 10} | 307 |
| 8 | 10 | yes | {'200': 10} | 320 |
| 12 | 10 | yes | {'200': 10} | 320 |
