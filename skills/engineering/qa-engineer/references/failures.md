# Failures: cause, rating, fix

## Find the cause

1. Read the whole error and its first own-code frame. Keep the exact command that fails.
2. Reproduce it alone. If it then passes, repeat it three times: timing, order or shared data is the cause, find which.
3. Look at the evidence: screenshot, trace, console, requests, server log, the stored data.
4. Follow the wrong value back to where it was made. State the cause in one sentence with file and line, and what it
   predicts. Check the prediction before touching anything.
5. Classify:
   - **Application:** a user would meet it. Fix it.
   - **Test:** wrong expectation, selector, wait or shared data. Fix the test, and say why the application was right.
   - **Environment:** missing service, port, credential, version. Report it as blocked.

When unsure between application and test, do it by hand in the app.

## Rate it

| Severity | Meaning |
|---|---|
| Critical | Data loss, security hole, money wrong, or the core task impossible |
| High | An important feature fails, with no reasonable way round |
| Medium | Fails in some cases, or there is a way round |
| Low | Cosmetic or rare |

**Priority** is separate: P1 before release, P2 next, P3 when convenient. A low defect on the first screen can be P1.

## Fix it

- Search for every caller, and for the same mistake elsewhere; fix the shared cause once.
- The test that found the defect is its regression test. Write another only when the defect was found by hand, and see it
  fail on the old code.
- Several failures can share one cause: compare them before fixing the first.
- Smallest change, the project's own style, no refactoring on the side.
- If a defect needs a product decision, a migration or a redesign, report it with a recommendation instead.
- Waits and retries are fixes only when the cause really is outside the project.
