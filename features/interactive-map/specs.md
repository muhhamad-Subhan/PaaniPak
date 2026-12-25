# Interactive Map — Specification

## Goal
Show approximate locations of community reports and make each marker actionable.

## Requirements
- Use Leaflet with a configured OpenStreetMap-compatible tile provider and required attribution.
- Center initial view on Karachi at city-level zoom.
- Show markers from database reports with valid coordinates.
- Marker popup shows category, area, short description, confirmation count, and a route to details.
- Do not request live location by default or expose reporter identity/exact home addresses. Report-form geolocation requires an explicit user action and is rounded to an approximate pin.
- Tile failure must not make the report list inaccessible.

## Acceptance
Each valid report has a matching marker and popup; list workflow remains available when tiles fail.

## References
`Architecture.md`, `UI-Requirements.md`, `User-Stories-and-Acceptance-Criteria.md` US-03.
