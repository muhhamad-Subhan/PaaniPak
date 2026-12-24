# Community Confirmations — Specification

## Goal
Let a resident signal that a reported issue also affects their area.

## Requirements
- A user with an anonymous authenticated session may confirm a report once.
- Database uniqueness on `(report_id, user_id)` prevents duplicates; identity comes from `auth.uid()`.
- Show confirmation count and update it after successful confirmation.
- Explain “Confirm this issue affects my area” and “Community confirmations are not official verification.”
- Handle duplicate attempts with a friendly message.

## Acceptance
One confirmation per report/account is stored; count updates; duplicate attempts do not crash.

## References
`Product-Specification.md` FR-08, `Database-Schema.sql`, `API-Contracts.md`, US-05.
