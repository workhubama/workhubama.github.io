# Browser Regression Testing

## Purpose

This repository uses Playwright with Chromium to verify critical user-facing behavior on the deployed WORKHUBAMA website. Tests target the real deployed site, not a local mock or a separate test website.

## Environment

- Website: https://workhubama.com
- Build and deployment: GitHub Actions workflow `.github/workflows/deploy-pages.yml`
- Browser tests: `.github/workflows/playwright.yml`
- Runtime: Node.js 24
- Browser: Chromium
- Test files: `tests/e2e/`
- Configuration: `playwright.config.js`

The browser workflow starts after a successful `Build and Deploy WORKHUBAMA` run on `main`. It checks out the exact source revision associated with that deployment. It can also be started manually.

## Local Execution

From the repository root:

```bash
npm install
npx playwright install --with-deps chromium
WORKHUBAMA_BASE_URL=https://workhubama.com npm run test:e2e
```

On Windows PowerShell:

```powershell
$env:WORKHUBAMA_BASE_URL = "https://workhubama.com"
npm run test:e2e
```

## Initial Regression Coverage

1. The home page loads and its documentation entry point opens the overview.
2. The documentation navigation opens Our Approach and displays its core guidance.
3. The Working Model page loads its structured content and Mermaid diagram.

These tests establish a starting point for navigation and content rendering. They do not represent complete site coverage.

## Site-Specific Rules

- WORKHUBAMA is a MkDocs Material site. Its navigation, content routes, and Mermaid rendering differ from KJVAMA's Bible Reader.
- Keep WORKHUBAMA selectors and assertions specific to its actual rendered pages.
- Do not copy KJVAMA's verse-selection tests or page assumptions.
- Test meaningful navigation and content behavior rather than merely checking that the HTTP response is successful.

## General Test Rules

- Test the real deployed environment and exact source revision associated with deployment.
- Do not weaken assertions or add skips merely to obtain a passing result.
- Determine whether a failure is caused by deployment, test setup, test logic, or actual site behavior before changing code.
- Inspect Playwright reports, screenshots, and traces when tests fail.
- Fix the underlying cause and rerun the affected test and the complete suite.
- Keep browser infrastructure changes separate from unrelated content or design work.

The workflow uploads the HTML report and diagnostics as `workhubama-playwright-results`, retained for 14 days.

## Validation Status

The deployed Chromium regression suite is validated.

- Validation date: 2026-12-24 (Korea Standard Time)
- Tested source revision: `eecf372694b485d68717daccb14eed99561e818c`
- Deployment workflow run: [51394772511](https://github.com/workhubama/workhubama.github.io/actions/runs/51394772511) — successful.
- Browser workflow run: [51394915031](https://github.com/workhubama/workhubama.github.io/actions/runs/51394915031) — successful.
- Browser: Chromium
- Deployed revision checkout, Node.js setup, Playwright installation, Chromium installation, deployed-site availability check, browser regression tests, and report upload all succeeded.
- Report artifact: `workhubama-playwright-results` — uploaded successfully; retained for 14 days.
- Verified coverage: homepage-to-overview navigation, Our Approach navigation and guidance, and Working Model content with its Mermaid diagram.

This is an initial regression baseline, not complete site coverage. Add further tests when additional critical user journeys are identified.
