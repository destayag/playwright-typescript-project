# QA Task iGaming — Playwright (TypeScript)

This repository is a **Playwright + TypeScript** conversion of the original Cypress-based QA challenge for Spinbet stage.

## Problem
Validate two core user journeys as production-grade automated tests:

1. **Registration wizard**: Sign Up → Claim Your Bonus (multi-step overlay flow)
2. **Casino lobby search**: Open casino lobby → Search for a game (e.g., *Sweet Bonanza*) → Open the game → Verify it launches

## Solution
- **Playwright Test** for fast, reliable browser automation with built-in parallelism, tracing, video, and HTML reports.
- **Page Object Model (POM)** to keep selectors and UI actions centralized and reusable.
- **Environment switching** via `.env.stage` / `.env.prod` without code changes.
- **CI** via GitHub Actions that runs the suite and uploads the HTML report.

## Tech choices (why Playwright)
- Auto-waiting + robust locators (`getByRole`, `getByText`) improve stability.
- First-class diagnostics: trace/video/screenshot on failure.
- Parallel execution built in (no extra plugins).

---

## Quickstart

### 1) Install
```bash
npm i
npx playwright install --with-deps
```

### 2) Run tests
Stage (default):
```bash
ENV=stage npm test
```

Prod:
```bash
ENV=prod npm test
```

Headed / UI mode:
```bash
ENV=stage npm run test:headed
ENV=stage npm run test:ui
```

### 3) View the report
```bash
npm run report
```

---

## Environment variables

- `ENV` — selects `.env.<ENV>` (defaults to `stage`)
- `BASE_URL` — base site URL (e.g., `https://stage.spinbet.com/en-nz/`)
- `CLOSE_OVERLAYS` — best-effort close consent overlays (`true`/`false`)

Files:
- `.env.stage`
- `.env.prod`

---

## Project structure

```txt
pages/               # Page Object Model classes
tests/e2e/            # Test specs
tests/fixtures/       # Base test + fixture injection
fixtures/             # JSON test data
utils/                # Env loader, random generators, overlay helpers
.github/workflows/    # CI pipeline
```

---

## Notes
- Selectors are based on the original Cypress project and are **best-effort**. If the UI changes, update the locators inside `pages/`.
- Some flows may behave differently depending on geo, cookies, or A/B experiments; overlay closing is handled best-effort.


## Tag filtering

Tests are tagged in the title using `@smoke` and `@regression`, e.g. `REG-001 @smoke @regression ...`.

Run a subset via Playwright grep:

```bash
# smoke only
npm run test:smoke

# regression only
npm run test:regression

# or directly:
npx playwright test --grep "@smoke"
```

You can also invert:

```bash
npx playwright test --grep-invert "@regression"
```
