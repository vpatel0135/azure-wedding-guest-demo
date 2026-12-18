#!/usr/bin/env python3
"""Build the synthetic portfolio site with CSP-compatible static assets."""
from pathlib import Path
import re
import shutil
import subprocess

ROOT = Path(__file__).resolve().parent.parent


def main():
    skeleton = (ROOT / "src" / "guest-skeleton.html").read_text()
    data = (ROOT / "src" / "demo-data.js").read_text()
    moment = (ROOT / "src" / "event-moment.js").read_text()
    app = (ROOT / "src" / "guest-app.js").read_text()
    style_match = re.search(r"^<style>\s*(.*?)\s*</style>$", skeleton, re.S | re.M)
    if not style_match:
        raise RuntimeError("Expected exactly one inline style block")
    # V4 is the whole Guest stylesheet (it replaces the V2 theme and the V3 layer).
    # guest-themes.css dresses V4 for each celebration (shared schedule: event-moment.js).
    stylesheet = (ROOT / "src" / "guest-v4.css").read_text() + "\n" + (ROOT / "src" / "guest-themes.css").read_text()
    output = skeleton[:style_match.start()] + '<link rel="stylesheet" href="/styles.css">' + skeleton[style_match.end():]
    output, count = re.subn(
        r"<script>\s*</script>",
        '<script src="/app.js" defer></script>',
        output,
        count=1,
    )
    if count != 1:
        raise RuntimeError("Expected exactly one empty script placeholder")
    site = ROOT / "site"
    site.mkdir(exist_ok=True)
    (site / "index.html").write_text(output)
    (site / "styles.css").write_text(stylesheet)
    (site / "app.js").write_text(data + "\n\n" + moment + "\n\n" + app + "\n")
    (site / "telemetry.js").write_text((ROOT / "src" / "telemetry.js").read_text())
    shutil.copyfile(
        ROOT / "src" / "vendor" / "applicationinsights-web.min.js",
        site / "applicationinsights-web.min.js",
    )
    subprocess.run(["python3", str(ROOT / "build" / "privacy_check.py")], check=True)
    print(f"Built {site / 'index.html'} ({len(output):,} bytes)")


if __name__ == "__main__":
    main()
