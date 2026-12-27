from datetime import date
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "reports" / "screenshots" / date.today().isoformat()
BASE = "http://localhost:8080"

SHOTS = [
    ("home", "/", None),
    ("explorer", "/#endpoint-explorer", None),
    ("dictionary", "/#data-dictionary", "#dict-load"),
    ("error-codes", "/#error-codes", "#codes-load"),
    ("smoke-tests", "/#smoke-tests", "#smoke-run"),
    ("swagger", "/#swagger-ui", None),
]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1360, "height": 900})
        for name, path, click in SHOTS:
            page.goto(BASE + path, wait_until="networkidle")
            if click:
                page.click(click)
                page.wait_for_timeout(6000 if name == "smoke-tests" else 2500)
            page.screenshot(path=str(OUT / (name + ".png")), full_page=(name == "home"))
            print("captured", name)
        browser.close()


if __name__ == "__main__":
    main()