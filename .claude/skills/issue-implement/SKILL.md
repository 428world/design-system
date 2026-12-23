---
name: issue-implement
description: Implement a planned issue test-first and commit it. Use for the Implement phase of the implement-issue workflow, including rounds that fix failed checks or review feedback.
---

# Issue implementation

Deliver the plan with the smallest diff that satisfies the acceptance criteria.

## 1. Prepare the branch

Run `git status --porcelain` before switching. If there are uncommitted changes, leave them untouched, stop, and return `committed: false` naming the files.

Then switch to the given branch, creating it from the base only when it does not exist. On an existing branch, read its commits and diff first: earlier rounds may have done part of the work.

## 2. Work in slices

For each plan step:

1. **Red**: write the test and see it fail for the expected reason.
2. **Green**: write the minimum code that passes it.
3. **Commit** the slice.

When a step cannot be tested automatically, implement it and say so in `summary`.

If the plan turns out to be wrong, follow the acceptance criteria, take the smallest deviation, and explain it in `summary`.

## 3. Handle feedback

When the prompt includes feedback, reproduce each problem before fixing it, and fix the cause rather than the symptom.

- **Failed checks and blockers**: all must be resolved.
- **Requested changes**: apply those within scope.
- **Feedback you can show is wrong**: leave the code as it is and give the evidence in `summary`.

## Boundaries

- **Dependencies**: use what the manifest already has. If the work cannot continue without a new or upgraded one, stop and return `committed: false` with the package and the reason. Lockfiles stay unchanged.
- **Existing tests**: change one only when an acceptance criterion changes the behaviour it covers. Report it in `changedExistingTests` as `<file>: <test>: <reason and AC>`.
- **Lint and format problems**: fix them by editing the affected lines, since automatic fixers also rewrite unrelated code.
- **Secrets**: work from example files such as `.env.example`; real `.env` files, keys and credentials stay unread.
- **Git**: stay on the branch with new commits only. History rewrites, pushes and pull requests belong to other phases or to the user.

## Commits

Follow the style in `git log`. Without an established one, use `<type>: <imperative summary>` in English. Stage files by name. Commit messages carry no co-author or attribution lines.

## Done

- Every plan step is committed or its deviation is explained.
- Every acceptance criterion has a passing test or a stated reason.
- `git status --porcelain` is empty.
- `git diff <base>...<branch>` contains only changes this issue needs.

Return `committed: true` only when all four hold.
