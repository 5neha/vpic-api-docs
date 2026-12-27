# Data Dictionary

A flat decode returns **154 fields**; the official variable catalog lists
**145 variables**. The gap is real: meta-fields (Suggested VIN, Error Code,
Possible Values, Additional Error Text, Error Text) live at variable IDs the
catalog numbering only partially explains, and flat key names drop spaces
(`Model Year` → `ModelYear`). The generated dictionary reconciles all three
views: catalog, pair-form `VariableId`, and flat key.

Field semantics:

| Value | Meaning |
|---|---|
| `""` (empty string) | No data on file for this vehicle. **Not** “feature absent.” |
| `"Not Applicable"` | Explicitly not applicable per manufacturer submission. |
| `null` | Field not returned in this response form. |
| Non-empty string | Decoded value. All flat values are strings, even numeric ones. |

Data types in the catalog: `string`, `int`, `decimal`, `lookup`.
**81 variables are lookups** — their legal values come from
`GetVehicleVariableValuesList/{id}` and are archived in `data/values/{id}.json`.

Descriptions in the catalog contain HTML (`<p>…</p>`). This site strips or
sanitizes them before display; client code should do the same.

Downloads: [variables.csv](../data/variables.csv) ·
[variables.json](../data/variables.json) ·
[full generated dictionary](data-dictionary-full.html)

Regenerate after NHTSA changes: `python scripts/build_dictionary.py`