# Report Submission — Specification

## Goal
Allow a resident to create a useful water/rain issue report with an approximate location.

## Requirements
- Required category from `water_shortage`, `pipeline_leak`, `urban_flooding`, `water_accessibility`, `other`.
- Required description of 10–1000 characters, area name of 2–100 characters, and approximate coordinates inside configured coarse Karachi bounds.
- Optional severity: low, medium, or high; default medium.
- Validate inline, show character count, prevent duplicate submit while saving, and preserve entered data on recoverable errors.
- Persist to Supabase with reporter identity from the anonymous session. New public reports start `open`.
- Ask for an approximate public location; do not request household address or personal identifiers.
- Let the user explicitly request their current browser location with a form button. Never request it on page load; round the result to an approximate public pin and allow adjustment on the map.

## Acceptance
Valid report saves and is discoverable; invalid fields are identified; network failure permits retry without data loss.

## References
`Product-Specification.md` FR-03, `Database-Schema.sql`, `API-Contracts.md`, `UI-Requirements.md`.
