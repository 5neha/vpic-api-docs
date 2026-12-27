# Glossary

| Term | Meaning |
|---|---|
| VIN | Vehicle Identification Number: 17 characters, no I/O/Q, standardized by ISO 3779 and 49 CFR Part 565. |
| WMI | World Manufacturer Identifier: VIN positions 1–3. Decodable via DecodeWMI. |
| VDS | Vehicle Descriptor Section: positions 4–8. Manufacturer-defined model/engine/body coding. |
| Check digit | Position 9; weighted mod-11 validation, required in North America. |
| VIS | Vehicle Identifier Section: positions 10–17. Position 10 = model year code, 11 = plant, 12–17 = serial. |
| vPIC | Vehicle Product Information Catalog: NHTSA's database and API behind this site. |
| 565 submittal | Manufacturer data submission under 49 CFR Part 565 — the source of decode detail. |
| Glider | A chassis/cab assembly without a certified powertrain; not a “motor vehicle” under 49 U.S.C. 30102(a)(6). ErrorCode 9. |
| Lookup variable | A decoded variable whose legal values come from a fixed list (81 of 145). |
| Flat vs pair form | DecodeVinValues returns one object of 154 fields; DecodeVin returns Variable/VariableId/Value/ValueId pairs. |
| SuggestedVIN | NHTSA's corrected VIN proposal when errors are fixable; `!` marks the corrected position. |
| Execution Error | The batch endpoint's silent overflow signature: HTTP 200, Count 0. |