# Testing without a browser

Use the project's own runner first. The tools below are options, not requirements.

| Kind | How to test it | Options |
|---|---|---|
| HTTP, GraphQL, gRPC | Start the service with a test database. Status, body, contract, permissions, repeated and simultaneous requests | the project's runner with an HTTP client, Playwright `request`, Supertest, httpx, REST Assured |
| Service, job, queue | Run against throwaway dependencies. Repeat delivery, wrong order, crash in the middle | Testcontainers, Docker Compose, fakes the project already has |
| Database | Migrate from empty **and** from a copy of old data. Constraints, rollback, integrity check | the project's migration tool on a scratch database |
| Command line | Run the built program. Exit code, stdout and stderr, files written, bad flags, piped input, spaces in paths | the runner with a subprocess, bats, Pester |
| Electron, Tauri, web views | As a browser application | Playwright for Electron; WebDriver for Tauri |
| Native desktop | Logic below the screen first, then a few journeys through accessibility names | FlaUI or Appium (Windows), XCUITest (macOS), dogtail (Linux) |
| Mobile | Logic first, then journeys on an emulator | Maestro, Detox, Espresso, XCUITest, `flutter test`, Appium |
| Library, SDK | The public interface as a user of it; every supported version | the runner, property tests for parsers and encoders |
| Data or ML pipeline | Schema, counts in and out, the same run twice, known samples | pytest, the project's validation tool |
| Game, graphics | Rules without drawing, then fixed-seed replays and screenshots | the engine's own test runner |
| Infrastructure | Validate and plan only; never apply | the tool's validate, lint and plan |

## Unit runners by ecosystem

JavaScript: Vitest, Jest, node:test. Python: pytest, unittest. Java and Kotlin: JUnit through Maven or Gradle. .NET:
`dotnet test`. Go: `go test ./...` (with `-race`). Rust: `cargo test`. Ruby: RSpec, Minitest. PHP: PHPUnit, Pest. Swift:
`swift test`. C and C++: CTest, GoogleTest. Dart: `dart test`.

With no runner at all, take the one that is standard for the language, and begin with one test of the riskiest rule.
