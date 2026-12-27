# Error Codes

`ErrorCode` is a **string**, comma-joined when several apply (`"1,400"`),
and arrives with **HTTP 200**. Parse with `split(",")`. The authoritative
list is variable **143**, loadable live below and at
[GetVehicleVariableValuesList/143](https://vpic.nhtsa.dot.gov/api/vehicles/GetVehicleVariableValuesList/143?format=json).

Official wording, pulled live 2026-12-18 (15 codes):

| Code | Official text |
|---|---|
| 0 | VIN decoded clean. Check Digit (9th position) is correct |
| 1 | Check Digit (9th position) does not calculate properly |
| 2 | VIN corrected, error in one position |
| 3 | VIN corrected, error in one position (assuming Check Digit is correct) |
| 4 | VIN corrected, error in one position only (indicated by ! in Suggested VIN), multiple matches found |
| 5 | VIN has errors in few positions |
| 6 | Incomplete VIN |
| 7 | Manufacturer is not registered with NHTSA for sale or importation in the U.S. for use on U.S roads; Please contact the manufacturer directly for more information |
| 8 | No detailed data available currently |
| 9 | Glider Warning - A "Glider" is not a "motor vehicle", as defined in 49 U.S.C. 30102(a)(6), and cannot be assigned a VIN that meets 49 CFR Part 565 requirements |
| 10 | Off-Road Vehicle Warning – This is not a Vehicle Identification Number (VIN) for a motor vehicle. This indicates that the manufacturer did not certify this product as complying with the Federal Motor Vehicle Safety Standards that are applicable to motor vehicles as defined in 49 U.S.C. 30102. |
| 11 | Incorrect Model Year - Position 10 does not match valid model year codes (I, O, Q, U, Z, 0). Decoded data may not be accurate. |
| 12 | Model Year Warning - Model Year entered for decoding with VIN does not match the model year based on the 10th position in VIN. |
| 14 | Unable to provide information for some of the characters in the VIN, based on the manufacturer submission. |
| 400 | Invalid Characters Present |

Practical reading:

- `0` — trust the decode.
- `1` alone — usually a non-US VIN; the decode is still usable.
- `6` — partial VIN; supply `modelyear` and read `SuggestedVIN`.
- `4` — inspect `SuggestedVIN`; the `!` marks the corrected position.
- `400` — the VIN contains I, O, or Q; fix the input before anything else.
- `7`, `9`, `10` — regulatory context, not parsing failures.

Companion fields: `ErrorText` (human-readable), `AdditionalErrorText`,
`PossibleValues`, `SuggestedVIN`.