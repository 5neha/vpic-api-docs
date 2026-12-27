# Endpoint Reference

All URLs verified 2026-12-18 against vPIC 4.10. Base:
`https://vpic.nhtsa.dot.gov/api/vehicles`. Append `?format=json` to everything.

| # | Endpoint | Example | Verified result |
|---|---|---|---|
| 1 | Decode VIN (pairs) | [DecodeVin/1HGCM82633A004352](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVin/1HGCM82633A004352?format=json) | Count 141 |
| 2 | Decode VIN (flat) | [DecodeVinValues/1HGCM82633A004352](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/1HGCM82633A004352?format=json) | 154 fields, ErrorCode 0 |
| 3 | Decode Extended (pairs) | [DecodeVinExtended/1HGCM82633A004352](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinExtended/1HGCM82633A004352?format=json) | Count 145 |
| 4 | Decode Extended (flat) | [DecodeVinValuesExtended/1HGCM82633A004352](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended/1HGCM82633A004352?format=json) | 154 fields |
| 5 | Batch decode (POST) | [DecodeVINValuesBatch/](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVINValuesBatch/) | ≤50 VINs; form field `data` |
| 6 | Decode WMI | [DecodeWMI/1FD](https://vpic.nhtsa.dot.gov/api/vehicles/DecodeWMI/1FD?format=json) | Ford |
| 7 | WMIs for manufacturer | [GetWMIsForManufacturer/hon](https://vpic.nhtsa.dot.gov/api/vehicles/GetWMIsForManufacturer/hon?format=json) | Count 106 |
| 8 | All makes | [GetAllMakes](https://vpic.nhtsa.dot.gov/api/vehicles/GetAllMakes?format=json) | Count 12,488 |
| 9 | All manufacturers | [GetAllManufacturers?page=2](https://vpic.nhtsa.dot.gov/api/vehicles/GetAllManufacturers?format=json&page=2) | 100 per page |
| 10 | Manufacturer details | [GetManufacturerDetails/988](https://vpic.nhtsa.dot.gov/api/vehicles/GetManufacturerDetails/988?format=json) | Count 1 (official example 989 → 0) |
| 11 | Make for manufacturer | [GetMakeForManufacturer/honda](https://vpic.nhtsa.dot.gov/api/vehicles/GetMakeForManufacturer/honda?format=json) | Count 16 |
| 12 | Makes for mfr + year | [GetMakesForManufacturerAndYear/mer?year=2013](https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForManufacturerAndYear/mer?year=2013&format=json) | Count 217 |
| 13 | Makes for vehicle type | [GetMakesForVehicleType/car](https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json) | Count 195 |
| 14 | Vehicle types for make | [GetVehicleTypesForMake/mercedes](https://vpic.nhtsa.dot.gov/api/vehicles/GetVehicleTypesForMake/mercedes?format=json) | Count 5 |
| 15 | Vehicle types for make ID | [GetVehicleTypesForMakeId/450](https://vpic.nhtsa.dot.gov/api/vehicles/GetVehicleTypesForMakeId/450?format=json) | Count 4 |
| 16 | Models for make | [GetModelsForMake/honda](https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/honda?format=json) | Count 362 |
| 17 | Models for make ID | [GetModelsForMakeId/474](https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeId/474?format=json) | Count 361 |
| 18 | Models: make + year | [GetModelsForMakeYear/make/honda/modelyear/2015](https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/honda/modelyear/2015?format=json) | returns models |
| 19 | Models: make + type | [GetModelsForMakeYear/make/honda/vehicletype/truck](https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/honda/vehicletype/truck?format=json) | Count 2 |
| 20 | Models: make + year + type | [GetModelsForMakeYear/make/honda/modelyear/2015/vehicletype/truck](https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/honda/modelyear/2015/vehicletype/truck?format=json) | Ridgeline |
| 21 | Models: makeId + year | [GetModelsForMakeIdYear/makeId/474/modelyear/2015](https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeIdYear/makeId/474/modelyear/2015?format=json) | Count 62 |
| 22 | Models: makeId + year + type | [GetModelsForMakeIdYear/makeId/474/modelyear/2015/vehicletype/truck](https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeIdYear/makeId/474/modelyear/2015/vehicletype/truck?format=json) | Ridgeline |
| 23 | Variable list | [GetVehicleVariableList](https://vpic.nhtsa.dot.gov/api/vehicles/GetVehicleVariableList?format=json) | Count 145 |
| 24 | Variable values | [GetVehicleVariableValuesList/battery type](https://vpic.nhtsa.dot.gov/api/vehicles/GetVehicleVariableValuesList/battery%20type?format=json) | Count 9; also by ID; 143 = error codes |
| 25 | Canadian specs | [GetCanadianVehicleSpecifications/?year=2015&make=audi&model=a4](https://vpic.nhtsa.dot.gov/api/vehicles/GetCanadianVehicleSpecifications/?year=2015&make=audi&model=a4&format=json) | Count 3; model optional |
| 26 | Parts | [GetParts?type=565&fromDate=1/1/2015&toDate=5/5/2015](https://vpic.nhtsa.dot.gov/api/vehicles/GetParts?type=565&fromDate=1/1/2015&toDate=5/5/2015&format=json&page=1) | Count 174; types 565, 566 |
| — | Equipment plant codes | [GetEquipmentPlantCodes/2015](https://vpic.nhtsa.dot.gov/api/vehicles/GetEquipmentPlantCodes/2015?format=json) | **404 — broken upstream** |

Notes:

- Name-based lookups are substring/fuzzy; ID-based lookups are exact.
  `GetModelsForMake/honda` (362) vs `GetModelsForMakeId/474` (361) differ by one.
- `modelyear` (query) assists partial-VIN decoding; the path `modelyear`
  segments filter model catalogs. They are different parameters.
- Batch body: `data=VIN1;VIN2,YYYY;VIN3&format=json`, form-encoded POST.