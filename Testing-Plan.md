# Testing Plan

## 1. Manual acceptance test

Run this flow before the demo:

1. Open the app in a fresh browser session.
2. Confirm no email registration is required.
3. Submit a valid water-shortage report using a clearly labelled test location.
4. Confirm the report appears in the feed.
5. Confirm a marker appears at the selected approximate location.
6. Open report details.
7. Open a second browser session and confirm the same report.
8. Verify the confirmation count increases.
9. Attempt to confirm again from the same session; verify a friendly duplicate message.
10. Filter by category and verify both feed and map update.
11. Test an empty filter result.
12. Test the app with AI disabled or unavailable.

## 2. Validation tests

- Empty category is rejected.
- Description under 10 characters is rejected.
- Description over 1000 characters is rejected.
- Empty area is rejected.
- Coordinates outside configured bounds are rejected.
- Unsupported category is rejected.
- Unsupported severity is rejected.

## 3. Security tests

- Anonymous browser can read reports.
- Anonymous user without a session cannot insert a report.
- Authenticated anonymous user can insert a report with their own reporter ID.
- User cannot insert a report with a different reporter ID.
- User cannot update report status through the public client.
- User cannot delete reports through the public client.
- User cannot create duplicate confirmations for the same report.
- Reporter IDs are never displayed in the UI.

## 4. UX tests

- Loading state is visible during data fetch.
- Empty state is visible when no reports exist.
- Error state appears if Supabase is unavailable.
- Submit button cannot be double-clicked into duplicate submissions.
- Form data remains after a recoverable submission error.
- Mobile layout has no horizontal overflow.
- Keyboard users can reach and operate primary controls.

## 5. Demo data policy

Any seeded reports must be labelled “Sample report” or “Demo data” in the UI and pitch. Never describe invented reports as current incidents or verified facts.
