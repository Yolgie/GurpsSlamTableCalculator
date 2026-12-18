import unittest

from dependabot_policy import eligible


def update(name, **changes):
    return {
        "dependencyName": name,
        "packageEcosystem": "npm_and_yarn",
        "directory": "/",
        "dependencyType": "direct:development",
        "maintainerChanges": False,
        "prevVersion": "8.75.0",
        "newVersion": "8.76.0",
        "updateType": "version-update:semver-minor",
        **changes,
    }


def modified(path, *lines):
    return {
        "filename": path, "status": "modified", "patch": "\n".join(lines),
        "additions": sum(line.startswith("+") for line in lines),
        "deletions": sum(line.startswith("-") for line in lines),
    }


class DependabotPolicyTest(unittest.TestCase):
    def setUp(self):
        names = ["@typescript-eslint/eslint-plugin", "@typescript-eslint/parser"]
        self.updates = [update(name) for name in names]
        self.lock = modified("package-lock.json")
        self.manifest = modified("package.json",
                                 *(f'-    "{name}": "8.75.0",' for name in names),
                                 *(f'+    "{name}": "8.76.0",' for name in names))
        self.files = [self.lock, self.manifest]

    def test_grouped_tooling(self):
        self.assertTrue(eligible(self.updates, self.files))
        for change in [
            {"updateType": "version-update:semver-major"},
            {"updateType": "unknown"}, {"maintainerChanges": True},
            {"newVersion": "9.0.0"}, {"newVersion": "8.76.0-beta.1"},
            {"directory": "/other"}, {"prevVersion": ""},
        ]:
            with self.subTest(change=change):
                updates = [self.updates[0], {**self.updates[1], **change}]
                self.assertFalse(eligible(updates, self.files))

    def test_lockfile_only(self):
        indirect = update("example", dependencyType="indirect", newVersion="8.75.1",
                          updateType="version-update:semver-patch")
        self.assertTrue(eligible([indirect], [self.lock]))
        self.assertFalse(eligible(self.updates, [self.lock]))

    def test_direct_production_patch(self):
        vue = update("vue", dependencyType="direct:production", newVersion="8.75.1",
                     updateType="version-update:semver-patch")
        manifest = modified("package.json", '-    "vue": "8.75.0"', '+    "vue": "8.75.1"')
        self.assertTrue(eligible([vue], [manifest, self.lock]))
        manifest["patch"] = '-    "vue": "8.75.0"'
        self.assertFalse(eligible([vue], [manifest, self.lock]))
        manifest["additions"] = 0
        self.assertFalse(eligible([vue], [manifest, self.lock]))

    def test_unexpected_changes(self):
        self.assertFalse(eligible(self.updates, self.files + [modified("src/main.ts")]))
        self.manifest["patch"] += '\n+    "postinstall": "unexpected",'
        self.manifest["additions"] += 1
        self.assertFalse(eligible(self.updates, self.files))

    def test_action_pins_must_match_metadata(self):
        action = update("actions/checkout", packageEcosystem="github_actions",
                        prevVersion="6.0.2", newVersion="6.0.3", updateType="version-update:semver-patch")
        workflow = modified(".github/workflows/test.yml",
                            f"-  uses: actions/checkout@{'a' * 40} # v6.0.2",
                            f"+  uses: actions/checkout@{'b' * 40} # v6.0.3")
        self.assertTrue(eligible([action], [workflow]))
        # PR #589 reported a patch in metadata but actually upgraded to v7.
        workflow["patch"] = workflow["patch"].replace("6.0.3", "7.0.1")
        self.assertFalse(eligible([action], [workflow]))
