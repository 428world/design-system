# Quality lens

Will the next person understand this change and modify it safely?

Read the documented standards of the repository first (`CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, ADRs) and the code next to the change. Repository conventions take precedence over general preference, and whatever the linter or compiler already enforces is covered by the checks.

- **Simplicity**: is this the smallest design that meets the criteria, free of options, layers and parameters that nothing uses?
- **Reuse**: does it use the helpers and patterns that already exist here?
- **Names**: does each name say what the thing does or holds, in the vocabulary of the project?
- **Structure**: does each module change for one reason, with related logic together?
- **Types**: do they describe the real data? Is each `any`, cast, non-null assertion or suppression justified?
- **Tests**: do they check behaviour, so that a refactor would leave them passing?
- **Comments**: do they explain reasons the code cannot show, in English?
- **Leftovers**: is it free of dead code, debug output and commented-out blocks?

## Blockers

- A violation of a rule the repository documents. Cite the file and the rule.
- A type escape or suppressed rule that hides a real error.
- A dependency added or upgraded without approval in the clarifications from the user.
- Duplicated logic or a structure that will force later changes to be made in several places at once.

Naming, style and readability suggestions are requested changes.
