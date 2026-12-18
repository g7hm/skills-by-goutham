# Skills by Goutham

Skills I use with [Claude Code](https://claude.com/claude-code) on real projects. Install once, then call them in any
project.

## Install

In Claude Code:

```
/plugin marketplace add g7hm/skills-by-goutham
/plugin install goutham-skills@goutham
```

Then type the skill's name, or just ask for the job in your own words:

```
/goutham-skills:qa-engineer
```

To get new skills and fixes later: `/plugin marketplace update goutham`.

## Skills

### Engineering

| Skill | What it does |
|---|---|
| [`qa-engineer`](skills/engineering/qa-engineer/SKILL.md) | Tests your real running app, fixes the bugs it finds, and writes a one-page report with before and after pictures |

#### Using `qa-engineer`

| Type | It tests |
|---|---|
| `/goutham-skills:qa-engineer` | The 3 most important journeys, or only what changed since the last report |
| `/goutham-skills:qa-engineer checkout page` | That area and whatever uses it |
| `/goutham-skills:qa-engineer --full` | Every important journey, before a release |
| `/goutham-skills:qa-engineer --report-only` | The same, without changing your code |

Reports are saved in `reports/qa/` in your project. It needs [Node.js](https://nodejs.org) for its helper scripts.

## Adding a skill

1. Put it in `skills/engineering/<skill-name>/SKILL.md`. It joins the plugin by itself.
2. Add a row to the table above.
3. Run `claude plugin validate .` and push.

Helper agents go in `agents/`. A new category folder under `skills/` also needs a line in
`.claude-plugin/plugin.json`.
