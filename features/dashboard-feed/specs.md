# Dashboard and Feed — Specification

## Goal
Help residents quickly understand what has recently been reported.

## Requirements
- Dashboard shows total reports, counts by category, recent reports, and a clear report action/map entry point.
- Counts come from backend data; never hardcode production-looking statistics.
- Feed is loaded from Supabase newest first. Cards show category, area, description excerpt, date, status, severity, and confirmation count where available.
- Include loading, content, empty, and recoverable error states.
- Sample records must be visibly labelled as demo data.

## Acceptance
Stored reports render newest first with accurate counts; empty and unavailable backend states remain understandable.

## References
`Product-Specification.md` FR-02/FR-04, `UI-Requirements.md`, `API-Contracts.md`.
