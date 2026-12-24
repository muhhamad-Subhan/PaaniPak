# Product Specification — PaaniPak MVP

## 1. Product objective

Provide a shared, map-based view of community-reported water and rain issues in Karachi.

## 2. Functional requirements

### FR-01: Anonymous session
The app must create or restore an anonymous Supabase session when the user enters a workflow that requires identity. A user should not be asked for an email address.

### FR-02: View dashboard
The dashboard must show:
- Total reports currently returned by the backend.
- Counts grouped by issue category.
- Recent reports.
- A clear action to submit a report.
- A map preview or direct route to the full map.

Counts must be calculated from stored reports. Do not hardcode production-looking statistics.

### FR-03: Submit report
The report form must collect:
- Category (required).
- Description (required, 10–1000 characters).
- Area name (required).
- Approximate map location (required).
- Optional severity selection (low, medium, high).

The form must display validation errors next to relevant fields. On success, show confirmation and make the report discoverable.

### FR-04: Browse reports
Users must be able to view reports in a list. Each card must show category, area, description excerpt, date, status, severity, and confirmation count where available.

### FR-05: Map reports
The map must display report markers from the backend. Selecting a marker must show a compact report summary and a way to open its details.

### FR-06: Filter reports
Users must be able to filter by category and status. If time permits, add a simple search by area name. Filters must update both the list and map consistently.

### FR-07: View report details
A detail view or modal must show the full description, category, area, approximate location, date, status, severity, and community confirmation count.

### FR-08: Confirm report
A signed-in anonymous user can confirm a report once. Duplicate confirmation attempts must be handled gracefully. The UI must explain that a confirmation means “this issue also affects my area,” not official verification.

### FR-09: Responsive interface
The main workflows must work on desktop and mobile layouts.

### FR-10: Multilingual interface (target enhancement)
Provide English first. Add Urdu and Roman Urdu translations if the core workflow is stable. Urdu layout must support right-to-left direction; Roman Urdu remains left-to-right.

### FR-11: AI assistance (optional enhancement)
After a report is saved, a server-side AI function may suggest a category and generate a short neutral summary. The user must still be able to use the app if AI is disabled.

## 3. Report lifecycle

MVP statuses:
- `open` — newly submitted and awaiting attention.
- `investigating` — informational status, only if changed by a trusted moderator or controlled demo process.
- `resolved` — only when there is a credible basis to mark it resolved.

For the first MVP, public users cannot change status. If there is no moderation workflow, keep reports as `open`; do not simulate official resolution.

## 4. Business rules

- Every report belongs to one anonymous authenticated user.
- A user may confirm a report only once.
- A report must have one category from the fixed category list.
- The description must contain 10–1000 characters.
- The location must be approximate and within the configured coarse Karachi bounds.
- A confirmation is a community signal, not an independent fact check.
- The app must not expose reporter identity.
- The report's original description must never be overwritten by AI output.

## 5. Non-functional requirements

- Clear and consistent interface.
- Responsive layout.
- Recoverable network errors.
- No secret keys in frontend.
- RLS enabled for exposed tables.
- Core workflows function without AI.
- No misleading claims about real-time government response.

## 6. MVP priorities

**P0 — must have:** anonymous session, report submission, database persistence, report list, map markers, report details, confirmation flow, RLS, loading/error/empty states.

**P1 — should have:** category/status filters, dashboard counts, responsive polish, deployment.

**P2 — nice to have:** Gemini summaries, Urdu/Roman Urdu, charts, advanced search.

## 7. Explicitly excluded

Push notifications, live tracking, official authority integrations, automated emergency dispatch, flood forecasting, image uploads, comments, private messaging, and admin dashboards.
