#!/usr/bin/env node
// Read-only look at a project: stack, commands, test tooling, CI triggers, environment variable NAMES.
// Usage: recon.mjs [folder]
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { basename, extname, join, relative, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? '.')
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', 'out', 'release', 'target', 'vendor', '.venv', 'venv', '__pycache__', '.next', '.nuxt', 'coverage', 'bin', 'obj', 'Pods', '.gradle', '.idea', 'test-results', 'playwright-report'])
const LIMIT = 20000
const git = (...args) => {
  try {
    return execFileSync('git', ['-c', 'core.quotepath=off', ...args], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).trim()
  } catch {
    return ''
  }
}
const read = (f) => {
  try {
    return readFileSync(join(root, f), 'utf8')
  } catch {
    return ''
  }
}

// Git knows what is ignored; walk the folders only without it.
let files = git('ls-files', '-co', '--exclude-standard').split('\n').filter(Boolean)
if (!files.length) {
  const walk = (dir) => {
    let entries = []
    try {
      entries = readdirSync(dir, { withFileTypes: true })
    } catch {
      return // not ours to read
    }
    for (const e of entries) {
      if (files.length >= LIMIT) return
      if (!e.isDirectory()) files.push(relative(root, join(dir, e.name)).replaceAll('\\', '/'))
      else if (!SKIP.has(e.name)) walk(join(dir, e.name))
    }
  }
  walk(root)
}
const find = (re) => files.filter((f) => re.test(f))
const out = (title, value) => {
  const text = Array.isArray(value) ? value.join('\n  ') : value
  if (text) console.log(`${title}:\n  ${text}\n`)
}
const list = (items, max = 12) => (items.length > max ? [...items.slice(0, max), `... and ${items.length - max} more`] : items)

out('Project', `${basename(root)} (${files.length} files)`)
const branch = git('rev-parse', '--abbrev-ref', 'HEAD')
if (branch) out('Git', `${branch} at ${git('rev-parse', '--short', 'HEAD')}; ${git('status', '--porcelain').split('\n').filter(Boolean).length} uncommitted change(s)`)

const LANG = { '.ts': 'TypeScript', '.tsx': 'TypeScript', '.js': 'JavaScript', '.jsx': 'JavaScript', '.mjs': 'JavaScript', '.py': 'Python', '.java': 'Java', '.kt': 'Kotlin', '.cs': 'C#', '.go': 'Go', '.rs': 'Rust', '.rb': 'Ruby', '.php': 'PHP', '.swift': 'Swift', '.dart': 'Dart', '.cpp': 'C++', '.cc': 'C++', '.c': 'C', '.vue': 'Vue', '.svelte': 'Svelte', '.ex': 'Elixir', '.scala': 'Scala' }
const langs = {}
for (const f of files) if (LANG[extname(f)]) langs[LANG[extname(f)]] = (langs[LANG[extname(f)]] ?? 0) + 1
out('Languages', Object.entries(langs).sort((a, b) => b[1] - a[1]).map(([l, n]) => `${l}: ${n} files`))
out('Manifests and lockfiles', list(find(/(^|\/)(package(-lock)?\.json|pnpm-lock\.yaml|pnpm-workspace\.yaml|yarn\.lock|bun\.lockb?|deno\.jsonc?|pyproject\.toml|requirements[^/]*\.txt|Pipfile|poetry\.lock|uv\.lock|pom\.xml|build\.gradle(\.kts)?|[^/]+\.(sln|csproj)|go\.mod|Cargo\.toml|Gemfile|composer\.json|Package\.swift|pubspec\.yaml|CMakeLists\.txt|mix\.exs|Makefile|justfile|Taskfile\.yml)$/)))

const kinds = new Set()
const tools = new Set()
const KIND = [
  [/^electron$/, 'desktop (Electron)'],
  [/^@tauri-apps\//, 'desktop (Tauri)'],
  [/^(react-native|expo)$/, 'mobile (React Native)'],
  [/^(next|nuxt|@remix-run\/.*|astro|@sveltejs\/kit|gatsby)$/, 'web application'],
  [/^(react|vue|svelte|@angular\/core|solid-js|preact)$/, 'browser interface'],
  [/^(express|fastify|koa|hono|@nestjs\/core)$/, 'HTTP service (Node)'],
]
const TOOL = /^(@playwright\/test|playwright|cypress|webdriverio|@wdio\/cli|puppeteer|vitest|jest|mocha|ava|@testing-library\/.*|supertest|msw|detox|@axe-core\/.*|lighthouse|@lhci\/cli|allure-.*|eslint|@biomejs\/biome|typescript|storybook)$/
for (const f of find(/(^|\/)package\.json$/).slice(0, 15)) {
  let p
  try {
    p = JSON.parse(read(f))
  } catch {
    out('Unreadable', f)
    continue
  }
  for (const [d, version] of Object.entries({ ...p.dependencies, ...p.devDependencies })) {
    for (const [re, kind] of KIND) if (re.test(d)) kinds.add(kind)
    if (TOOL.test(d)) tools.add(`${d} ${version}`)
  }
  if (p.bin) kinds.add('command line (Node)')
  if (p.scripts) out(`Scripts in ${f}`, Object.entries(p.scripts).map(([k, v]) => `${k}: ${v}`))
}
const manifests = find(/(^|\/)(pyproject\.toml|requirements[^/]*\.txt|Pipfile|pom\.xml|build\.gradle(\.kts)?|[^/]+\.csproj|go\.mod|Cargo\.toml|Gemfile|composer\.json|pubspec\.yaml)$/).slice(0, 40).map(read).join('\n')
const KIND_TEXT = [
  [/\b(django|flask|fastapi|starlette)\b/i, 'web service (Python)'],
  [/spring-boot/i, 'web service (Spring)'],
  [/Microsoft\.NET\.Sdk\.Web/i, 'web service (ASP.NET)'],
  [/UseWPF|UseWindowsForms|Avalonia/i, 'desktop (.NET)'],
  [/gin-gonic|labstack\/echo|gofiber/i, 'web service (Go)'],
  [/\b(axum|actix-web|rocket)\b/i, 'web service (Rust)'],
  [/\brails\b/i, 'web application (Rails)'],
  [/laravel\//i, 'web application (Laravel)'],
  [/\bflutter:/i, 'mobile or desktop (Flutter)'],
  [/com\.android\.application/i, 'mobile (Android)'],
  [/\b(click|typer|clap|cobra)\b/i, 'command line'],
]
const TOOL_TEXT = [[/\bpytest\b/i, 'pytest'], [/pytest-playwright/i, 'pytest-playwright'], [/junit/i, 'JUnit'], [/xunit|nunit|mstest/i, '.NET test framework'], [/\brspec\b/i, 'RSpec'], [/phpunit|pestphp/i, 'PHPUnit or Pest'], [/testcontainers/i, 'Testcontainers']]
for (const [re, kind] of KIND_TEXT) if (re.test(manifests)) kinds.add(kind)
for (const [re, tool] of TOOL_TEXT) if (re.test(manifests)) tools.add(tool)
if (!kinds.size && find(/\.html?$/).length) kinds.add('static web pages')
out('Looks like', kinds.size ? [...kinds] : 'not recognised: read the entry points')
out('Test and quality tools', tools.size ? [...tools] : 'none found')
out('Test configuration', list(find(/(^|\/)((playwright|vitest|jest|cypress|karma|wdio)[.\w-]*\.(config|conf)\.[cm]?[jt]s|cypress\.json|pytest\.ini|tox\.ini|conftest\.py|phpunit\.xml(\.dist)?|\.rspec)$/)))
const tests = find(/(\.(test|spec)\.[cm]?[jt]sx?$|(^|\/)test_[^/]+\.py$|_test\.(go|py|dart|exs)$|(Test|Tests|Spec)\.(java|kt|cs|swift|scala)$|_spec\.rb$|Test\.php$)/)
out(`Test files (${tests.length})`, tests.length ? list(tests) : 'none found')
out('Read these', list(find(/(^|\/)(README|CLAUDE|AGENTS|CONTRIBUTING|CONTEXT|ARCHITECTURE|SECURITY)[^/]*\.(md|txt|rst)$/i)))
out('Containers', list(find(/(^|\/)(Dockerfile[^/]*|(docker-)?compose[^/]*\.ya?ml)$/)))

for (const f of find(/^(\.github\/workflows\/.*\.ya?ml|\.gitlab-ci\.yml|azure-pipelines\.yml|Jenkinsfile|\.circleci\/config\.yml)$/).slice(0, 20)) {
  const on = /^on:[^\n]*\n(?:[ \t]+[^\n]*\n|\r?\n)*/m.exec(read(f))
  out(`CI: ${f}`, on ? on[0].trimEnd().split(/\r?\n/).slice(0, 12) : 'read it to see what starts it')
}

// Names only, from the example files. Real .env files are never opened.
const EXAMPLE = /(^|\/)\.env\.(example|sample|template|dist)$/
const names = new Set(find(EXAMPLE).flatMap((f) => [...read(f).matchAll(/^\s*(?:export\s+)?([A-Za-z_]\w*)\s*=/gm)].map((m) => m[1])))
out('Environment variables expected (names)', list([...names], 40))
let top = []
try {
  top = readdirSync(root)
} catch {
  out('Error', `cannot read ${root}`)
  process.exitCode = 1
}
out('Environment files present (not opened)', top.filter((n) => /^\.env/.test(n) && !EXAMPLE.test(n)))

const known = new Set(files)
const hot = {}
for (const f of git('log', '-n', '200', '--name-only', '--format=').split('\n')) if (known.has(f)) hot[f] = (hot[f] ?? 0) + 1
out('Most changed lately', Object.entries(hot).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([f, n]) => `${n}x ${f}`))
