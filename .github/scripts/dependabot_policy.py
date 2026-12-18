"""Check verified Dependabot metadata and GitHub's PR file list without running PR code."""

import json
import os
import re
import sys


def eligible_update(update):
    before = update.get("prevVersion", "")
    after = update.get("newVersion", "")
    if not all(re.fullmatch(r"v?\d+\.\d+\.\d+", v) for v in (before, after)):
        return False

    old, new = (tuple(map(int, v.lstrip("v").split("."))) for v in (before, after))
    return (
        update.get("directory") == "/"
        and update.get("maintainerChanges") is False
        and update.get("updateType") in ("version-update:semver-minor", "version-update:semver-patch")
        and old[0] == new[0] and old < new
    )


def matches_versions(file, pattern, versions):
    # Check every changed line. A missing or truncated patch needs manual review.
    lines = [line for line in file.get("patch", "").splitlines() if line.startswith(("+", "-"))]
    if not lines or len(lines) != file["additions"] + file["deletions"]:
        return False
    names = {"-": [], "+": []}
    for line in lines:
        match = re.fullmatch(pattern, line[1:])
        if not match or versions[line[0]].get(match[1]) != match[2]:
            return False
        names[line[0]].append(match[1])
    return names["-"] == names["+"]


def eligible(updates, files):
    if not updates or not all(eligible_update(u) for u in updates):
        return False
    if not files or any(f["status"] != "modified" for f in files):
        return False

    versions = {
        sign: {u["dependencyName"]: u[key].lstrip("v") for u in updates}
        for sign, key in (("-", "prevVersion"), ("+", "newVersion"))
    }
    ecosystems = {u["packageEcosystem"] for u in updates}
    if ecosystems == {"npm_and_yarn"}:
        paths = {f["filename"]: f for f in files}
        if set(paths) == {"package-lock.json"}:
            return all(u["dependencyType"] == "indirect" for u in updates)
        return set(paths) == {"package.json", "package-lock.json"} and matches_versions(
            paths["package.json"], r' +"([^"]+)": "([0-9.]+)",?', versions
        )

    if ecosystems == {"github_actions"}:
        # Only pinned action references may change, never commands or permissions.
        return all(
            re.fullmatch(r"\.github/workflows/[^/]+\.ya?ml", f["filename"])
            and matches_versions(f, r" +uses: ([^@ ]+)@[a-f0-9]{40} # v([0-9.]+)", versions)
            for f in files
        )
    return False


if __name__ == "__main__":
    updates = json.loads(os.environ["UPDATES"])
    files = json.load(sys.stdin)
    print("eligible" if eligible(updates, files) else "manual")
