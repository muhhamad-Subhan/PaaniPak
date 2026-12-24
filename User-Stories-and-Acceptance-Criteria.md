# User Stories and Acceptance Criteria

Use these criteria as the implementation checklist. A feature is not complete merely because its button exists.

## US-01 — Submit a water/rain issue

**As a** Karachi resident,  
**I want** to submit an issue with its category, description, area, and approximate location,  
**so that** other residents can discover it.

Acceptance criteria:
- Given the report form is open, when required fields are missing, the form blocks submission and identifies the missing fields.
- Given the description is shorter than 10 or longer than 1000 characters, submission is blocked with a clear message.
- Given all fields are valid, when I submit, the report is saved in Supabase.
- The reporter identity is taken from the current anonymous session.
- After success, the user sees a success message and the new report is visible in the feed.
- If the network request fails, the user sees an error and can retry without losing the entered form data.

## US-02 — Browse recent reports

**As a** resident,  
**I want** to browse recent reports,  
**so that** I can understand what has been reported.

Acceptance criteria:
- Reports are loaded from Supabase and ordered newest first.
- Each report card shows category, area, description excerpt, date, status, and severity.
- An empty state appears when no reports exist.
- A loading state appears while reports are being fetched.
- A recoverable error state appears if the request fails.

## US-03 — Locate issues on a map

**As a** resident,  
**I want** to see reports on a map,  
**so that** I can understand their approximate locations.

Acceptance criteria:
- Each report with valid coordinates has a marker.
- Selecting a marker displays a summary for the matching report.
- The map and list use the same active filters.
- If map tiles fail, the report list remains accessible.
- The map does not expose reporter identity or exact home addresses.

## US-04 — Filter reports

**As a** resident,  
**I want** to filter reports by category and status,  
**so that** I can focus on relevant issues.

Acceptance criteria:
- Category and status filters are available.
- Selecting a filter updates the visible reports.
- A clear/reset option restores all reports.
- Empty filtered results show a useful message.

## US-05 — Confirm an issue

**As a** resident,  
**I want** to confirm that an issue also affects my area,  
**so that** the community can see additional reports of the same problem.

Acceptance criteria:
- A user must have an anonymous authenticated session to confirm.
- The database prevents more than one confirmation by the same user for the same report.
- A duplicate attempt shows a friendly message rather than crashing.
- The confirmation count updates after a successful confirmation.
- The UI labels confirmations as community signals, not official verification.

## US-06 — Use the app on a phone

**As a** resident using a mobile browser,  
**I want** the main workflows to fit my screen,  
**so that** I can report and browse without horizontal scrolling.

Acceptance criteria:
- Dashboard, report form, report list, and map are usable at a narrow viewport.
- Form controls have visible labels and usable touch targets.
- No essential action is hidden behind hover-only interaction.

## US-07 — Use AI-assisted report summaries (optional)

**As a** resident,  
**I want** a short neutral summary of a report,  
**so that** I can scan reports more quickly.

Acceptance criteria:
- AI runs only after the report has been saved.
- AI output is generated server-side.
- AI output does not replace the original description.
- Invalid or unavailable AI output does not block the report workflow.
- The UI clearly identifies AI-generated content as an automated summary.

## US-08 — Change interface language (optional)

**As a** resident,  
**I want** to switch between English, Urdu, and Roman Urdu,  
**so that** I can use the platform in a familiar language.

Acceptance criteria:
- English is complete before adding other languages.
- Urdu uses RTL direction and appropriate text alignment.
- Roman Urdu remains LTR.
- Changing language does not erase a partially completed form.
