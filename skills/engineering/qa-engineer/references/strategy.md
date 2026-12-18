# Strategy and test cases

## Choose by risk

Score each area: **impact** if it breaks (money, data loss, access, legal, the core task) times **likelihood** (recently
changed, complex, untested, many past fixes). `git log --since="3 months ago" --name-only --format=` shows what changes
most. Test from the top down and stop where the risk no longer justifies the work.

| Level | Best at | Weak at |
|---|---|---|
| Unit | Rules, calculations, parsing, limits | Wiring between parts |
| Integration | Database, files, queues, the seam between modules | What the user sees |
| API | Contracts, permissions, error codes | Screens |
| E2E | Whole journeys, ordering, double action, restart | Covering many inputs cheaply |

Many input variations belong in unit tests. Use E2E for a few journeys, done thoroughly.

**Each risk is tested once, at one level.** A form, table or dialog used on five screens gets its input cases once; the
other screens get only their own rule. Skip what an existing test already proves.

## Case prompts

Read the list once for the whole plan. Give each journey the two to five cases most likely to break it, always including
the expected path and a double action where something is saved or sent. "The page loads" is not a case.

- **Expected:** the normal path, with realistic data; the result is still there after a reload or restart.
- **Input:** empty, spaces only, very long, other scripts and emoji, quotes and markup, leading zeros, wrong type,
  negative, decimals, dates (day/month order, 29 Feb, near midnight), duplicate, wrong or corrupt file.
- **Limits:** zero, one, many (the largest real size), just under and just over every stated limit.
- **Empty and first run:** no records, no search results, a new account, missing optional data.
- **Errors:** server error, slow or lost connection, disk full, file locked by another program, denied permission. The
  message says what to do, and nothing is half saved.
- **Interruption:** press twice, submit twice, Back, reload or close in the middle, cancel a file window, two tabs,
  expired session.
- **Hidden selection:** search or filter, select all, then act: only what is visible is affected.
- **Access:** signed out, wrong role, another user's record by its address or id, the API called directly.
- **Persistence:** edit, leave without saving, come back; upgrade from older data; back up and restore.
- **Order:** sorting dates, numbers, mixed ids and blanks; undo after a change made elsewhere.
- **Layout:** smallest supported, common and largest size; light and dark; keyboard only; 200% zoom.

## Security checks (defensive, the user's own project only)

Authorization on every endpoint, not only in the screen; user text escaped where shown; queries with parameters; file
paths that cannot leave their folder; secrets absent from the client bundle and the repository; secure cookie flags; the
package manager's audit, judged by whether the vulnerable code is reachable. No load or attack traffic against anything
shared or in production.

## Performance

Measure only where users wait: start-up, the largest realistic list, the slowest common action. Record the numbers and
the machine. For web pages Lighthouse is useful when a Chrome is available; compare medians of several runs.
