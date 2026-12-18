#!/usr/bin/env node
// Counts for the report, from the runners' own files: Playwright JSON, Jest or Vitest JSON, JUnit XML.
// Usage: results.mjs <file> [file...]   Exit 1 when anything failed, nothing ran, or a file cannot be read.
import { readFileSync } from 'node:fs'

function count(text) {
  const n = { passed: 0, failed: 0, flaky: 0, skipped: 0, bad: [] }
  const fail = (name) => (n.failed++, n.bad.push(name))
  if (text.trimStart().startsWith('<')) {
    if (!/<testsuites?\b/.test(text)) throw new Error('not a JUnit file')
    // Every <testcase>, so nested suites are not counted twice.
    for (const [, attrs, , body = ''] of text.matchAll(/<testcase\b((?:[^>"]|"[^"]*")*?)(\/>|>([\s\S]*?)<\/testcase>)/g)) {
      if (/<(failure|error)\b/.test(body)) fail(/\bname="([^"]*)"/.exec(attrs)?.[1] ?? 'unnamed')
      else if (/<skipped\b/.test(body)) n.skipped++
      else n.passed++
    }
    return n
  }
  const json = JSON.parse(text)
  if (Array.isArray(json.testResults)) {
    for (const file of json.testResults) {
      const tests = file.assertionResults ?? []
      if (file.status === 'failed' && !tests.length) fail(`${file.name} did not run`)
      for (const t of tests) {
        if (t.status === 'passed') n.passed++
        else if (t.status === 'failed') fail(t.fullName)
        else n.skipped++
      }
    }
    return n
  }
  if (Array.isArray(json.suites)) {
    const walk = (suite, path) => {
      for (const s of suite.suites ?? []) walk(s, [...path, s.title])
      for (const spec of suite.specs ?? [])
        for (const t of spec.tests) {
          if (t.status === 'expected') n.passed++
          else if (t.status === 'flaky') n.flaky++
          else if (t.status === 'skipped') n.skipped++
          else fail([...path, spec.title].join(' > '))
        }
    }
    for (const s of json.suites) walk(s, [s.title])
    for (const e of json.errors ?? []) fail(`run error: ${e.message?.split('\n')[0]}`)
    return n
  }
  throw new Error('not a Playwright, Jest, Vitest or JUnit result')
}

const files = process.argv.slice(2)
if (!files.length) {
  console.error('Usage: results.mjs <file> [file...]')
  process.exit(2)
}
const failed = []
console.log('| File | Passed | Failed | Flaky | Skipped |\n|---|---|---|---|---|')
for (const f of files) {
  try {
    const n = count(readFileSync(f, 'utf8').replace(/^\uFEFF/, ''))
    console.log(`| ${f} | ${n.passed} | ${n.failed} | ${n.flaky} | ${n.skipped} |`)
    failed.push(...n.bad)
    if (!(n.passed + n.failed + n.flaky)) failed.push(`${f}: no test ran`)
  } catch (e) {
    console.log(`| ${f} | unreadable | | | |`)
    failed.push(`${f}: ${e.message}`)
  }
}
if (failed.length) {
  console.log(`\nFailed:\n${failed.map((x) => `- ${x}`).join('\n')}`)
  process.exitCode = 1
}
