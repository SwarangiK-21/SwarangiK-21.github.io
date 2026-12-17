"""Refresh content/github.json with real, public data from GitHub.

Runs every day from .github/workflows/github-data.yml, and can be run by hand:
    python scripts/update_github_data.py

It records:
  - the contribution calendar for the last year (the green squares on the GitHub profile)
  - each public repository's language, stars, last push and CI workflow badge
  - the most recent commit, shown in the hero "notebook"

No secrets are needed. In GitHub Actions the built-in GITHUB_TOKEN is used to avoid rate limits.
"""

import datetime as dt
import json
import os
import re
import urllib.request
from pathlib import Path

USER = "SwarangiK-21"
SKIP_FOR_LATEST = {f"{USER}.github.io", USER}  # the portfolio and profile repos are not "work"
OUT = Path(__file__).resolve().parent.parent / "content" / "github.json"


def get(url, accept="application/vnd.github+json"):
    headers = {"Accept": accept, "User-Agent": "portfolio-data-script"}
    token = os.environ.get("GITHUB_TOKEN")
    if token and "api.github.com" in url:
        headers["Authorization"] = f"Bearer {token}"
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as r:
        return r.read().decode("utf-8")


def contributions():
    html = get(f"https://github.com/users/{USER}/contributions", accept="text/html")
    cells = {}
    for td in re.findall(r"<td[^>]*data-date[^>]*>", html):
        cid = re.search(r'id="([^"]+)"', td).group(1)
        cells[cid] = {
            "date": re.search(r'data-date="([^"]+)"', td).group(1),
            "level": int(re.search(r'data-level="(\d)"', td).group(1)),
            "count": 0,
        }
    for cid, text in re.findall(r'<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)</tool-tip>', html):
        m = re.match(r"\s*([\d,]+) contributions?", text)
        if cid in cells and m:
            cells[cid]["count"] = int(m.group(1).replace(",", ""))
    days = sorted(cells.values(), key=lambda d: d["date"])

    longest = run = 0
    for d in days:
        run = run + 1 if d["count"] else 0
        longest = max(longest, run)
    current = 0
    for d in reversed(days):
        if d["count"]:
            current += 1
        elif current or d is not days[-1]:  # today may still be empty
            break
    return {
        "total": sum(d["count"] for d in days),
        "activeDays": sum(1 for d in days if d["count"]),
        "longestStreak": longest,
        "currentStreak": current,
        "days": days,
    }


def repos():
    data = json.loads(get(f"https://api.github.com/users/{USER}/repos?per_page=100&type=owner&sort=pushed"))
    out = {}
    for r in data:
        if r["fork"] or r["private"]:
            continue
        ci = None
        try:
            flows = json.loads(get(f"https://api.github.com/repos/{USER}/{r['name']}/actions/workflows"))["workflows"]
            flow = next((f for f in flows if f["state"] == "active" and re.search(r"(^|/)ci\.ya?ml$", f["path"])), None)
            if flow:
                ci = {"badge": flow["badge_url"], "url": f"{r['html_url']}/actions/workflows/{flow['path'].split('/')[-1]}"}
        except Exception:
            pass
        out[r["name"]] = {
            "url": r["html_url"],
            "language": r["language"],
            "stars": r["stargazers_count"],
            "pushed": r["pushed_at"],
            "ci": ci,
        }
    return out


def latest_commit(repo_map):
    candidates = sorted(
        ((v["pushed"], k) for k, v in repo_map.items() if k not in SKIP_FOR_LATEST), reverse=True
    )
    if not candidates:
        return None
    name = candidates[0][1]
    c = json.loads(get(f"https://api.github.com/repos/{USER}/{name}/commits?per_page=1"))[0]
    return {
        "repo": name,
        "sha": c["sha"][:7],
        "message": c["commit"]["message"].splitlines()[0][:90],
        "date": c["commit"]["committer"]["date"],
        "url": c["html_url"],
    }


def main():
    repo_map = repos()
    data = {
        "user": USER,
        "generated": dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat(),
        "publicRepos": len(repo_map),
        "latestCommit": latest_commit(repo_map),
        "contributions": contributions(),
        "repos": repo_map,
    }
    OUT.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    c = data["contributions"]
    print(f"Wrote {OUT.name}: {c['total']} contributions, {len(repo_map)} repos, latest {data['latestCommit']}")


if __name__ == "__main__":
    main()
