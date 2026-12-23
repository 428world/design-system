---
name: issue-pr
description: Push an issue branch and open or update its pull request with a fixed template. Use for the Pull request phase of the implement-issue workflow.
---

# Issue pull request

Publish the branch as it is, with a description that lets a person decide whether to merge.

## Steps

1. **Verify the branch.** Confirm the current commits with the given diff command. An empty diff means there is nothing to publish: stop and report it.
2. **Scan the diff for secrets**: keys, tokens, credentials, `.env` files. If you find any, stop before pushing and report the file and line without the value.
3. **Push only this branch**, with a normal push. If the remote rejects it, stop and report the reason.
4. **Look for an open pull request** with this branch as head. Update it if it exists; create it otherwise.
5. **Write the description** to a temporary file outside the repository and pass it with `--body-file`, which keeps backticks and quotes intact.
6. **Set the state** requested in the prompt, draft or ready, on new and existing pull requests alike.
7. **Read it back** with `gh pr view --json url,isDraft,baseRefName,body`. Done when the state, base and description match what was requested. Return that URL.

Merging, enabling auto-merge and requesting reviewers are left to the user.

## Title

Follow the style of recent merged pull requests. Without one, use `<type>: <imperative summary>` in English, under 70 characters.

## Description

Write in English, using only facts from the prompt, the commits and the diff. Omit the draft section when the pull request is ready.

```markdown
> [!WARNING]
> **Draft:** <why it is not ready, and what a person needs to decide or fix>

## Summary

<what changes for the user of this code, in one to three sentences>

Closes #<issue>

## Changes

- <main change and where it lives>

## Acceptance criteria

- [x] AC1: <criterion> (<test that proves it>)
- [ ] AC2: <criterion> (<what is missing>)

## Checks

- `<command>`: <passed, failed or not confirmed>

## Review scores

- <reviewer>: <score>/10

## Risks

- <risk, who it affects and how to roll back>
```

Tick a criterion only when a test in the diff proves it. A ready pull request means that all checks passed. In a draft, take each result from the stated reason, and write `not confirmed` where it gives none. When a draft has no scores, write `No completed review`.
