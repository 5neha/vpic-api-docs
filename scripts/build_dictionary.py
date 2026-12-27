import argparse
import csv
import json
import random
import re
import time
from datetime import datetime, timezone
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://vpic.nhtsa.dot.gov/api/vehicles"
SAMPLE_VIN = "1HGCM82633A004352"
RETRYABLE = {429, 500, 502, 503, 504}
S = requests.Session()
S.headers["User-Agent"] = "vpic-dictionary-builder/1.1"


def get_json(url, attempts=6):
    last = None
    for i in range(attempts):
        try:
            r = S.get(url, timeout=30)
            if r.status_code in RETRYABLE:
                ra = r.headers.get("Retry-After")
                delay = float(ra) if ra and ra.isdigit() else (2 ** i) + random.uniform(0, 1)
                last = "HTTP " + str(r.status_code)
                time.sleep(min(delay, 60))
                continue
            r.raise_for_status()
            return r.json()
        except requests.RequestException as e:
            last = str(e)
            time.sleep((2 ** i) + random.uniform(0, 1))
    raise RuntimeError("Upstream unavailable after " + str(attempts) + " attempts (" + str(last) +
                       "). NHTSA vPIC intermittently returns 503; re-run in a few minutes. Saved progress is kept.")


def norm(name):
    return re.sub(r"[^a-z0-9]", "", str(name).lower())


def strip_html(text):
    return re.sub(r"<[^>]+>", "", str(text or "")).strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--delay", type=float, default=0.7)
    args = ap.parse_args()

    try:
        catalog = get_json(BASE + "/GetVehicleVariableList?format=json")["Results"]
        time.sleep(args.delay)
        pairs = get_json(BASE + "/DecodeVin/" + SAMPLE_VIN + "?format=json")["Results"]
        time.sleep(args.delay)
        flat = get_json(BASE + "/DecodeVinValues/" + SAMPLE_VIN + "?format=json")["Results"][0]
    except RuntimeError as e:
        raise SystemExit(str(e))

    pair_ids = {norm(p.get("Variable")): p.get("VariableId") for p in pairs}
    flat_by_norm = {norm(k): k for k in flat}
    cat_by_norm = {norm(v["Name"]): v for v in catalog}
    entries = []
    for v in catalog:
        n = norm(v["Name"])
        entries.append({
            "id": v["ID"], "name": v["Name"], "group": v.get("GroupName") or "",
            "data_type": v.get("DataType") or "", "description": strip_html(v.get("Description")),
            "variable_id": pair_ids.get(n, v["ID"]), "flat_key": flat_by_norm.get(n, ""),
            "source": "catalog", "values_count": None,
        })
    for k in flat:
        if norm(k) not in cat_by_norm:
            entries.append({
                "id": pair_ids.get(norm(k)), "name": k, "group": "", "data_type": "",
                "description": "", "variable_id": pair_ids.get(norm(k)), "flat_key": k,
                "source": "observed", "values_count": None,
            })

    values_dir = ROOT / "data" / "values"
    values_dir.mkdir(parents=True, exist_ok=True)
    lookups = [e for e in entries if e["data_type"] == "lookup" and e["id"] is not None]
    for i, e in enumerate(lookups, 1):
        vf = values_dir / (str(e["id"]) + ".json")
        if vf.exists() and not args.refresh:
            try:
                e["values_count"] = json.loads(vf.read_text(encoding="utf-8")).get("Count", 0)
                print("cached", i, "/", len(lookups), e["name"])
                continue
            except Exception:
                pass
        try:
            j = get_json(BASE + "/GetVehicleVariableValuesList/" + str(e["id"]) + "?format=json")
            vf.write_text(json.dumps(j, indent=2), encoding="utf-8")
            e["values_count"] = j.get("Count", 0)
            print("values", i, "/", len(lookups), e["name"])
        except RuntimeError:
            e["values_count"] = None
            print("skipped (upstream)", i, "/", len(lookups), e["name"])
        time.sleep(args.delay)

    stamp = datetime.now(timezone.utc).isoformat(timespec="seconds")
    data_dir = ROOT / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    (data_dir / "variables.json").write_text(json.dumps({
        "generated_utc": stamp, "catalog_count": len(catalog),
        "flat_key_count": len(flat), "entries": entries,
    }, indent=2), encoding="utf-8")
    with (data_dir / "variables.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["id", "name", "group", "data_type", "variable_id", "flat_key", "source", "values_count", "description"])
        for e in entries:
            w.writerow([e["id"], e["name"], e["group"], e["data_type"], e["variable_id"], e["flat_key"], e["source"], e["values_count"], e["description"]])
    lines = [
        "# Data Dictionary — Full Generated Reference", "",
        "Generated " + stamp + " from GetVehicleVariableList, DecodeVin, and DecodeVinValues.",
        "Catalog variables: " + str(len(catalog)) + ". Flat-decode fields: " + str(len(flat)) + ".",
        "Lookup value lists are stored in data/values/{id}.json.", "",
        "| ID | Variable | Group | Type | Flat key | Values | Source |",
        "|---|---|---|---|---|---|---|",
    ]
    for e in sorted(entries, key=lambda x: (x["id"] is None, x["id"] or 0)):
        vc = "" if e["values_count"] is None else str(e["values_count"])
        lines.append("| " + " | ".join([str(e["id"] or ""), e["name"], e["group"], e["data_type"], e["flat_key"], vc, e["source"]]) + " |")
    (ROOT / "docs" / "data-dictionary-full.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("done:", len(entries), "entries,", len(lookups), "lookups")


if __name__ == "__main__":
    main()