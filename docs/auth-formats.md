# Authentication & Formats

**Authentication: none.** No key, no token, no signup, no IP allowlist.
CORS is open (`Access-Control-Allow-Origin: *`, verified on GET and on the
batch POST preflight), so browser apps can call the API directly — no proxy.

**Transport:** HTTPS only in practice. `http://` 301-redirects to `https://`,
and browsers block `http://` fetches from HTTPS pages as mixed content before
the redirect ever happens.

**Formats:** `?format=json|csv|xml` on every endpoint, including the batch POST
(form field `format`). Verified quirks:

| Format | Content-Type observed | Quirk |
|---|---|---|
| json | `application/json` (Canadian endpoint: `text/json`) | Default is **xml** if omitted |
| csv | `application/octet-stream` | Lines end with bare `\r` — use a real CSV parser |
| xml | `application/xml` | Default when `format` is omitted |

**Envelope:** every JSON response carries `Count`, `Message`, and `Results`.
`Message` wording varies by endpoint (“Results returned successfully” vs
“Response returned successfully”) — do not pattern-match on it.

**Casing drifts between endpoints:** `ID` vs `Id`, `Make_ID` vs `MakeId` vs
`MakeID`. The data dictionary normalizes this; client code should too.