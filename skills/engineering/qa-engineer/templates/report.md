# QA report: {project}, {scope}

**{Ready | Ready with known risks | Not ready}.** {One or two sentences: why, and the one thing to know.}

{date} · commit `{commit}` · {depth}

| Checks run | Passed | Failed | Flaky | Bugs fixed | Bugs open |
|---|---|---|---|---|---|

## Bugs

### D1. {What the user saw, in plain words} ({severity}, {fixed | open})

| Before | After |
|---|---|
| ![{what is wrong}]({folder}/{name}-before.png) | ![{what is right now}]({folder}/{name}-after.png) |

- **How to see it:** {shortest steps}
- **Cause:** {one sentence}, `{file:line}`
- **Fix:** {one sentence}. Test: "{name}"

<!-- Not visible on screen: use an example instead of the pictures.
| | Before | After |
|---|---|---|
| `{same input}` | `{wrong output}` | `{right output}` |
An open bug has only its "before", and a recommendation in place of the fix. -->

## What was checked

| Journey | Result |
|---|---|
| {what the user does, and what must be true afterwards} | {Passed · Passed after D1 · Failed · Flaky · Blocked: why} |

## Not tested and still at risk

| What | Why | What to do |
|---|---|---|

<details><summary>How it was run</summary>

- System: {OS, runtime and tool versions; tools added}
- Data: {invented, seeded or copied; where}
- Before any change: {baseline counts}
- Commands: `{command}` ({passed}/{total}), ...

</details>
