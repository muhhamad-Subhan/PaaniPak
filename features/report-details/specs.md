# Report Details — Specification

## Goal
Give residents a complete view of one community report.

## Requirements
- Show full description, category, area, approximate location, submission date, status, severity, and community confirmation count.
- Show an AI summary only when available and label it as AI-generated.
- Do not show reporter identity.
- Handle unknown IDs, deleted/unavailable records, and fetch errors with a useful path back to browsing.

## Acceptance
Opening a card or map popup shows the matching full report and available count without exposing private identity.

## References
`Product-Specification.md` FR-07, `UI-Requirements.md` section 7, `API-Contracts.md`.
