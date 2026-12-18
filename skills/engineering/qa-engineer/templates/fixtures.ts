import { test as base, expect, type Page } from '@playwright/test'

// Every test that uses this `test` also fails on page errors, console errors and failed requests.
// Add a pattern to `ignore` only for something known and explained.
const ignore: RegExp[] = []

export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page }, use) => {
      const problems: string[] = []
      const add = (text: string) => {
        if (!ignore.some((r) => r.test(text))) problems.push(text)
      }
      page.on('pageerror', (e) => add(`page error: ${e.message}`))
      page.on('console', (m) => {
        // A missing favicon is the browser asking, not a defect.
        if (m.type() === 'error' && !m.location().url.endsWith('/favicon.ico')) add(`console: ${m.text()}`)
      })
      // Paths only: a query string can hold a token.
      page.on('response', (r) => {
        if (r.status() >= 500) add(`${r.status()} ${new URL(r.url()).pathname}`)
      })
      page.on('requestfailed', (r) => {
        if (r.failure()?.errorText !== 'net::ERR_ABORTED') add(`failed: ${new URL(r.url()).pathname}`)
      })
      await use(problems) // a test that causes an error on purpose checks it, then empties this list
      expect(problems, 'problems seen while the test ran').toEqual([])
    },
    { auto: true },
  ],
})
export { expect }

// The report's pictures. Call it just before the assertion that can fail, with a short name such as 'delete-shown'.
// One run then takes them all; does nothing in normal runs:
//   QA_SHOTS="reports/qa/<report>/{id}-before.png" npx playwright test
export async function snap(page: Page, id: string) {
  const path = process.env.QA_SHOTS?.replace('{id}', id)
  if (path) await page.screenshot({ path })
}
