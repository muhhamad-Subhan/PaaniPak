# UI Requirements

## 1. Visual direction

- Dark navy/charcoal background.
- Clear high-contrast text.
- Restrained cyan/blue accent for primary actions and map information.
- Use a distinct warning colour for high severity, but pair it with a text label.
- Civic and trustworthy, not overly decorative.
- Use consistent spacing, border radius, and card styles.

## 2. Navigation

Primary navigation:
- Dashboard
- Map
- Report an Issue

Keep the primary report action easy to find on mobile and desktop.

## 3. Dashboard

Must include:
- Product name and concise explanation.
- Summary cards for total reports and category counts.
- Recent report list.
- Map preview or map entry point.
- “Report an Issue” action.

Do not hardcode fake live statistics. If using demo fixtures, label them clearly.

## 4. Report form

Fields:
- Issue category.
- Description.
- Area name.
- Approximate map location (click map to place marker or select from map).
- Severity (optional; default medium).

Interactions:
- Inline validation.
- Character count for description.
- Disabled/loading submit state while saving.
- Success feedback after save.
- Error feedback with retry path.

Privacy helper text:
“Choose an approximate public location. Do not enter your house number, phone number, or other personal information.”

## 5. Report list/card

Each card should show:
- Category label.
- Area.
- Description excerpt.
- Submitted date/time.
- Status.
- Severity.
- Confirmation count.

Clicking a card opens details.

## 6. Map

- Default view centred on Karachi at an approximate city-level zoom.
- Markers represent reports from the database.
- Marker popup includes category, area, short description, and confirmation count.
- Filters must stay in sync with the report list.
- Add a list alternative for users who cannot use the map.

## 7. Report detail

Show full description, category, area, approximate location, date, status, severity, AI summary if present, and confirmation count.

Confirmation action label:
“Confirm this issue affects my area”

Supporting text:
“Community confirmations are not official verification.”

## 8. Required UI states

For every data-backed screen:
- Loading.
- Success/content.
- Empty.
- Error.

## 9. Responsive behaviour

- Mobile: single-column layout; map can appear above or below the feed.
- Desktop: dashboard may use a two-column layout.
- Forms must not overflow horizontally.
- Controls must be usable with touch and keyboard.
