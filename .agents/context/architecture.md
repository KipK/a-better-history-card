# Architecture

## Layout

| Path | Role |
| --- | --- |
| `src/index.ts` | Bundle entry: `defineHaBetterHistory(HISTORY_TAG)`, defines both cards, imports both editors, registers both in `window.customCards` (removing earlier entries of the same type first) |
| `src/const.ts` | Card types, element tags, display name |
| `src/types/config.ts` | `ABetterHistoryCardConfig`, `CardSeriesConfig`: the YAML contract |
| `src/types/ha.ts` | Minimal local Home Assistant types (nothing is imported from Home Assistant) and the `window.customCards` declaration |
| `src/data/` | Pure functions: config defaults, mapping to the library, picker-to-series, export projection, YAML serialization |
| `src/cards/` | The two Lovelace cards |
| `src/components/` | Private dialogs: `abh-history-dialog`, `abh-card-export-dialog` |
| `src/editors/` | Visual editors: shared `BaseCardEditor`, two concrete editors, series list and series item editors |
| `src/ha/load-components.ts` | Lazy loading of Home Assistant UI components with retry |
| `src/localize/localize.ts`, `src/translations/` | UI translations |
| `vite.config.ts` | Library build: entry `src/index.ts`, one ES file in `dist/` |
| `.github/workflows/` | build on every push, tag to draft release, HACS validation |

## Runtime flow

```
YAML --setConfig--> normalizeConfig() --> this._config
  --> cachedBetterHistoryConfig() / buildBetterHistoryConfig() --> <a-better-history-card-history .config=...>
```

- `src/data/normalize-config.ts::normalizeConfig` spreads the defaults under the user config and returns a new object. Cards and editors both call it in `setConfig`, so the editor shows the defaults the card uses.
- `src/data/build-better-history-config.ts::buildBetterHistoryConfig` maps card options to `BetterHistoryConfig` (series, range, display flags, title, line mode). Only defined options are copied. Series colors go through `normalizeSeriesColor`; `scale_group` is read as a legacy alias of `group`.
- `cachedBetterHistoryConfig` memoizes the result on the identity of the config object and the `skipTitle` flag, so a `hass` update does not hand the library a new `config`. Callers must pass a stable config object.
- The element rendered is the private tag `HISTORY_TAG` (`a-better-history-card-history`), defined once in `src/index.ts`. It receives `hass`, `config`, `language`, `toolsOpen`, `showControls` and emits `graph-visibility-changed` (and `picker-overlay-changed` in the dialog).
- Title: the inline card draws its own header (title plus buttons) and passes `skipTitle` when a title is set; the dialog shows the title in its header and also skips it.

## Cards

- Inline card (`ABetterHistoryCard`): `<ha-card>` always wraps the content. Header buttons: dashboard-card export (`show_card_export_button`, on by default), tools (`show_tools_button`), controls chevron (`show_controls_toggle`, shown only with a date or entity picker), fullscreen (`show_fullscreen_button`, opens `abh-history-dialog`). Buttons that act on the graph are disabled while `_graphVisible` is false, or unknown with no configured targets.
- `show_controls` is the initial chevron state read in `setConfig`; `_controlsVisible` is the live state and never writes back. The dialog starts with controls visible.
- Button card (`ABetterHistoryButtonCard`): a clickable `<ha-card>` plus `abh-history-dialog`; `button_*` options style it.
- `getStubConfig` adds a fallback entity with `_store_preview: true` so the card picker shows a graph; the editor strips it (`BaseCardEditor::_withoutStorePreview`) and re-emits the config.
- Grid: inline `getGridOptions` returns `rows: "auto"`; `getCardSize` follows `grid_options.rows`.
- `preview` (set by Home Assistant in the editor preview): `_displayConfig` forces `show_entity_picker: false` and memoizes the derived config.

## Dialogs

- `src/components/history-dialog.ts::HistoryDialog` wraps `ha-dialog`; it renders the history element only while open. It guards against closing when the click that closed the library picker overlay reaches the dialog (`_onDocPointerDown`, `_suppressNextClose`, a 1 s timer). It emits `abh-dialog-closed`, never `dialog-closed`.
- `src/components/card-export-dialog.ts::CardExportDialog`: shows YAML for an inline or a button card built from a frozen runtime snapshot. Owners (`ABetterHistoryCard`, `HistoryDialog`) read `getRuntimeConfigSnapshot()` from the history element once, validate it with `isUsableRuntimeConfigSnapshot`, and pass `snapshot` or an `error` (`missing_snapshot`, `incompatible_component`). Imported data cannot be exported. It emits `abh-card-export-dialog-closed`.
- Export pipeline: `src/data/build-export-card-config.ts::buildExportCardConfig` (snapshot series and range, then `SHARED_FIELDS` and `BUTTON_FIELDS` copied from the base config, then `compactDefaults` drops values equal to `normalizeConfig` defaults) then `src/data/serialize-card-config.ts::serializeCardConfig`.

## Editors

- `src/editors/base-card-editor.ts::BaseCardEditor`: tab bar plus one `ha-form` per tab; subclasses give `_tabs()` and `_schema(tab)`. The Tools tab exists only when `show_tools_button` is set; the button editor adds a `button` tab and hides `title_color`.
- Label of any form field: translation key `editor.field.<schema name>`.
- Dedicated controls outside `ha-form`: entities tab (`abh-series-list-editor`), date range (`ha-date-range-picker`, absolute `start_date`/`end_date` stored as ISO strings), hours (local draft string `_hoursDraft`), color pickers (`COLOR_FIELD_NAMES`), line width.
- `src/editors/series-list-editor.ts::SeriesListEditor`: library picker `abh-series-picker` (with `.browserHistory=${false}`) adds series through `sourceToSeriesConfig`; panels are draggable and collapsed. `src/editors/series-item-editor.ts::SeriesItemEditor`: one `ha-form` per series; manual scale fields come from the schema built in Lit, not from `ha-form` conditions; `decimals` is dropped unless an integer 0 to 20, and `multiplier` unless finite and non-zero (`src/data/multiplier.ts::validMultiplier`, also applied by the mapping and the export projection).
- Both editors emit `config-changed` (bubbles, composed) with the full config.

## Where do I change X

| Change | Files |
| --- | --- |
| New card option | `src/types/config.ts`; default in `src/data/normalize-config.ts` if any; mapping in `src/data/build-better-history-config.ts` (or the card rendering); editor schema in `src/editors/base-card-editor.ts`; `editor.field.<name>` in all `src/translations/*.json`; export lists in `src/data/build-export-card-config.ts` (`SHARED_FIELDS` / `BUTTON_FIELDS`); both READMEs |
| New per-series option | `CardSeriesConfig`; `mapSeries` in both `build-better-history-config.ts` and `build-export-card-config.ts`; `src/editors/series-item-editor.ts` schema; translations; READMEs |
| New editor tab | `_tabs()` and `_schema()` of the concrete editors, `editor.tab.<id>` translations |
| Header or toolbar button | `ABetterHistoryCard::_renderHeader` and the `headerActionItems` block of `HistoryDialog::render` (keep both in step), `card.label.*` translations |
| Dialog behaviour | `src/components/history-dialog.ts` |
| Card picker text | `window.customCards` entries in `src/index.ts` |
| Translation helper behaviour | `src/localize/localize.ts` (supported languages set, `HA_KEYS` mapping to Home Assistant's own strings) |
| History or chart behaviour | the `ha-better-history` library, not this repository |

## Large files

`src/editors/base-card-editor.ts` (about 570 lines), `src/cards/a-better-history-card.ts` (about 390), `src/components/history-dialog.ts` and `src/components/card-export-dialog.ts` (about 300 each): grep for the method, do not read whole.
