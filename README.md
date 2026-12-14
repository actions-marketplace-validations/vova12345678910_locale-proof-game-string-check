# Locale Proof Game String Check

<!-- studio-checkout -->
[![Buy Studio Edition ($39) — Instant Download](https://img.shields.io/badge/Buy%20Studio%20Edition%20%C2%B7%20%2439-Instant%20Download-086149?style=for-the-badge)](https://app.lava.top/products/07777724-8cd8-4059-9c74-f0b96ce79dcd)

**Locale Proof Studio** · Before the next build, scan a folder for missing keys and broken placeholders. Export JUnit for CI. [Try the free browser checker](https://locale-proof-game-localization.peakedart9.chatgpt.site/)
<!-- /studio-checkout -->

[![License: MIT](https://img.shields.io/badge/license-MIT-12654c.svg)](https://github.com/vova12345678910/locale-proof-game-string-check/blob/main/LICENSE)
Free checker and CLI under MIT. Paid downloads are licensed separately.

Catch missing game strings before a build. The free Action compares two JSON catalogs for changed placeholders, missing keys and empty translations.


**Paid edition** — Check a folder of locales in one run and export JSON and JUnit findings for CI.

```text
Before  [exit 1]  Checked 1 source keys; 1 findings.
After   [exit 0]  Checked 1 source keys; 0 findings.
```

Replace {points} in the translation with the source placeholder {score}.

**Median 38.35 ms · p95 52.42 ms** · First output line shown for each run. 40 local processes on macOS ARM64, Node v24.22.3, corrected fixture, one warm-up. Includes process startup. Nearest-rank p95 is the 38th sorted duration. These timings describe this small check only.

[![Verify release fixtures](https://github.com/vova12345678910/locale-proof-game-string-check/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/vova12345678910/locale-proof-game-string-check/actions/workflows/verify.yml?query=branch%3Amain)

## Reproduce the result

Run in a fresh clone using Bash. The example creates or replaces the named fixture files. The first check intentionally exits 1.

```bash
printf '%s' '{"hud":{"score":"Score {score}"}}' > en.json
printf '%s' '{"hud":{"score":"Points {points}"}}' > fr.json
LOCALE_SOURCE=en.json LOCALE_TARGET=fr.json node check.cjs
printf '%s' '{"hud":{"score":"Points {score}"}}' > fr.json
LOCALE_SOURCE=en.json LOCALE_TARGET=fr.json node check.cjs
```

## Run the free check in CI

Save as `.github/workflows/release-check.yml`. Commit your input files or adjust the paths to your own checked-out data.

```yaml
name: Release check
on: [pull_request, workflow_dispatch]
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: vova12345678910/locale-proof-game-string-check@407b2975c2792f61c6cd4188d372e201ac274562
        with:
          source: 'en.json'
          translation: 'fr.json'
```

## What the paid report adds

The Studio fixture reports a placeholder mismatch at /hud/score and an empty /hud/pause label. The JUnit file identifies the failed checks in CI.

**Illustrative cost calculation** — If a folder check saves five minutes per language across eight languages at $60 per hour, the avoided review time is worth $40.

## File format and limitations

Compare two JSON game locales during a build. Detect missing or extra keys, empty translations, leaf type changes and mismatched brace or printf placeholders. The files stay on the runner. Requires Bash and Node.js 18 or later. ICU plural expressions are outside the supported grammar.

A clean comparison exits with status 0. Findings exit with status 1. Invalid inputs exit with status 2.

## Reproduce a localization failure in your engine

Each guide includes a broken fixture, a corrected fixture and a standalone check. Use the guide that matches your export format. The Action above takes two JSON catalogs.

- **Unity** — [JSON entry arrays](https://locale-proof-game-localization.peakedart9.chatgpt.site/unity-jsonutility-entry-array/) · [CSV entry IDs](https://locale-proof-game-localization.peakedart9.chatgpt.site/unity-csv-entry-id-drift/) · [Smart String selectors](https://locale-proof-game-localization.peakedart9.chatgpt.site/unity-smart-string-named-selector/)
- **Unreal Engine** — [String Table keys](https://locale-proof-game-localization.peakedart9.chatgpt.site/unreal-string-table-key-removal/) · [Numbered FText arguments](https://locale-proof-game-localization.peakedart9.chatgpt.site/unreal-ftext-numbered-format/)
- **Godot** — [CSV translation contexts](https://locale-proof-game-localization.peakedart9.chatgpt.site/godot-csv-empty-context-translation/) · [GDScript percent formatting](https://locale-proof-game-localization.peakedart9.chatgpt.site/godot-gdscript-percent-format/)
- **Ren’Py** — [Interpolation conversions](https://locale-proof-game-localization.peakedart9.chatgpt.site/renpy-interpolation-conversion/) · [Menu contexts](https://locale-proof-game-localization.peakedart9.chatgpt.site/renpy-menu-context-disambiguation/)
- **RPG Maker MZ** — [Show Text variables](https://locale-proof-game-localization.peakedart9.chatgpt.site/rpg-maker-mz-show-text-variables/) · [Battle term arguments](https://locale-proof-game-localization.peakedart9.chatgpt.site/rpg-maker-mz-battle-term-arguments/)

## Batch QA for a studio release

Review the [sample JSON findings](https://locale-proof-game-localization.peakedart9.chatgpt.site/sample-report.json) or [sample JUnit report](https://locale-proof-game-localization.peakedart9.chatgpt.site/sample-junit.xml) from the paid runner.

**Included sample guarantee.** With Node.js 18 or later, the Studio batch runner reports a placeholder mismatch at `/hud/score` and an empty label at `/hud/pause` in the included French fixture. It exits 1 and writes JSON and JUnit reports.

[Locale Proof Studio](https://app.lava.top/products/07777724-8cd8-4059-9c74-f0b96ce79dcd) includes offline browser checks, a batch runner and JSON and JUnit reports for one studio. The perpetual internal-use team license costs $39.
