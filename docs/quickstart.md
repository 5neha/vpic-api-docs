# First call in 60 seconds

No key, no signup, no headers. One GET:

    curl "https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/1HGCM82633A004352?format=json"

[Try it in the browser](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/1HGCM82633A004352?format=json)

The response envelope is always the same shape:

    {
      "Count": 1,
      "Message": "Results returned successfully...",
      "Results": [ { "Make": "HONDA", "Model": "Accord", "ModelYear": "2003", "ErrorCode": "0", ... } ]
    }

Three rules that prevent the most common first-day failures:

1. **Always send `format=json`.** The server default is XML.
2. **Read `ErrorCode`, not just HTTP status.** Errors arrive with HTTP 200.
   `"0"` means clean; `"1,400"` means two problems at once.
3. **Empty string means “no data on file,” not “feature absent.”**

Partial VIN? Supply the year:
[DecodeVinValues/5UXWX7C5*BA?format=json&modelyear=2011](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/5UXWX7C5*BA?format=json&modelyear=2011)
returns a 2011 BMW X3 with `ErrorCode "6"` (incomplete VIN — expected, not fatal).

Next: run the same call from the [Endpoint Explorer](#endpoint-explorer).