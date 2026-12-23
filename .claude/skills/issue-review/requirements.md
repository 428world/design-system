# Requirements lens

Does the change do what the issue asks, all of it, and nothing else?

Go through the acceptance criteria one by one:

- Does the code implement this criterion, including its error and edge cases? Name the line that does it.
- Does a test exercise it through a public interface?
- Would that test fail if the behaviour were removed?
- Do the expected values come from the criterion, rather than repeating the implementation's own calculation?

Then look at the diff as a whole:

- Does every change serve a criterion or a necessary step towards one?
- Is everything listed as out of scope left alone?
- Does it respect the clarifications from the user?

## Blockers

- A criterion that is missing, partial or implemented differently.
- A testable criterion without a test that proves it.
- Behaviour that changes outside the scope.

Harmless extra changes are requested changes.
