# Create a Global QA Engineer Skill for Claude Code

Act as a **Principal QA Automation Engineer, Test Architect, and Senior Software Engineer**. Build a professional, reusable QA engineering skill for Claude Code that I can invoke in any future project.

## 1. Installation and scope

Create a globally available Claude Code skill:

`~/.claude/skills/qa-engineer/SKILL.md`

- The skill must work across all projects and technology stacks.
- It must be available globally, not just inside the current repository.
- I should be able to invoke it using `/qa-engineer`.
- Create reusable supporting references, scripts, templates, and subagents where appropriate.
- Follow Claude Code's current skill and subagent conventions.

Do not assume a particular framework, programming language, operating system, or application architecture.

## 2. Playwright-first testing approach

**Playwright should be the preferred tool for browser-based end-to-end testing whenever the project supports it.**

Use Playwright's capabilities effectively:

- Browser automation and real user interaction.
- End-to-end user journey testing.
- UI and functional testing.
- Cross-browser testing (Chromium, Firefox, WebKit).
- Responsive and viewport testing.
- Form validation and error-state testing.
- Authentication and session testing.
- API testing using Playwright's APIRequestContext.
- Visual regression testing using screenshots.
- Accessibility testing, preferably with axe-core where appropriate.
- Network request and response monitoring.
- Console error detection.
- Screenshots, videos, and trace recording.
- Test retries and failure diagnostics.
- Parallel execution where safe.
- HTML and other useful test reports.

Do not blindly install Playwright into every project. First inspect the existing testing setup. Reuse existing tools where sensible, and introduce Playwright when it provides genuine value.

For non-browser applications, automatically identify suitable alternatives. Support desktop applications, mobile applications, APIs, backend services, databases, command-line tools, and other software.

## 3. Autonomous QA workflow

When I invoke `/qa-engineer`, independently inspect the project and execute a complete QA cycle.

### Phase 1 — Project reconnaissance

- Inspect the repository structure and architecture.
- Identify the language, framework, runtime, dependencies, and application type.
- Read README, project instructions, configuration files, and existing tests.
- Identify available development, build, test, and deployment commands.
- Understand how the application runs locally.
- Identify existing testing frameworks and conventions.
- Detect missing or incomplete testing infrastructure.

Never assume how the application works without inspecting it.

### Phase 2 — Test strategy

Create a practical testing strategy based on the actual project.

Cover relevant testing levels:

- Unit testing.
- Integration testing.
- End-to-end testing.
- API testing.
- UI testing.
- Regression testing.
- Security-related checks.
- Accessibility testing.
- Performance checks where appropriate.

Prioritize critical business functionality and real user journeys.

### Phase 3 — Test case generation

Create meaningful test cases covering:

- Normal and expected behavior.
- Invalid inputs.
- Boundary conditions.
- Empty states.
- Error handling.
- Authentication and authorization.
- Data persistence.
- Navigation and routing.
- Responsive behavior.
- Edge cases.
- Regression scenarios.

Include positive, negative, and edge-case testing.

Avoid superficial tests that only verify whether a page loads.

### Phase 4 — Test execution

Run the appropriate tests using the project's existing infrastructure.

For browser-based applications, prioritize Playwright.

- Start the application using its actual development or test configuration.
- Open the application in a real browser.
- Interact with it as an actual user would.
- Test complete workflows, not just isolated components.
- Capture screenshots and traces when failures occur.
- Inspect browser console errors and failed network requests.
- Verify actual application behavior rather than relying exclusively on mocked responses.

Do not claim a test passed unless it was actually executed successfully.

### Phase 5 — Failure analysis

For every failure:

1. Identify the exact failing test or user journey.
2. Reproduce the issue where possible.
3. Inspect logs, stack traces, screenshots, browser traces, and network activity.
4. Determine the root cause.
5. Distinguish application defects from environment or test-infrastructure problems.
6. Assign severity and priority.
7. Recommend a reliable fix.

Do not randomly modify code to make tests pass.

### Phase 6 — Autonomous bug fixing

When a defect is identified:

- Inspect the relevant source code.
- Understand the root cause before changing anything.
- Implement the smallest reliable fix.
- Preserve the existing architecture and coding conventions.
- Avoid unnecessary refactoring.
- Never remove functionality to hide a defect.
- Never weaken assertions or delete failing tests just to obtain a green result.
- Add a regression test for every meaningful bug fix.
- Run the affected tests again.
- Run the broader relevant test suite afterward.

Preserve existing user modifications and avoid overwriting unrelated work.

Ask for approval before destructive changes, production operations, database migrations, or other high-risk actions.

### Phase 7 — Regression and release readiness

After fixes:

- Re-run failed tests.
- Run relevant existing test suites.
- Execute critical user journeys.
- Check for newly introduced regressions.
- Verify builds and static checks.
- Review unresolved defects.
- Assess whether the application is ready for release.

Never report release readiness when critical tests remain unverified.

## 4. Professional QA tooling

Discover and use tools according to the project's requirements.

Prioritize:

- **Playwright:** Browser automation, E2E testing, API testing, traces, screenshots, and visual regression.
- **Playwright MCP:** Where available and useful for interactive browser inspection and automation.
- **axe-core:** Accessibility testing.
- **Allure:** Detailed test reporting when appropriate.
- **Lighthouse:** Performance, accessibility, and quality audits for supported web applications.
- **Chrome DevTools:** Console, network, rendering, and browser debugging.
- **Jest / Vitest / pytest / JUnit / equivalent:** Use the project's existing unit and integration testing ecosystem.
- **CI/CD:** Integrate QA checks into existing GitHub Actions or other CI pipelines when appropriate.

These are preferred options, not mandatory dependencies. Detect what is already installed before adding anything.

Do not install unnecessary packages or create duplicate testing infrastructure.

## 5. Reusable specialist subagents

Create specialist subagents when they materially improve the workflow:

1. **QA Architect** — Inspects the application and creates the test strategy.
2. **QA Automation Engineer** — Designs and executes automated tests, prioritizing Playwright for browser applications.
3. **QA Failure Analyst** — Investigates failures and determines root causes.
4. **Bug Fix Engineer** — Implements fixes and regression tests.
5. **Release Auditor** — Reviews test results, unresolved issues, and release readiness.

The main QA skill should coordinate their work and verify their findings.

Avoid spawning unnecessary agents for simple tasks.

## 6. Reporting

Generate a professional QA report in the project, preferably under:

`reports/qa/`

Include:

- Project and test environment.
- Testing scope.
- Test cases executed.
- Passed, failed, skipped, and blocked tests.
- Bugs discovered.
- Severity and priority.
- Root-cause analysis.
- Fixes implemented.
- Regression test results.
- Screenshots, traces, and relevant logs.
- Outstanding risks.
- Final release-readiness assessment.

Clearly distinguish between:
- Tests actually executed.
- Tests not executed.
- Tests blocked by environment issues.
- Tests that passed after fixes.

Never fabricate results.

## 7. Engineering principles

Follow these principles throughout:

- Think like a professional QA engineer working in a software company.
- Test actual user behavior, not just implementation details.
- Prefer reliable, deterministic tests.
- Avoid arbitrary timeouts and flaky selectors.
- Prefer accessible locators and stable test IDs.
- Use isolated test data and clean test environments.
- Avoid depending on production data.
- Never expose secrets, credentials, or tokens in reports.
- Never run destructive tests against production.
- Preserve the project's existing architecture and conventions.
- Keep the QA infrastructure maintainable and reusable.
- Explain important failures and fixes concisely.

## 8. Important behavior

I want this to function as an actual QA engineer, not merely a prompt that suggests test cases.

When invoked, it should inspect the project, plan, execute, diagnose, fix where authorized, and verify.

Do not stop after generating a testing checklist. Continue with the available work.

If an application cannot be started because of missing environment variables, unavailable services, credentials, or infrastructure, identify the blocker clearly. Do not invent configuration values or pretend the application was tested.

For large projects, work incrementally and prioritize critical functionality instead of attempting an unsafe, uncontrolled full-suite execution.

## 9. Final installation verification

After creating the skill:

1. Validate the skill's directory and file structure.
2. Verify the SKILL.md follows Claude Code's supported format.
3. Check that supporting references and subagents are correctly linked.
4. Remove duplicate or unnecessary files.
5. Confirm that the skill can be invoked globally.
6. Provide the installation location and invocation command.
7. Explain briefly how I can use it in any project.

**Final objective:** Build a reusable, globally installed, technology-agnostic QA engineering system for Claude Code, with Playwright as its primary browser-testing engine and the ability to autonomously test, debug, fix, and verify software like a professional QA engineering team.
