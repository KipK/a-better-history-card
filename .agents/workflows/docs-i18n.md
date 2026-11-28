# Documentation and translations

Two kinds of text: the documentation (READMEs, changelog) and the UI strings inside the bundle.

## Documentation

| File | Language | Content |
| --- | --- | --- |
| `README.md` | English (source) | Variants, features, screenshots, installation, UI configuration, YAML examples, options reference, layout, dependencies |
| `README.fr.md` | French | Same structure and sections as the English file |
| `CHANGELOG.md` | English only | Release notes; the only place that lists changes |

- Describe the current state, as if never published: no "new", "now", "fixed" wording outside `CHANGELOG.md`.
- Every option name, default and type in the options tables is checked against `src/types/config.ts`, `src/data/normalize-config.ts` and the editor schemas before writing.
- Keep both READMEs structurally identical (same headings in the same order, same tables, same screenshots from `assets/screens/`). Never translate code, YAML keys, option values, tag or card type names, file names, URLs or `@kipk/...` package names.
- Keep the `<!-- ha-marketplace:exclude-start -->` / `<!-- ha-marketplace:exclude-end -->` block in both READMEs.
- A user-visible change updates both READMEs; the English file first, then French.

## UI translations (inside the bundle)

- Files: `src/translations/<lang>.json`, flat dotted keys, one file per language, listed in `src/translations/index.ts` and in `SUPPORTED_LANGUAGES` of `src/localize/localize.ts`. Languages: bg, ca, cs, da, de, el, en, es, fi, fr, hu, it, nl, no, pl, pt, ru, sk, zh.
- `en.json` is the source and is complete; `fr.json` is kept complete. Other languages may lag: a missing key falls back to English, then to a humanized key name, so a gap is not an error but should be filled when the text is user-visible.
- Key families: `common.*`, `card.*`, `dialog.*`, `export_dialog.*`, `editor.tab.*`, `editor.option.*`, `editor.series.*`, `editor.date_range`, `editor.field.<option name>` (the form label of every `ha-form` field is derived from its schema `name`, so a new option needs `editor.field.<name>`).
- Adding or changing a string: edit `en.json`, then `fr.json`, then the other languages (a cheap translator agent is enough: `workflows/delegation.md`). Keep the key order of `en.json` in every file and keep JSON valid UTF-8 with readable characters.
- Adding a language: new JSON file, import and map entry in `src/translations/index.ts`, language code in `SUPPORTED_LANGUAGES`, mention in this file.
- Not translated: the card picker name and description in `window.customCards` (`src/index.ts`).

## Check for missing keys

```bash
python3 - <<'PY'
import json, glob
en = json.load(open("src/translations/en.json"))
for path in sorted(glob.glob("src/translations/*.json")):
    keys = json.load(open(path))
    print(path, "missing:", sorted(set(en) - set(keys)), "extra:", sorted(set(keys) - set(en)))
PY
```

`en` and `fr` must show nothing missing and nothing extra. Nothing in CI checks this.
