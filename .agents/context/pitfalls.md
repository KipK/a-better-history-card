# Pitfalls

Durable traps that cost time and will bite again. One bullet each, by theme. Remove a bullet when the code no longer has the trap.

## Dependency and build

- `@kipk/ha-better-history` must resolve from npm in `package.json` and `package-lock.json`: CI runs `npm ci` on this repository alone. A local `npm link` (or a lockfile entry pointing to a sibling folder) breaks `npm ci` and `npm ls`; regenerate the lockfile from a clean registry install if linking polluted it. A card change that needs new library behaviour waits for the library release.
- `npm run build` does not type-check (Vite strips types); only `npm run typecheck` does. CI runs the build only, so a type error can reach `master` unseen.
- `dist/a-better-history-card.js` is committed and `vite build` empties `dist/`. A bundle built against a linked, unreleased library differs from the published one: rebuild from the registry version before committing `dist/`.
- Reactive properties are declared with `static properties`, and `tsconfig.json` sets `useDefineForClassFields: false` so that class fields do not shadow Lit's accessors. Keep both together.

## Library wiring

- Never render the shared `ha-better-history` tag. The bundle defines its own `HISTORY_TAG` so that two cards bundling different library versions do not collide; every template and `querySelector` uses `a-better-history-card-history`.
- `cachedBetterHistoryConfig` compares config objects by identity. Building a new object in `render` (a spread, a derived config) hands the library a new `config` on every `hass` update. `ABetterHistoryCard::_displayConfig` memoizes its derived config for this reason.
- The library receives only options that are not `undefined`; `buildBetterHistoryConfig` leaves unset options out so the library defaults apply. Adding a default in `normalizeConfig` changes what the library receives and what the export drops.
- Series colors are normalized in `buildBetterHistoryConfig` (`normalizeSeriesColor`): a value rejected by `CSS.supports` is compacted (`light blue` becomes `lightblue`) or dropped, so the library never receives an invalid color. Home Assistant picker theme ids (`blue`, `deep-orange`) become `var(--<id>-color, <fallback>)`.
- `group` is the public series field; `scale_group` is still read (`group ?? scale_group`) but must not be written. The editor deletes `scale_group` once `group` is set.
- Inline card: the library host needs `--better-history-min-height: 0px` and `--better-history-surface-overflow-y: hidden` so a short grid row shrinks the graph instead of adding an inner scrollbar.

## Editor

- `ha-form` cannot edit a `Record<string, string>`: `attribute_units` round-trips as a JSON string (`_getFormData` / `_valueChanged`); invalid JSON deletes the field.
- A numeric field that must be clearable while typing uses a local draft (`_hoursDraft`), not `ha-form`: a `ha-form` number selector restores the default mid-edit.
- `ha-form` conditional schemas do not react at once to a sibling field inside the nested series form; `SeriesItemEditor::_schema` builds the schema in Lit (manual scale bounds, point radius).
- Render `abh-series-picker` in the editor with `.browserHistory=${false}`: its history push/back trips Home Assistant's editor navigation and unsaved-changes guard.
- In the card editor dialog the card preview is positioned and paints over editor overlays; `.picker-section` in `SeriesListEditor` keeps `z-index: 2` and the picker uses `--better-history-min-height: 0px`. Do not give the picker a fixed `max-height`: its content grows with chips.
- The preview must not show its own entity picker (`preview` property): selections made there are never saved to the card configuration.
- `getStubConfig` may add an entity only with `_store_preview: true`; `BaseCardEditor` must strip both `_store_preview` and `entities` at once, or a new empty card keeps the fallback entity.
- Home Assistant components used by the editor (`ha-form`, `ha-color-picker`, `ha-date-range-picker`, ...) may not be registered yet. `ensureHaComponents` and `ensureDateRangePicker` reject on failure and reset so a later call retries; call sites must catch the promise (`.catch(() => undefined)`), and `ha-date-range-picker` is loaded through `@kipk/load-ha-components` (its `history` strategy), not by copying Home Assistant's panel routing.
- `cssColor` exists five times in two variants: the cards and `build-better-history-config.ts` map a bare name to `var(--<name>-color, <name>)`; the editors only trim strings and turn RGB arrays into `rgb()` (what gets stored). They are not interchangeable: do not merge them.

## Dialogs and events

- Card-private dialogs never emit `dialog-closed`: Home Assistant's quick bar listens for it and expects Home Assistant dialog metadata. Use `abh-dialog-closed` and `abh-card-export-dialog-closed`, and call `stopPropagation()` on the native `closed`.
- `ha-dialog` variants do not consistently project `primaryAction` / `secondaryAction`; the export dialog renders Close and Copy in its own content footer.
- Clipboard copy: `navigator.clipboard.writeText` first, then `execCommand("copy")` on the selected textarea; if both fail the YAML stays selected for manual copy.
- In `HistoryDialog` do not pair a near-`100vh` `min-height` with a ratio `max-height`: `min-height` wins and the graph is stretched. The graph height is `height: min(...)` with a bounded `min-height`.
- Dialog icon names must exist in the MDI set: an unknown `mdi:*` renders an empty button (the export button uses `mdi:view-dashboard-variant-outline`).
- The export snapshot is read once when the button is clicked and the dialog works on that copy; switching inline/button re-projects the same snapshot and must not follow later graph changes.

## Export

- `compactDefaults` drops every exported value equal to its `normalizeConfig` default (except `type`, `series`, range keys, `line_mode`). Changing a default changes which keys exported YAML contains, and an option missing from `SHARED_FIELDS` / `BUTTON_FIELDS` is silently left out of the export.
- `mapSeries` exists twice (card config to library, snapshot to card config); a per-series option must be added to both or it is lost in one direction.

## Translations

- `localize` falls back to English, then to a humanized key (`editor.field.some_name` shows "Some name"): a missing key never throws, so a gap is visible only in the UI. Translation files are imported statically in `src/translations/index.ts`; adding a language needs the import, the map entry and `SUPPORTED_LANGUAGES` in `src/localize/localize.ts`.
- Only `en.json` and `fr.json` are kept complete; other languages lag behind and rely on the fallback.
- `common.loading` is taken from Home Assistant's own localization when available (`HA_KEYS`), not from the JSON files.

## Docs and release

- `README.md` and `README.fr.md` carry `<!-- ha-marketplace:exclude-start -->` / `-end` markers around the install badge and HACS link that the Marketplace listing must not show; keep them in both files.
- The release workflow rejects tags that are not pure `X.Y.Z` and skips tags containing `-`; the draft release it creates has only the bundle and a one-line note, so release notes are written by hand.
