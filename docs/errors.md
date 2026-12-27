# HTTP Errors & Verified Quirks

Everything below was observed live on 2026-12-18 (vPIC 4.10). These are the
behaviors that break naive clients.

| # | Verified behavior | Client-side defense |
|---|---|---|
| 1 | Default format is XML when `format` is omitted | Always send `format=json` |
| 2 | Errors return HTTP 200; `ErrorCode` is a comma-joined string | Check `ErrorCode`, split on commas |
| 3 | Batch >50 VINs → HTTP 200, `Count: 0`, `Message: "Execution Error"` | Cap at 50; chunk larger lists |
| 4 | CSV served as `application/octet-stream` with bare `\r` line endings | Use a real CSV parser; normalize line endings |
| 5 | `GetEquipmentPlantCodes` returns 404 in every documented form | Treat as unavailable; monitor the weekly CI canary |
| 6 | Official example `GetManufacturerDetails/989` returns `Count: 0` | Use 988 or a name |
| 7 | Casing drift: `ID`/`Id`, `Make_ID`/`MakeId`/`MakeID` | Normalize keys; prefer the dictionary |
| 8 | `Message` wording varies (“Results…” vs “Response returned successfully”) | Never pattern-match `Message` for success |
| 9 | Variable descriptions contain raw HTML | Strip tags or sanitize before rendering |
| 10 | Canadian endpoint returns `text/json`, others `application/json` | Accept both content types |
| 11 | Name lookups are fuzzy; ID lookups exact (362 vs 361 Honda models) | Prefer ID-based endpoints for precision |
| 12 | `http://` 301-redirects; mixed content blocks it from HTTPS pages | HTTPS everywhere |
| 13 | Empty string ≠ feature absent | Render “no data,” never “not equipped” |

HTTP-level failures actually observed or expected:

| Status | When | Handling |
|---|---|---|
| 200 | Everything, including application-level errors | Inspect `Count` + `ErrorCode` |
| 404 | Removed routes (equipment plant codes), malformed paths | Treat as endpoint unavailable |
| 403/429/503 | Traffic control or upstream trouble (not triggered at ≤12 req/s in probing) | Back off; honor `Retry-After` if present |

Retry policy that works: exponential backoff starting at 2 s, max 3 attempts,
only for transport errors and 5xx — never for a 200 with a bad `ErrorCode`
(the answer will not change on retry).