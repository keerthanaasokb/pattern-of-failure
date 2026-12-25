# Pattern of Failure
> Your failures are data. Learn to read them.

A React app that records attempts, detects recurring failure patterns with a transparent rule-based engine, and turns them into improvement experiments.

## Features
- Multi-step recording with drafts; searchable journal
- Dashboard and reports built from your own data
- Rule-based pattern detection with visible evidence and confidence
- 5 Whys cause tree, improvement experiments
- CSV, JSON and print-to-PDF export
- Data stays in your browser (localStorage)

## Run on Windows 11 with VS Code
1. Install Node.js LTS and VS Code.
2. Open this folder in VS Code, then open Terminal → New Terminal.
```bash
npm.cmd install
npm.cmd test
npm.cmd run dev
```
3. Open the address shown in the terminal.

## How detection works
A failed attempt matches a theme if you selected a related category (user-reported) or its text contains a related phrase (inferred).
- 2 matches: low-confidence observation
- 3 or more: recurring (medium confidence)
- 5 or more across 2+ projects: high confidence

Matching is keyword-based. It does not understand negation or context, and it is not a diagnosis or proof of cause.

## Improvement score
50 + (success rate of the newer half of attempts − success rate of the older half) / 2. Needs at least 6 attempts.

