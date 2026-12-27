# VIN Check Digit

Position 9 of a North American VIN is a check digit over the other 16
characters (49 CFR Part 565). Validating it locally catches typos before an
API call — and explains `ErrorCode 1`.

Algorithm:

1. Transliterate letters to digits (I, O, Q are illegal in VINs):

| A B C D E F G H | J K L M N | P | R | S T U V W X Y Z |
|---|---|---|---|---|
| 1 2 3 4 5 6 7 8 | 1 2 3 4 5 | 7 | 9 | 2 3 4 5 6 7 8 9 |

2. Multiply each of the 17 values by its position weight:
   `8 7 6 5 4 3 2 10 0 9 8 7 6 5 4 3 2`
3. Sum, mod 11. Remainder 10 → `X`; otherwise the remainder digit.
4. Compare with position 9.

Worked example: `1HGCM82633A004352` → position 9 is `3`, computed `3` → valid.
Changing it to `1HGCM82643A004352` produces
[ErrorCode 1](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/1HGCM82643A004352?format=json)
while the vehicle still decodes.

Important: the check digit is a US/Canada/Mexico requirement. Many European
and Asian-market VINs legally fail it — `ErrorCode 1` alone is information,
not rejection. The validator below implements the full algorithm client-side.