# Decisions

Adopted and rejected approaches, with the reason. Do not re-propose a rejected approach without new evidence.

## Adopted

| Decision | Why |
| --- | --- |
| One bundle: the library is imported statically in `src/index.ts`, no secondary file loaded at runtime | A single resource for HACS and manual install; no lazy-load races or URL resolution at runtime |
| Private history tag `a-better-history-card-history` | Another card (or a development build) bundling a different library version registers the shared tag first and wins |
| Translations imported statically (`src/translations/index.ts`) and inlined in the bundle | No runtime fetch, no asset path to resolve from the bundle URL |
| Library consumed from npm, never linked in committed files | CI and release builds install from the registry; the library is released first, then the card dependency is raised |
| Card config is snake_case YAML; conversion to the library's camelCase happens in one function per direction | One place to review a mapping; the YAML stays consistent with Home Assistant conventions |
| `normalizeConfig` in cards and editors alike | The editor displays the same defaults the card renders |
| The library picker adds series in the editor; no "add series manually" action | One entry path for entities and attributes, with units and groups from the picker (`sourceToSeriesConfig`) |
| `group` is the series field; `scale_group` is read as a legacy alias | Groups place series on graphs, not only scales; existing YAML keeps working |
| Per-series `decimals` is optional: empty means automatic; `0` is a real value | Follows the Home Assistant sensor display precision; zero must survive every mapping and the YAML export |
| Dashboard-card export works from a frozen runtime snapshot of the library, not from the card config alone | Captures what the user built interactively (picker additions, line mode, range) without exporting history points or mutating a dashboard |
| Private events `abh-dialog-closed` and `abh-card-export-dialog-closed` | See pitfalls: Home Assistant listens to `dialog-closed` |
| Dialog and header button sets are written twice (`_renderHeader`, `HistoryDialog::render`) | The dialog uses the `headerActionItems` slot, the inline card a custom header; sharing a template was not needed so far |
| The editor preview hides the runtime entity picker | Its selections are never saved and it duplicates the editor's own picker |
| Release by tag: a draft GitHub release with the built bundle; the owner publishes | Keeps a human check before users receive an update |

## Rejected

| Idea | Why not |
| --- | --- |
| Duplicating chart, history or picker logic in the card | The library owns it; a missing capability goes into the library |
| Loading the library or the picker with dynamic `import()` | The single static bundle avoids runtime URL resolution and load races |
| Fetching translation JSON at runtime | The strings are embedded at build time; no external asset is needed |
| Editing `attribute_units` as an object in `ha-form` | Not supported by `ha-form`; JSON text is used |
| A fixed `max-height` on the editor picker | Its content grows with selected chips |
