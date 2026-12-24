# Report Filters — Specification

## Goal
Let residents narrow report results consistently across the feed and map.

## Requirements
- Provide category and status filters plus a clear/reset action.
- Supported status values: open, investigating, resolved. User-submitted reports remain open unless trusted moderation changes them.
- Optional area search may be added only after required filters work.
- Apply active filters consistently to list, map markers, and dashboard-derived visible results where appropriate.
- Show a useful empty state when no reports match.

## Acceptance
Changing or clearing filters updates the relevant visible reports and markers consistently.

## References
`Product-Specification.md` FR-06, `User-Stories-and-Acceptance-Criteria.md` US-04, `API-Contracts.md`.
