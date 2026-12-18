# Playwright

## Before adding it

Already installed: use its config and conventions. Cypress, WebdriverIO or similar in real use: extend that instead, and
say so. Nothing installed, and there is a browser or Electron interface: add `@playwright/test` as a dev dependency with
the project's own package manager (Python: `pytest-playwright`).

- Check what the manifest change triggers in CI before it is pushed.
- Keep the specs out of the unit runner's pattern (Vitest `exclude`, Jest `testPathIgnorePatterns`).
- Browsers are a separate download (`npx playwright install chromium`, more only as needed). Where a download is
  unwanted, use an installed Chrome or Edge through `channel`. Electron needs no browser download.

Start from [../templates/playwright.config.ts](../templates/playwright.config.ts) and
[../templates/fixtures.ts](../templates/fixtures.ts); drop what the project does not need.

## Writing tests that last

- Find things as a person does: `getByRole`, `getByLabel`, `getByText`, then `getByTestId`. CSS paths last.
- Wait for what should happen: `await expect(locator).toHaveText(...)`, `expect.poll`, `waitForResponse`. Never
  `waitForTimeout`.
- Assert the result, not the click: the row is there **after a reload**, the file has the right contents.
- Every test makes its own data and can run alone, in any order. Run in parallel only when data is isolated.
- Start waiting for a download, dialog or popup before the action that opens it.
- Sign in once and reuse `storageState` per role; keep those files out of git. Test sign-in itself separately.
- Mock only what is outside the project (payments, e-mail) or an error that cannot be caused. Say so in the report.

## Before and after pictures

Copy `snap` from the fixtures template and call it just before the assertion that can fail, with a short name. All
pictures then come from runs you need anyway, at the same size and from the same screen:

```
QA_SHOTS="reports/qa/<report>/{id}-before.png" npx playwright test                 # step 3, nothing fixed yet
QA_SHOTS="reports/qa/<report>/{id}-after.png"  npx playwright test --last-failed   # step 4, after the fixes
```

Use a small window (about 900 by 600) so the pictures stay readable side by side, and delete those of tests that passed
the first time. When the defect is a small part of the screen, shoot that part: `locator.screenshot({ path })`.

## Running less

- While working: `-g "name"`, one file, or `--last-failed`. Reuse a dev server that is already up.
- One engine for everything; the others only for critical journeys, in the final run.
- Set up through the API or stored state, and walk through the screens only for the journey under test.
- To find out whether a test is flaky, repeat that test (`--repeat-each=3`), not the suite.

## What to use when

| Need | Use |
|---|---|
| Backend checks and test data | `request` fixture (APIRequestContext) |
| Error states | `page.route` to fail or delay one request |
| Other engines | projects for `chromium`, `firefox`, `webkit`: critical journeys on all, the rest on one |
| Small screens | `devices[...]` or `setViewportSize`; also check nothing scrolls sideways |
| Visual regression | `toHaveScreenshot` on stable screens, changing parts masked. Baselines belong to one operating system; look at a changed one before accepting it |
| Accessibility | `@axe-core/playwright` on each key screen and open dialog, then keyboard only by hand: axe finds only part |
| Diagnosis | `trace: 'retain-on-failure'`, then `npx playwright show-trace` |
| Exploring by hand | Playwright MCP or this session's browser tools, if present; turn what is found into a spec |

## Electron

```ts
import { _electron as electron } from '@playwright/test'
const app = await electron.launch({ args: ['.', `--user-data-dir=${tempDir}`] })
const page = await app.firstWindow()
await app.evaluate(({ dialog }, file) => {
  dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [file] })
}, file)
```

Build first, use a temporary data folder, one worker, and close the app in teardown. Native file windows are answered
from `app.evaluate`, so the real code behind them still runs. Confirm the app honours the data folder **before** any test
writes.

## Reports

List reporter for the terminal, `html` for people, `json` for `scripts/results.mjs`. Allure only if the project uses it. With
`--reporter=json`, set `PLAYWRIGHT_JSON_OUTPUT_NAME` so the log and the counts both come from one run.
