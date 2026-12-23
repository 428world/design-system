# Correctness lens

Under which inputs or state does this change fail?

- **Inputs**: are empty, null, zero, negative, very large, duplicated and malformed values handled where they can occur?
- **Boundaries**: is external data validated where it enters, and are limits free of off-by-one errors?
- **Errors**: does every failure reach someone who can act on it, and are partial writes and open resources cleaned up?
- **Concurrency**: does it hold with repeated, simultaneous or out-of-order calls? Is every promise awaited or deliberately detached?
- **Security**: are authorization, injection, path handling, secrets and sensitive data in logs covered?
- **Compatibility**: do existing callers, stored data and public contracts keep working?
- **Resources**: does cost stay bounded with realistic data, without a query or request per item?

For each finding, give the specific input or sequence that triggers it and the wrong result it produces.

## Blockers

- A reachable input or sequence that gives a wrong result, a crash, a hang or lost data.
- An exploitable security flaw.
- A break in an existing caller or public contract that the issue does not ask for.

Defensive improvements against states that cannot currently occur are, at most, requested changes.
