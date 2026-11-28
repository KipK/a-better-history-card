# Principles (binding)

Rules stated by the maintainers. An agent that finds a task conflicting with one of them stops and asks. The user may waive a rule for one task; it applies again once that task is done.

## Architecture

- **Library first.** History, chart and data logic belong in `@kipk/ha-better-history`; the card holds configuration, editor and wiring only. A missing capability is added to the library, not duplicated here.
- **One bundle, one history tag.** The library is imported statically and registered under the private `HISTORY_TAG`; no secondary file is loaded at runtime and the shared library tag is never rendered.
- **Mapping lives in `src/data/`.** Card options reach the library only through `buildBetterHistoryConfig`, and an exported card is produced only by `buildExportCardConfig`; rendering code does not re-map options.
- **Card-private events.** Private dialogs emit `abh-*` events, never Home Assistant's `dialog-closed`.
- **One mechanism per job.** Reuse the existing module or helper instead of a parallel path doing the same thing.

## Code quality

- Simple, readable code that a non-specialist can follow. Clear names, small functions, early returns.
- English comments and docstrings on public functions, classes and components; they explain intent and constraints, not history.
- Elegant solutions only: fix the root cause; no shortcut taken because it is easier (swallowed errors, special-case flags, test-only branches, copy-paste, sleeps to dodge races).
- Think about rendering cost: no heavy work on every `hass` update that does not depend on the entities that changed, bounded history fetches, subscriptions and timers released when the element is disconnected.
- Types on new code; named constants, no magic numbers.

## Process

- Plan before coding; the user validates the plan of a non-trivial task (`workflows/task-lifecycle.md`).
- Proceed step by step; validate each step before the next.
- Change only what the task requires; re-read the diff after each edit.
- No commit, push, tag or publish without an express request.
- Evidence before claims: say what was verified and how; mark the rest "unverified".
- Token economy: grep and partial reads, the cheapest adequate sub-agent, concise answers.

## Documentation

- Docs describe the current state only, as if never published; only release notes and the changelog list changes.
- A user-visible change updates the docs in every documentation language and every translation file.
- Code, commands, file names, YAML keys and proper names are never translated.

## Repository hygiene

- Nothing private or install-specific in versioned files: no plan or review references, people names, credentials, private URLs, real entity ids, absolute or machine paths.
- Commit messages are brief, informative, in English, without links or file paths.
