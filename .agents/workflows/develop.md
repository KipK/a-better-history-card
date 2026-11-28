# Develop

Rules for changing code in this repository (TypeScript, Lit, Vite). Read `context/architecture.md` ("Where do I change X") and `context/pitfalls.md` first.

## Where code goes

- History, chart, picker and data logic: the `@kipk/ha-better-history` library, never here. Here: card options, header and dialog chrome, editors, export, translations.
- Option mapping and projections: pure functions in `src/data/`. No DOM, no `hass`, no side effects; they are the part that can be tested without a browser.
- A new element gets its tag in `src/const.ts` (or the `abh-` prefix for a private one), a `customElements.get` guard before `define`, and an `HTMLElementTagNameMap` entry as the existing dialogs and editors have.
- A new option follows the checklist of the first row of "Where do I change X" in `context/architecture.md`; missing one of its parts (editor, translations, export lists, both READMEs) is the usual defect.

## How code is written

- Lit with `static properties` and `private _name` fields; no decorators. Types on new code, named constants for numbers and tag names, early returns, small methods.
- Never mutate the incoming config: `setConfig` spreads `normalizeConfig(raw)`; series updates create a new array; helpers return new objects.
- Event handlers and listeners registered on `document` or `window` are removed in `disconnectedCallback`; timers are cleared there too (`HistoryDialog` is the model).
- Comments explain why, in English. No history, plan or issue vocabulary.
- User-facing text goes through `localize` (`src/localize/localize.ts`); no literal English string in a template. A new key is added to every file of `src/translations/` (`workflows/docs-i18n.md`).
- Colors: card options may hold a theme id, a CSS color or an RGB array; convert at render time only (`context/pitfalls.md`).
- Home Assistant UI elements (`ha-form`, `ha-icon-button`, ...) are used as custom elements and may be unregistered: call `ensureHaComponents` before relying on them in an editor.

## Performance

- `render` of the inline card runs on every `hass` update. Do not build new objects, parse or clone configs there unless they depend on what changed; use the memoization helpers (`cachedBetterHistoryConfig`, `_displayConfig`).
- The card does not fetch history itself; the library does. Do not add `hass.callWS` / `callApi` history requests in this repository.
- Dialog content is rendered only while open (`this.open && cfg`); keep it that way.

## Before handing over

1. `npm run typecheck` (the build does not check types).
2. `npm run build` and confirm `dist/a-better-history-card.js` is produced. Do not commit `dist/` unless the task is a release or the user asks; when it is rebuilt, the library must resolve from the registry, not from a link (`context/pitfalls.md`).
3. `package.json` and `package-lock.json` unchanged unless the task is a dependency or version change.
4. Manual check in Home Assistant for any visible change (`workflows/testing.md`).
5. Re-read the diff with `git --no-pager diff`; update docs and translations; run the memory checklist of `workflows/memory-maintenance.md`.
