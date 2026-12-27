import json
import time
from datetime import datetime, timezone
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://vpic.nhtsa.dot.gov/api/vehicles"
S = requests.Session()
S.headers["User-Agent"] = "vpic-endpoint-verifier/1.0"
VIN = "1HGCM82633A004352"

CHECKS = [
    ("decode-vin-list", "GET", BASE + "/DecodeVin/" + VIN + "?format=json", None, {"min_count": 100}),
    ("decode-vin-flat", "GET", BASE + "/DecodeVinValues/" + VIN + "?format=json", None, {"count": 1, "code_has": "0"}),
    ("decode-vin-extended", "GET", BASE + "/DecodeVinExtended/" + VIN + "?format=json", None, {"min_count": 100}),
    ("decode-vin-values-extended", "GET", BASE + "/DecodeVinValuesExtended/" + VIN + "?format=json", None, {"count": 1}),
    ("decode-partial-vin", "GET", BASE + "/DecodeVinValues/5UXWX7C5*BA?format=json&modelyear=2011", None, {"code_has": "6"}),
    ("decode-wmi", "GET", BASE + "/DecodeWMI/1FD?format=json", None, {"min_count": 1}),
    ("wmis-for-manufacturer", "GET", BASE + "/GetWMIsForManufacturer/hon?format=json", None, {"min_count": 1}),
    ("all-makes", "GET", BASE + "/GetAllMakes?format=json", None, {"min_count": 1000}),
    ("all-manufacturers-page-2", "GET", BASE + "/GetAllManufacturers?format=json&page=2", None, {"count": 100}),
    ("manufacturer-details-988", "GET", BASE + "/GetManufacturerDetails/988?format=json", None, {"min_count": 1}),
    ("make-for-manufacturer", "GET", BASE + "/GetMakeForManufacturer/honda?format=json", None, {"min_count": 1}),
    ("makes-for-manufacturer-year", "GET", BASE + "/GetMakesForManufacturerAndYear/mer?year=2013&format=json", None, {"min_count": 1}),
    ("makes-for-vehicle-type", "GET", BASE + "/GetMakesForVehicleType/car?format=json", None, {"min_count": 1}),
    ("vehicle-types-for-make", "GET", BASE + "/GetVehicleTypesForMake/mercedes?format=json", None, {"min_count": 1}),
    ("vehicle-types-for-make-id", "GET", BASE + "/GetVehicleTypesForMakeId/450?format=json", None, {"min_count": 1}),
    ("models-for-make", "GET", BASE + "/GetModelsForMake/honda?format=json", None, {"min_count": 1}),
    ("models-for-make-id", "GET", BASE + "/GetModelsForMakeId/474?format=json", None, {"min_count": 1}),
    ("models-make-year", "GET", BASE + "/GetModelsForMakeYear/make/honda/modelyear/2015?format=json", None, {"min_count": 1}),
    ("models-make-type", "GET", BASE + "/GetModelsForMakeYear/make/honda/vehicletype/truck?format=json", None, {"min_count": 1}),
    ("models-make-year-type", "GET", BASE + "/GetModelsForMakeYear/make/honda/modelyear/2015/vehicletype/truck?format=json", None, {"min_count": 1}),
    ("models-makeid-year", "GET", BASE + "/GetModelsForMakeIdYear/makeId/474/modelyear/2015?format=json", None, {"min_count": 1}),
    ("models-makeid-year-type", "GET", BASE + "/GetModelsForMakeIdYear/makeId/474/modelyear/2015/vehicletype/truck?format=json", None, {"min_count": 1}),
    ("variable-list", "GET", BASE + "/GetVehicleVariableList?format=json", None, {"min_count": 140}),
    ("variable-values-by-name", "GET", BASE + "/GetVehicleVariableValuesList/battery%20type?format=json", None, {"min_count": 1}),
    ("error-codes-143", "GET", BASE + "/GetVehicleVariableValuesList/143?format=json", None, {"min_count": 15}),
    ("canadian-specs", "GET", BASE + "/GetCanadianVehicleSpecifications/?year=2015&make=audi&model=a4&format=json", None, {"min_count": 1}),
    ("parts-565", "GET", BASE + "/GetParts?type=565&fromDate=1/1/2015&toDate=5/5/2015&format=json&page=1", None, {"min_count": 1}),
    ("batch-3", "POST", BASE + "/DecodeVINValuesBatch/", {"data": "5UXWX7C5*BA,2011;" + VIN + ";JN1TBNT30Z0000001", "format": "json"}, {"count": 3}),
    ("batch-overflow-51", "POST", BASE + "/DecodeVINValuesBatch/", {"data": ";".join([VIN] * 51), "format": "json"}, {"count": 0, "text_has": "Execution Error"}),
    ("csv-format", "GET", BASE + "/GetModelsForMake/honda?format=csv", None, {"text_has": "make_id"}),
    ("xml-format", "GET", BASE + "/GetModelsForMake/honda?format=xml", None, {"text_has": "<Response"}),
    ("bad-check-digit", "GET", BASE + "/DecodeVinValues/1HGCM82643A004352?format=json", None, {"code_has": "1"}),
    ("illegal-character", "GET", BASE + "/DecodeVinValues/1HGCM82633A00435O?format=json", None, {"code_has": "400"}),
    ("short-vin", "GET", BASE + "/DecodeVinValues/1HGCM826?format=json", None, {"code_has": "6"}),
    ("equipment-plant-codes-404", "GET", BASE + "/GetEquipmentPlantCodes/2015?format=json", None, {"http": 404}),
]


def run_check(cid, method, url, data, expect):
    t = time.perf_counter()
    rec = {"id": cid, "method": method, "url": url, "http": None, "ms": None,
           "count": None, "error_code": None, "passed": False, "detail": ""}
    try:
        r = S.request(method, url, data=data, timeout=30)
        rec["ms"] = int((time.perf_counter() - t) * 1000)
        rec["http"] = r.status_code
        j = None
        try:
            j = r.json()
        except Exception:
            pass
        if j is not None:
            rec["count"] = j.get("Count")
            res = j.get("Results")
            if isinstance(res, list) and res and isinstance(res[0], dict):
                rec["error_code"] = res[0].get("ErrorCode")
        problems = []
        want_http = expect.get("http", 200)
        if rec["http"] != want_http:
            problems.append("http " + str(rec["http"]) + " != " + str(want_http))
        if "count" in expect and rec["count"] != expect["count"]:
            problems.append("count " + str(rec["count"]) + " != " + str(expect["count"]))
        if "min_count" in expect and (rec["count"] or 0) < expect["min_count"]:
            problems.append("count " + str(rec["count"]) + " < " + str(expect["min_count"]))
        if "code_has" in expect:
            codes = str(rec["error_code"] or "").split(",")
            if expect["code_has"] not in codes:
                problems.append("code " + str(rec["error_code"]) + " lacks " + expect["code_has"])
        if "text_has" in expect and expect["text_has"] not in r.text:
            problems.append("text lacks " + expect["text_has"])
        rec["passed"] = not problems
        rec["detail"] = "; ".join(problems) if problems else "ok"
    except Exception as e:
        rec["ms"] = int((time.perf_counter() - t) * 1000)
        rec["detail"] = str(e)[:200]
    return rec


def main():
    results = []
    for cid, method, url, data, expect in CHECKS:
        rec = run_check(cid, method, url, data, expect)
        results.append(rec)
        print(("PASS" if rec["passed"] else "FAIL"), cid, rec["http"], rec["ms"])
        time.sleep(0.25)
    passed = sum(1 for r in results if r["passed"])
    report = {
        "generated_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "total": len(results),
        "passed": passed,
        "failed": len(results) - passed,
        "checks": results,
    }
    rdir = ROOT / "reports"
    rdir.mkdir(parents=True, exist_ok=True)
    (rdir / "endpoint-verification.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    lines = [
        "# Endpoint Verification Report",
        "",
        "Generated: " + report["generated_utc"],
        "",
        "Passed " + str(passed) + " / " + str(len(results)),
        "",
        "| Check | HTTP | ms | Count | ErrorCode | Result |",
        "|---|---|---|---|---|---|",
    ]
    for r in results:
        lines.append("| " + r["id"] + " | " + str(r["http"]) + " | " + str(r["ms"]) +
                     " | " + str(r["count"]) + " | " + str(r["error_code"] or "") +
                     " | " + ("PASS" if r["passed"] else "FAIL: " + r["detail"]) + " |")
    (rdir / "endpoint-verification.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    raise SystemExit(0 if passed == len(results) else 1)


if __name__ == "__main__":
    main()