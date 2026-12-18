# GURPS Slam Table Calculator

[![NPM Build and Deploy to Github Pages](https://github.com/Yolgie/GurpsSlamTableCalculator/actions/workflows/buildAndDeploy.yml/badge.svg)](https://github.com/Yolgie/GurpsSlamTableCalculator/actions/workflows/buildAndDeploy.yml)
[![CodeQL](https://github.com/Yolgie/GurpsSlamTableCalculator/actions/workflows/codeql.yml/badge.svg)](https://github.com/Yolgie/GurpsSlamTableCalculator/actions/workflows/codeql.yml)

A Vue 3 + TypeScript application to calculate slam damage tables for GURPS characters based on HP and impact speed. The guide below the table includes a worked example and expandable page references to *GURPS Basic Set, Fourth Edition Revised* and *GURPS Martial Arts*.

## Local Development

Use Node.js 24. If you have nvm installed, run `nvm use`.

```bash
# Install dependencies
npm ci

# Start dev server (http://localhost:5173/GurpsSlamTableCalculator/)
npm run dev

# Run unit and component tests
npm test -- --run

# Run the Chromium smoke test against the production build
npx playwright install chromium
npm run build
npm run test:e2e

# Check lint, or run npm run lint:fix to apply fixes
npm run lint

# Check TypeScript types
npm run typecheck
```

## Deployment

The app automatically deploys to GitHub Pages on every push to `main`. After a bot merge, the Dependabot workflow explicitly dispatches the Pages deployment and the CodeQL scan.

1. GitHub Actions runs tests and build (`buildAndDeploy.yml`)
2. Build output is deployed to `gh-pages` branch
3. Accessible at: <https://yolgie.github.io/GurpsSlamTableCalculator/>

## Dependabot updates

Dependabot can automatically squash-merge stable minor and patch updates for direct and transitive npm dependencies, including build tools and grouped updates, and for SHA-pinned GitHub Actions. Every dependency in a group must qualify. Major upgrades, prereleases, maintainer changes, and unexpected file changes need manual review.

The workflow verifies a single signed Dependabot commit and waits for both PR Build and Test (including the Chromium smoke tests) and CodeQL to pass on that commit. The `main` ruleset must require the GitHub Actions `build-and-test` check with up-to-date branches. No separate approval is required under the current rules.

## Tech Stack

Vue • TypeScript • Vite • Vitest • ESLint

## Disclaimer

GURPS is a trademark of Steve Jackson Games, and its rules and art are copyrighted by Steve Jackson Games. All rights are reserved by Steve Jackson Games. This game aid is the
original creation of Matthias 'Yolgie' Holzinger and is released for free distribution, and not for resale, under the permissions granted in
the [Steve Jackson Games Online Policy](http://www.sjgames.com/general/online_policy.html).
