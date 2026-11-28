# Project

## What it is

Two Home Assistant Lovelace custom cards plus their visual editors, shipped as one browser bundle (`dist/a-better-history-card.js`).

| Card type | Element | Class | Role |
| --- | --- | --- | --- |
| `custom:a-better-history-card` | `a-better-history-card` | `src/cards/a-better-history-card.ts::ABetterHistoryCard` | Inline history graph in the dashboard grid |
| `custom:a-better-history-button-card` | `a-better-history-button-card` | `src/cards/a-better-history-button-card.ts::ABetterHistoryButtonCard` | Button that opens the same graph in a dialog |

Both are thin: the chart, data fetching, series picker and tools panel are the `@kipk/ha-better-history` library; the cards map their YAML to its config (`src/data/build-better-history-config.ts`), add a header/toolbar, a dialog and an editor.

## Related repositories

| Repository | Relation |
| --- | --- |
| `ha-better-history` | The library, published on npm as `@kipk/ha-better-history`. History/chart/picker behaviour is fixed there, then released, then consumed here. |
| `load-ha-components` | Helper published as `@kipk/load-ha-components`: loads Home Assistant frontend components that are not registered yet (`src/ha/load-components.ts`). |

## Stack and tooling

- TypeScript (strict, `noUnusedLocals`, `noUnusedParameters`), Lit 3 with `experimentalDecorators` on but decorators unused in this repository (`static properties`), Vite library build (single ES module), `yaml` for the export dialog. Versions: `package.json`.
- Node 24 in CI. Scripts: `npm run build` (`vite build`), `npm run typecheck` (`tsc --noEmit`). No test runner, no linter, no formatter configured.
- `.npmrc` sets `tag-version-prefix=""`: `npm version` creates tags without a `v` (`0.4.1`, not `v0.4.1`).

## Distribution

- HACS plugin repository (`hacs.json`: `filename` is the bundle, `homeassistant` is the minimum Home Assistant version) and the Home Assistant Marketplace; users can also copy the bundle manually.
- `dist/a-better-history-card.js` is committed. The release workflow builds its own copy and attaches it to a draft GitHub release (`workflows/release.md`).

## Conventions

- Config keys are snake_case in YAML and in `src/types/config.ts`; the library uses camelCase, converted only in `src/data/build-better-history-config.ts` and (back) in `src/data/build-export-card-config.ts`.
- Element tags and card types live in `src/const.ts`; private elements use the `abh-` prefix and a `abh-*-closed` event name for closing.
- UI strings: dotted keys in `src/translations/<lang>.json` (`common.*`, `card.*`, `dialog.*`, `export_dialog.*`, `editor.field.<option>`, `editor.tab.*`, `editor.option.*`, `editor.series.*`, `editor.date_range`), read with `src/localize/localize.ts::localize`.
- Documentation: `README.md` (English) and `README.fr.md` (French), plus `CHANGELOG.md` for release notes (`workflows/docs-i18n.md`).
- Agent profiles are `history-card-*` (`workflows/delegation.md`).
