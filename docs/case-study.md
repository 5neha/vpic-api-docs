# A Manual for a Federal VIN API

Scope: This project documents the NHTSA vPIC Vehicle API. The upstream version is vPIC 4.10. The last upstream code change is 17 October 2026. The audit date is 18 December 2026.

Every vehicle sold in the United States carries a seventeen-character identifier, and the National Highway Traffic Safety Administration will decode it for free. No key, no signup, no invoice. The catch is the paperwork: the entire official documentation is a single page of example URLs. No OpenAPI. No response schemas. No data dictionary for the identifier pairs the API returns. Rate limiting is described in one sentence — "an automated traffic rate control mechanism" — and then left undefined, as if the phrase explains itself.

This project supplied the missing manual, built entirely from observation rather than assumption.

## The audit

The audit sent more than 60 requests to the live service. The requests used a slow, steady pace. Each response was recorded. The audit found these facts:

- The default response format is XML, not JSON.
- A batch holds a maximum of 50 VINs. The 51st VIN gives HTTP 200, a count of zero, and the message "Execution Error".
- Error codes are strings. Several codes can arrive together, such as "1,400".
- CSV output uses bare carriage-return line endings.
- Field names change case between endpoints. Examples are ID, Id, and Make_ID.
- The equipment plant codes endpoint returns HTTP 404. The official page still lists it.
- The official example for manufacturer 989 returns a count of zero.
- CORS is open. Browser clients can call the API directly.

## The build

Four artifacts carry the work:

1. An OpenAPI 3.1 file describes 26 endpoint forms. It includes the batch POST body and the error-code string pattern.
2. A data dictionary joins three views: the 145-variable catalog, the pair-form identifiers, and the 154 flat-decode fields. It also holds 81 lookup lists.
3. A verification script runs 35 checks. It records status, latency, count, and error code. It fails on any regression.
4. A rate-limit probe tests stages from 1 to 12 requests per second. It stops at the first refusal. The rate-limit report holds the measured value.

## Design choices

- The batch console splits large lists into groups of 50.
- The site strips HTML from variable descriptions before display.
- Empty fields show as "no data", not as "feature absent".
- Screenshots stay in dated evidence folders.
- The dictionary snapshot is committed. The site build needs no network call.

## Result

The site has 16 sections. Each section has its own page. Live tests run in the browser. A weekly CI job runs the 35 checks and publishes the report. The dictionary refreshes each month, or when NHTSA publishes release notes.

## Lesson

An API's real contract is what it does, not what its page says. The manual must come from careful questions and recorded answers. Measured evidence with a date is better than an assumption.