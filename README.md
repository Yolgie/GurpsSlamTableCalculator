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

The app automatically deploys to GitHub Pages on every push to `main`. If the GitHub CLI merges immediately with the workflow token, the Dependabot workflow dispatches deployment and CodeQL explicitly.

1. GitHub Actions runs tests and build (`buildAndDeploy.yml`)
2. Build output is deployed to `gh-pages` branch
3. Accessible at: <https://yolgie.github.io/GurpsSlamTableCalculator/>

## Dependabot updates

The workflow requests GitHub auto-merge (squash) for verified, single-commit Dependabot PRs classified as minor or patch updates to npm packages or GitHub Actions. For grouped updates, the highest reported change determines eligibility. Major updates and reported maintainer changes need manual review. If an update stops qualifying, the workflow cancels auto-merge requests made by GitHub Actions and leaves requests made by people alone.

Enable **Allow auto-merge** in repository settings. In the `main` ruleset, require branches to be up to date and require both `build-and-test` (GitHub Actions, including the Chromium smoke tests) and `CodeQL` (GitHub Advanced Security). GitHub enforces the ruleset for both automatic and manual merges.

## Tech Stack

Vue • TypeScript • Vite • Vitest • ESLint

## Disclaimer

GURPS is a trademark of Steve Jackson Games, and its rules and art are copyrighted by Steve Jackson Games. All rights are reserved by Steve Jackson Games. This game aid is the
original creation of Matthias 'Yolgie' Holzinger and is released for free distribution, and not for resale, under the permissions granted in
the [Steve Jackson Games Online Policy](http://www.sjgames.com/general/online_policy.html).
