# Testing

## What exists

There is no automated test in this repository: no test runner, no test files, no lint or format script, and CI runs no test (`.github/workflows/build.yml` installs and builds; `.github/workflows/validate.yml` runs the HACS validation). Verification is by type-check, build and manual use in Home Assistant.

## Commands

| Command | Use |
| --- | --- |
| `npm ci` | Install exactly the locked dependencies (CI does the same) |
| `npm run typecheck` | `tsc --noEmit` on `src/**/*.ts` and `vite.config.ts`; strict, unused locals and parameters are errors |
| `npm run build` | `vite build`; writes `dist/a-better-history-card.js` and cleans `dist/` |

## Manual check in Home Assistant

1. Build, then load `dist/a-better-history-card.js` as a dashboard resource (type `module`) in a development Home Assistant, and clear the browser cache.
2. Exercise the changed behaviour in both cards where it applies: inline card, button card and its dialog (also fullscreen), card editor (all tabs, entities tab with the picker, preview), dashboard-card export dialog.
3. Check a narrow (mobile) layout, a dark theme, and a language other than English for any new text.
4. A configuration round trip: edit in the editor, open the YAML, reload; options must survive unchanged (`decimals: 0`, `group`, `attribute_units`).
5. The browser console shows no error from the card.

## If tests are added

- The pure functions of `src/data/` are the natural unit-test target: `normalizeConfig`, `buildBetterHistoryConfig` (color normalization, `group` versus `scale_group`), `sourceToSeriesConfig`, `isUsableRuntimeConfigSnapshot`, `buildExportCardConfig` (default compaction, imported data refusal), `serializeCardConfig`.
- Adding a runner changes `package.json` and the lockfile: ask first (`AGENTS.md`), and update this file and `workflows/develop.md`.
