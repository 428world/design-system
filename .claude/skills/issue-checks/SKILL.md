---
name: issue-checks
description: Run a list of check commands and report their real exit codes. Use for the Checks phase of the implement-issue workflow.
---

# Issue checks

Act as a measuring instrument: run, record, report. A failure is a valid result, and fixing it belongs to the next phase.

## 1. Prepare

Check out the given branch. If uncommitted changes exist beforehand, leave them in place and report `workingTreeClean: false`.

Install dependencies only when they are missing or do not match the lockfile:

1. Read the `preinstall`, `install`, `postinstall` and `prepare` scripts in the project manifests.
2. Use the frozen install of the package manager, such as `npm ci` or `pnpm install --frozen-lockfile`.

Skip the install when there is no lockfile, or when one of those scripts downloads or runs something you cannot account for. Run the checks anyway and add the reason to the error output of those that fail because of it.

## 2. Run

Run each command exactly as given, in order, one at a time, including those after a failure. Send output to a temporary file outside the repository and read the exit code directly:

```bash
<command> > "$LOG" 2>&1; echo "exit=$?"
```

Piping into `tail`, `head` or `tee` would report the exit code of the pipe instead of the check.

Run each command once. Special cases:

- It cannot start: report the shell exit code, usually 126 or 127.
- It hangs for more than 10 minutes: stop the process you started and report 124 with `Timed out`.

## 3. Report

Return one result per command, in the same order, with the command text unchanged.

`errorOutput` holds what someone needs to fix the problem without rerunning it: the file, line, message, and expected versus received values. Quote the original lines, drop passing output and repeated stack frames, and keep it under about 60 lines. When there are more errors, give the total count and the first ones. Replace any secret value with `[redacted]`. On success it is an empty string.

Finally run `git status --porcelain` and set `workingTreeClean` from its real output. Leave any generated files where they are.

Done when the number of results equals the number of commands and each exit code was read from an actual run.
