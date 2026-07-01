# K6Load

A modular [K6](https://k6.io/) performance testing framework covering API load/stress/spike/soak
scenarios and browser-level load testing with Web Vitals, built in JavaScript.

Target apps: [reqres.in](https://reqres.in) (API) and [test.k6.io](https://test.k6.io) (browser demo).

## Prerequisites

- [K6](https://k6.io/docs/get-started/installation/) (`brew install k6` on macOS)
- Node.js (only used for `@types/k6`, editor autocomplete — K6 itself runs on its own Go-based engine, not Node)
- A free reqres.in API key — reqres.in now requires an `x-api-key` header on every endpoint. Get one at
  [app.reqres.in/api-keys](https://app.reqres.in/api-keys) and pass it via `-e REQRES_API_KEY=...`
  (see `src/utils/http-helper.js`). Without it, every `tests/api/**` run will fail with 401.

```bash
npm install
```

## Project structure

```
config/          Environment URLs, load stages, and thresholds shared across tests
data/            Test data generators (random email, random int, etc.)
src/api/         API client functions (auth, register, users) — wrap http-helper + checks
src/browser/     Page objects (HomePage, LoginPage) and Web Vitals collection helpers
src/utils/       Shared HTTP helper, checks, custom metrics, summary reporter
tests/api/       load/ stress/ spike/ soak/ scenarios/ — one test type per folder
tests/browser/   smoke/ load/ web-vitals/ — browser-level test types
results/         Generated JSON summaries (gitignored, folder tracked via .gitkeep)
grafana/         Notes/exports for Grafana Cloud dashboards
```

Tests are kept thin — they import config (`stages`, `thresholds`, `getEnv`), API/page-object
functions, and a shared `handleSummary` reporter, so the same building blocks are reused across
every test type instead of duplicating logic per file.

## Running tests locally

```bash
npm run test:load              # normal expected traffic, ramp to 10 VUs
npm run test:stress            # push beyond capacity to find the breaking point
npm run test:spike             # sudden burst to 200 VUs and back down
npm run test:soak              # sustained load over ~14 minutes, watches for degradation
npm run test:scenarios         # register + login + get-users flow (mixed executors)

npm run test:browser:smoke     # single-page sanity check via k6 browser
npm run test:browser:vitals    # HomePage -> LoginPage flow, captures Web Vitals (LCP/FCP/CLS/TTFB)
npm run test:browser:load      # backend API stress running in parallel with a real browser flow
```

Or run any file directly: `k6 run tests/api/load/user-list-load.test.js`.

### Switching environments

`config/environments.js` selects a target via the `ENVIRONMENT` env var (defaults to `dev`):

```bash
k6 run -e ENVIRONMENT=staging -e REQRES_API_KEY=<your-key> tests/api/load/user-list-load.test.js
```

## What each test type validates

| Test | Type | What it checks |
|---|---|---|
| `tests/api/load` | Load | Response times stay flat under expected normal/peak concurrent traffic |
| `tests/api/stress` | Stress | Where the login endpoint starts degrading beyond normal capacity |
| `tests/api/spike` | Spike | Registration survives a sudden burst (5 → 200 → 5 VUs) |
| `tests/api/soak` | Soak | Auth + user-list flow holds steady over an extended, moderate-load run |
| `tests/api/scenarios` | Mixed | Register and authenticated-browse journeys run as separate concurrent scenarios |
| `tests/browser/smoke` | Smoke | A single browser page loads correctly — fast sanity check |
| `tests/browser/web-vitals` | Web Vitals | LCP/FCP/CLS/TTFB thresholds on the home → login flow |
| `tests/browser/load` | Browser + backend load | Browser flow observed while the backend is under real concurrent stress |

## Cloud runs

```bash
k6 cloud login <token>
k6 cloud run tests/api/load/user-list-load.test.js
```

## CI

`.github/workflows/k6-smoke.yml` runs the shortest full API flow (`tests/api/scenarios`) on every
push/PR to `main` as a fast sanity check (~2 min). Browser tests require a Chromium runtime and are
intended for local or Grafana Cloud runs rather than this CI job.
