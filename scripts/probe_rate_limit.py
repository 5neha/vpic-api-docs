import json
import time
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
URL = "https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeId/474?format=json"
STAGES = [1, 2, 4, 8, 12]
PER_STAGE = 10
COOLDOWN = 20
S = requests.Session()
S.headers["User-Agent"] = "vpic-rate-probe/1.0 (single-pass, polite)"


def main():
    stages = []
    stopped = "completed all stages"
    first_blocked = None
    max_clean = None
    total = 0
    for rps in STAGES:
        interval = 1.0 / rps
        statuses = []
        clean = True
        for i in range(PER_STAGE):
            start = time.perf_counter()
            try:
                r = S.get(URL, timeout=20)
                ms = int((time.perf_counter() - start) * 1000)
                statuses.append({"i": i, "http": r.status_code, "ms": ms})
                total += 1
                if r.status_code in (403, 429, 503):
                    clean = False
                    first_blocked = rps
                    stopped = "blocked at " + str(rps) + " req/s with HTTP " + str(r.status_code)
                    if r.headers.get("Retry-After"):
                        stopped += "; Retry-After: " + r.headers["Retry-After"]
                    break
            except Exception as e:
                statuses.append({"i": i, "error": str(e)[:120]})
                total += 1
                clean = False
                first_blocked = rps
                stopped = "transport error at " + str(rps) + " req/s"
                break
            elapsed = time.perf_counter() - start
            time.sleep(max(0.0, interval - elapsed))
        stages.append({
            "rps": rps,
            "requests": len(statuses),
            "clean": clean,
            "status_counts": dict(Counter(str(x.get("http", "err")) for x in statuses)),
            "median_ms": sorted(x["ms"] for x in statuses if "ms" in x)[len(statuses) // 2] if any("ms" in x for x in statuses) else None,
            "detail": statuses,
        })
        if clean:
            max_clean = rps
        print("stage", rps, "req/s:", "clean" if clean else "STOP")
        if not clean:
            break
        time.sleep(COOLDOWN)
    report = {
        "generated_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "endpoint": URL,
        "methodology": "Single pass. Stages 1,2,4,8,12 req/s, 10 requests each, 20 s cooldown between stages. Stops at first 403/429/503 or transport error. Hard ceiling 12 req/s. Observed, not contractual.",
        "total_requests": total,
        "max_clean_rps": max_clean,
        "first_blocked_rps": first_blocked,
        "stopped_reason": stopped,
        "stages": stages,
    }
    rdir = ROOT / "reports"
    rdir.mkdir(parents=True, exist_ok=True)
    (rdir / "rate-limit-probe.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    lines = [
        "# Rate Limit Probe Report",
        "",
        "Generated: " + report["generated_utc"],
        "",
        report["methodology"],
        "",
        "Max clean rate: " + str(max_clean) + " req/s. First blocked: " + str(first_blocked) + ".",
        "Outcome: " + stopped,
        "",
        "| req/s | Requests | Clean | Status counts | Median ms |",
        "|---|---|---|---|---|",
    ]
    for st in stages:
        lines.append("| " + str(st["rps"]) + " | " + str(st["requests"]) + " | " +
                     ("yes" if st["clean"] else "no") + " | " + str(st["status_counts"]) +
                     " | " + str(st["median_ms"]) + " |")
    (rdir / "rate-limit-probe.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("done:", stopped)


if __name__ == "__main__":
    main()