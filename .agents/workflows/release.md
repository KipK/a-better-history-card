# Release

Only the owner publishes releases. Agents prepare and check; they never tag, push or publish.

## Version locations

- `package.json` `version` and the two matching `version` entries at the top of `package-lock.json` (root and `packages[""]`). The bundle itself carries no version string.
- `CHANGELOG.md`: one `## X.Y.Z` section per release, newest on top, English only, user-visible changes.
- `hacs.json`: `filename` (the bundle name, must equal the file built into `dist/`) and `homeassistant` (minimum Home Assistant version); raise the latter only when the code needs a newer Home Assistant API.
- `package.json` dependencies: `@kipk/ha-better-history` must be a registry range, never a link or file path; the library release comes first.

## Workflows (`.github/workflows/`)

| Workflow file (`.github/workflows/<name>.yml`) | Trigger | Effect |
| --- | --- | --- |
| build | every push, any branch | `npm ci`, prints the installed library package, `npm run build`; no type-check, no test |
| validate | push, pull request, daily, manual | HACS validation (`hacs/action`, category `plugin`) |
| release | push of a tag `*.*.*` without `-` | requires a pure `X.Y.Z` tag, `npm ci`, `npm run build`, checks `dist/a-better-history-card.js` is non-empty, creates a draft GitHub release with that file and the note `Release X.Y.Z` |

The tag has no `v` prefix. The release is a draft: the owner edits the notes and publishes it. `dist/a-better-history-card.js` is also committed on the branch, so it must be rebuilt (from the registry library) before the release commit when the bundle changed.

## Checklist before a release

1. `npm ci`, `npm run typecheck`, `npm run build` pass; the library resolves from npm (`npm ls @kipk/ha-better-history`), and `package-lock.json` has no `link` or sibling-folder entry for it.
2. `dist/a-better-history-card.js` rebuilt from that state.
3. Version bumped in `package.json` and `package-lock.json`; `CHANGELOG.md` section added.
4. Docs and translations in step (`workflows/docs-i18n.md`): both READMEs, `en.json` and `fr.json` complete.
5. Manual check in Home Assistant (`workflows/testing.md`).
6. No private context in code, docs or `.agents/`; `python3 .agents/scripts/check_memory.py` passes.
7. The owner commits (message style: `Release X.Y.Z: short summary`), tags `X.Y.Z`, pushes, then publishes the draft release.
