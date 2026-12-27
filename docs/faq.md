# FAQ

### Is an API key required?

No. No key, no signup, no headers. Verified on every endpoint.

### Is it free for commercial use?

The API is free and the data is US Government public domain. There is no
published commercial restriction; review NHTSA's terms for formal use cases.

### What are the rate limits?

Unpublished. Measured thresholds, methodology, and date are in the Rate Limits
section. Batch and cache to stay comfortably below them.

### Why did my decode return HTTP 200 with errors?

That is the design. Application errors live in `ErrorCode` (a comma-joined
string), not the status line. See the Error Codes section.

### Why are so many fields empty?

Empty means "no data on file," not "feature absent." Data completeness varies
by manufacturer submission; NHTSA's own response Message says so.

### Can I decode a partial VIN?

Yes — supply `modelyear`. Expect `ErrorCode 6` (incomplete VIN) alongside
usable results.

### How many VINs per batch?

50. More returns HTTP 200, Count 0, "Execution Error." The Batch section
chunks automatically.

### Does it work from browser JavaScript?

Yes. CORS is open (`Access-Control-Allow-Origin: *`), verified on GET and the
batch preflight. No proxy needed.

### Why does my CSV parser fail?

The CSV uses bare `\r` line endings and an octet-stream content type.
Normalize line endings or use a tolerant parser.

### Is there an offline database?

Yes — NHTSA publishes standalone vPIC databases, linked from the official API
page. Useful for bulk work without rate concerns.

### How current is this documentation?

Live sections are current on every click. The published audit is dated in the
header; CI re-verifies weekly. Upstream stamp: vPIC 4.10 (2026-10-17).

### Is this affiliated with NHTSA?

No. Unofficial, independent documentation. The data belongs to the public.