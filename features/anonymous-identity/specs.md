# Anonymous Identity — Specification

## Goal
Let residents report and confirm issues without email registration while giving each action a stable anonymous account identity.

## Requirements
- Restore an existing Supabase anonymous session or create one before identity-dependent actions.
- Derive report `reporter_id` and confirmation `user_id` from `auth.uid()`; never accept these as trusted form input.
- Do not expose identity in public screens.
- Show a safe, actionable error if session initialization fails.

## Acceptance
A first-time visitor can use report/confirmation flows without email; a returning browser session retains its identity; users cannot impersonate another account by changing client input.

## References
`Tech-Requirements.md`, `API-Contracts.md`, `Database-Schema.sql`, `User-Stories-and-Acceptance-Criteria.md`.
