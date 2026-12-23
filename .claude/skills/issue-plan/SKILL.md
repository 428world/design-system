---
name: issue-plan
description: Plan the smallest change that meets an issue's acceptance criteria. Use for the Plan phase of the implement-issue workflow.
---

# Issue plan

Produce a plan that another agent, with no memory of this one, can follow without making design decisions. This phase is read-only.

## Steps

1. **Read before designing.** Open the affected files, their callers and their tests, plus any `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, glossary or ADR that covers them.
2. **Choose the approach.** Prefer, in order: fewest files changed, fewest lines changed, existing patterns kept. Work only with dependencies already in the manifest; if that proves impossible, state it as the first risk.
3. **Write the steps** as vertical slices: each one delivers a behaviour together with its test and leaves the repository working. Format: `<what changes> in <path> (AC1, AC3)`.
4. **Write the tests.** Format: `AC1: <test file>: <behaviour> -> <expected result>`. Test through public interfaces, with expected values that come from the criterion rather than from the implementation.
5. **Find the check commands** as described below.
6. **List the risks**: what could break, for whom, and whether it can be rolled back. Mark irreversible changes as `One-way:`.

The plan is done when every acceptance criterion appears in at least one step and one test. If a criterion cannot be tested automatically, say so in the risks with the manual verification it needs.

## Check commands

Look at CI configuration first, since it defines what must pass, then at the manifest scripts and workspaces. Identify the package manager from the lockfile.

A command qualifies when all of these hold:

- It exists in this repository.
- It covers type checking, lint, tests or build.
- It terminates by itself, in non-watch mode.
- It only reports. Use the checking variant of formatters and linters, without `--fix` or `--write`.
- It runs from the repository root, or carries its own directory change.

Read the script behind each command. Leave out any that deploy, publish or touch remote systems, and record them as a risk.

Order them from fastest to slowest. When none exist, return an empty list; the workflow handles that case.
