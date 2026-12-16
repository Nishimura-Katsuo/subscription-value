"""Collect public benchmark evidence for the daily review. Never edit the comparison."""
import json
import math
import re
import subprocess
import sys
from pathlib import Path

AA = "https://artificialanalysis.ai"
BUGS = "https://bughunt.productcompass.pm/data/benchmark.json"


def fetch(url):
    return subprocess.check_output([
        "curl", "--fail", "--silent", "--show-error", "--location", "--proto", "=https",
        "--max-time", "60", "--retry", "2", "--max-filesize", "20000000", url
    ]).decode()


def aa_rows(path, pattern):
    # AA embeds its page data in Next.js flight chunks. Decode the strings as JSON,
    # including records split between chunks. Never execute downloaded scripts.
    page = fetch(AA + path)
    decoder = json.JSONDecoder()
    data = "".join(decoder.raw_decode(page, m.end())[0]
                   for m in re.finditer(r'self\.__next_f\.push\(\[1,', page))
    rows = [decoder.raw_decode(data, m.start())[0] for m in re.finditer(pattern, data)]
    if not rows:
        raise ValueError(f"No AA rows in {path}. Check the source format.")
    return rows


def snapshot(name):
    html = Path("docs/index.html").read_text(encoding="utf-8")
    return json.loads(html.split(f'id="{name}" type="application/json">')[1].split("</script>")[0])


def audit_bugs(data, models):
    live = {r["id"]: r for r in data["runs"] if not r["superseded"]}
    previous = {m["bugHunt"]["id"]: m["bugHunt"] for m in models if m.get("bugHunt")}
    if not live or data["meta"]["planted_total"] != 105:
        raise ValueError("Check Bug Hunt schema and planted total before recalibrating.")
    harness = {r["id"] for r in data.get("harness_comparison_runs", [])}
    empty = {key for key, row in live.items() if row.get("n_runs", 1) > 1 and not row.get("bug_hits")}
    changed = []
    for key in previous.keys() & live.keys():
        row, old = live[key], previous[key]
        hits = row.get("bug_hits") if row["n_runs"] > 1 else {str(i): 1 for i in row["fixed_bugs"]}
        coverage = row.get("coverage_runs") if row["n_runs"] > 1 else 1
        if old["bug_hits"] != hits or old["coverage_runs"] != coverage or any(old[k] != row.get(k) for k in
                ("fixed", "extras", "cost_usd", "cost_kind", "date", "n_runs") if k in old):
            changed.append(key)
    return {"updated": data["meta"]["updated"], "current": len(live),
            "added": sorted(live.keys() - previous.keys() - empty), "changed": sorted(changed),
            "empty_hit_maps": sorted(empty), "harness_only": sorted(previous.keys() & harness - live.keys()),
            "absent_or_superseded": sorted(previous.keys() - live.keys() - harness)}


def audit_aa(models, details, engineering):
    categories = {row["id"]: row["subScores"] for row in engineering}
    changes = {}
    for model in models:
        row = details.get(model["aaSource"].split("/")[-1])
        if not row:
            changes[model["id"]] = ["missing slug — verify identity and route"]
            continue
        headline = row.get("headline") or {}
        values = {"aaOutputSpeed": headline.get("outputSpeed"),
                  "aaTimeToFirstToken": headline.get("timeToFirstToken"),
                  "aaOutputTokensPerTask": (row.get("intelligenceIndexOutputTokensPerTask") or {}).get("output"),
                  "aaIntelligenceExact": row.get("intelligenceIndex"),
                  "aaEngineeringExact": (row.get("capabilities") or {}).get("engineering"),
                  "aaTaskCostExact": ((row.get("intelligenceIndexCostPerTask") or {}).get("cost") or {}).get("total")}
        diff = [k for k, v in values.items() if v is None or not math.isclose(v, model[k], rel_tol=1e-12)]
        if row["id"] in categories:
            for axis, value in model["aaEngineeringSubScores"].items():
                field = {"coding": "agenticTerminalUse", "knowledgeWork": "agenticKnowledgeWork"}.get(axis, axis)
                if not math.isclose(categories[row["id"]][field], value, rel_tol=1e-12):
                    diff.append(axis)
        if row.get("deprecated"):
            diff.append("deprecated")
        if diff:
            changes[model["id"]] = diff
    return changes


def main(folder):
    folder.mkdir(parents=True, exist_ok=True)
    print(f"Evidence directory: {folder}")

    def save(name, data):
        (folder / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    models = snapshot("comparison-data")
    bugs = json.loads(fetch(BUGS))
    save("bug-hunt.json", bugs)
    report = {"bug_hunt": audit_bugs(bugs, models + snapshot("calibration-evidence"))}
    print(json.dumps(report, ensure_ascii=False))
    board = aa_rows("/leaderboards/models", r'\{"id":"[^"]+","release":\{"slug"')
    save("leaderboard.json", board)
    lookup = r'\{"id":"[^"]+","slug":"[^"]+","name":"[^"]+","shortName":'
    engineering = [r for r in aa_rows("/indexes/engineering", lookup) if r.get("subScores")]
    if not engineering:
        raise ValueError("No AA Engineering categories found")
    save("engineering.json", engineering)
    details = {}
    unavailable = []
    # One release page usually contains every effort. Fetch additional pages only as needed.
    slugs = {m["aaSource"].split("/")[-1] for m in models}
    for slug in sorted(slugs, key=lambda s: (len(s), s)):
        if slug in details or not re.fullmatch("[a-z0-9-]+", slug):
            continue
        try:
            for row in aa_rows("/models/" + slug, lookup):
                if "capabilities" in row:
                    details[row["slug"]] = row
        except (ValueError, subprocess.CalledProcessError):
            unavailable.append(slug)
    if not details:
        raise ValueError("No AA model details retrieved")
    save("models.json", details)
    known = {details[s]["id"] for s in slugs if s in details}
    report["aa_review"] = audit_aa(models, details, engineering)
    report["unavailable_pages"] = unavailable
    report["other_aa_configs"] = sorted(r["name"] for r in board if r["id"] not in known
                                        and not r.get("deprecated") and r.get("intelligenceIndex") is not None)
    save("review.json", report)
    print(f"AA: {len(board)} leaderboard entries, {len(engineering)} Engineering rows.")
    print(json.dumps(report["aa_review"], ensure_ascii=False))
    if unavailable:
        print("Unavailable AA pages:", ", ".join(unavailable))
    print("Check other_aa_configs in review.json for first-party candidates.")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
