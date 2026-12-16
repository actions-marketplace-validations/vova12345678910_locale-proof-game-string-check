# Locale Proof

**Catch missing game strings and broken placeholders.** Compare a source JSON file with one translation. Check keys, empty strings, token counts, types and array versus object changes.

[Try the free browser checker](https://locale-proof-game-localization.peakedart9.chatgpt.site/) · [Run the CLI](#run-locally) · [Use the GitHub Action](#github-action)

[![License: MIT](https://img.shields.io/badge/license-MIT-12654c.svg)](https://github.com/vova12345678910/locale-proof-game-string-check/blob/main/LICENSE)
[![Verify release fixtures](https://github.com/vova12345678910/locale-proof-game-string-check/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/vova12345678910/locale-proof-game-string-check/actions/workflows/verify.yml?query=branch%3Amain)

## Run locally

The CLI and Action are free under MIT. Use Node.js 18+ with no additional packages. The example deliberately exits 1. Your files stay on the machine running the check.

```bash
git clone --depth 1 https://github.com/vova12345678910/locale-proof-game-string-check.git
cd locale-proof-game-string-check
node check.cjs examples/en.json examples/fr.json
```

```text
Checked 2 source keys; 2 findings.
Finding {"key":"/menu","rule":"container","detail":"Keep arrays and objects distinct."}
Finding {"key":"/hud","rule":"placeholder","detail":"Expected [[\"{score}\"],[],[]], found [[\"{points}\"],[],[]]"}
```

The translation turns the menu array into an object and changes {score} to {points}. Restore the array and the original token to pass.

## Input and limits

Use UTF-8 JSON objects up to 16 MiB each inside the workspace. Paths use JSON Pointer escaping. The checker compares common brace tokens and printf formats, including sequential argument order. It does not interpret a full ICU grammar or judge translation quality.

## GitHub Action

Replace the failing example paths with your own checked-in files. This example follows main. Pin a reviewed commit SHA for reproducible runs.

```yaml
name: Locale Proof
on: [pull_request, workflow_dispatch]
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: vova12345678910/locale-proof-game-string-check@main
        with:
          source: examples/en.json
          translation: examples/fr.json
```

Exit 0 means the check passed. Exit 1 flags a finding. Exit 2 indicates an input or configuration error. Run the regression tests with `python3 -m unittest discover -s tests -v`.

## Optional Studio edition

Run a whole locale folder and export JSON and JUnit reports for your team’s CI jobs. [View a sample report](https://locale-proof-game-localization.peakedart9.chatgpt.site/sample-junit.xml).

<!-- studio-checkout -->
[**Locale Proof Studio · $19 one-time download · USDT BEP20**](https://developer-qa-checkout-counts.peakedart9.chatgpt.site/buy/locale-proof)
<!-- /studio-checkout -->
