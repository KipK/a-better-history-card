# AGENTS.md - a-better-history-card

Instructions for any AI coding agent (Claude Code, Codex, Copilot, others) working in this repository. They are meant to be sufficient on their own. Deeper knowledge lives in `.agents/` (versioned, shared memory). Answer in the language the user writes in; code, comments, commit messages and `.agents/` are in English.

## What this is

a-better-history-card is a set of Home Assistant dashboard (Lovelace) cards, written in TypeScript with Lit and built with Vite, that expose the capabilities of the `@kipk/ha-better-history` library with a visual editor. The chart, data fetching and history logic live in the `@kipk/ha-better-history` library (separate repository); this card wraps it, maps the card configuration to it and provides the editor.

## Start of a session: what to read

Always read `.agents/README.md` (index) and `.agents/context/principles.md` (binding rules). Then, by task:

| Task | Read |
| --- | --- |
| Any code change | `workflows/task-lifecycle.md`, `workflows/develop.md`, `context/architecture.md`, `context/pitfalls.md` |
| Bug analysis | `context/pitfalls.md`, then the `history-card-debugger` profile |
| Tests | `workflows/testing.md` |
| Release | `workflows/release.md` |
| Docs and translations | `workflows/docs-i18n.md` |
| Past choices (do not re-propose rejected ideas) | `context/decisions.md` |
| Which sub-agent to use | `workflows/delegation.md` (`history-card-*` profiles) |
| Finishing any task | `workflows/memory-maintenance.md` |

Load only what the task needs: grep and partial reads.

## Hard rules

1. **No hallucination.** Every claim rests on code, docs, observed data or a demonstrable argument; mark the rest "unverified". When a decision is not certain, stop and ask.
2. **Plan first.** A non-trivial task starts with a written plan (`.agents/templates/plan.md`) in the local task folder, validated by the user before any code. Trivial tasks get a three-line plan in the conversation. See `workflows/task-lifecycle.md`.
3. **Library first.** History, chart and data logic belong in `@kipk/ha-better-history`; the card holds configuration, editor and wiring only. A missing capability is added to the library, not duplicated here.
4. **Quality, no shortcuts.** Simple, readable code; English comments and docstrings that explain why. Fix root causes: no swallowed errors, special-case flags, test-only branches, duplicated logic. Think about rendering cost: no heavy work on every `hass` update that does not depend on the entities that changed, bounded history fetches, subscriptions and timers released when the element is disconnected. Details: `workflows/develop.md`.
5. **Stay in scope.** Change only what the task needs; do not fix other things unasked. Re-read every diff you produced. Always `git --no-pager`.
6. **No commits.** Never commit, push, tag or publish unless the user expressly asks. After a change, give a brief English commit message (no links, no file paths).
7. **Tests.** targeted test files first (`workflows/testing.md`). Long runs go in the background: wait for the completion notification, never poll a running job.
8. **Docs.** Documentation describes the current state only, as if never published (no "new/now/fixed/changed" wording). After a user-visible change update the docs in every language and the translation files.
9. **No private context in the repository.** Code, comments, docs, tests and `.agents/` never mention plans, phases, review identifiers, personal names, credentials, URLs of private systems, real entity ids or machine-specific paths.
10. **Cost discipline.** Cheapest adequate model per sub-task, tight briefs, short reports, a fresh sub-agent per task (`workflows/delegation.md`).

## Commands

```bash
npm ci                  # install the locked dependencies
npm run typecheck       # tsc --noEmit (the build does not type-check)
npm run build           # vite build -> dist/a-better-history-card.js
# no test runner exists: verify with typecheck, build and a manual check in Home Assistant (workflows/testing.md)
python3 .agents/scripts/check_memory.py   # memory consistency check
git --no-pager status --short ; git --no-pager diff --stat
```

## Repository map (short)

- `src/index.ts`: bundle entry, defines the cards, registers the private history tag and `window.customCards`.
- `src/cards/`: inline card and button card. `src/components/`: history dialog and dashboard-card export dialog.
- `src/editors/`: tabbed visual editors, series list and series item editors.
- `src/data/`: pure option mapping (card config to library config, export projection, YAML).
- `src/types/`, `src/const.ts`, `src/ha/`, `src/localize/`, `src/translations/`: config contract, tags, Home Assistant component loader, 19 UI translation files.
- `dist/a-better-history-card.js`: committed build output. `README.md` / `README.fr.md`, `CHANGELOG.md`: docs. `.github/workflows/`: build, release, HACS validation.
- `package.json` / `package-lock.json` must resolve `@kipk/ha-better-history` from npm, never from a local link. Full map: `.agents/context/architecture.md`.

## Two memory tiers

- **Long-term, versioned**: `.agents/context/` - the current truth about the project, shared with every developer. A fact enters it only if it passes the admission test of `workflows/memory-maintenance.md`.
- **Short-term, local, never versioned**: `.agents/local/tasks/<task-slug>/` with `plan.md`, `notes.md`, `handoff.md`. Work in progress, findings, dead ends, resumption state. Deleted when the task closes, after promoting the few durable facts.

Every task ends with the checklist of `workflows/memory-maintenance.md` and a line "memory: updated X" or "memory: nothing to update because ...".
