# Technical Requirements — PaaniPak

**Status:** MVP baseline  
**Implementation style:** Spec-Driven Development (SDD)  
**Primary developer:** One developer  
**Target:** Responsive web application

## 1. Required technology

| Layer | Requirement |
|---|---|
| Frontend | React with Vite |
| Language | JavaScript (JSX); TypeScript is optional, not required |
| Styling | CSS modules or organized plain CSS |
| Routing | React Router (optional if only one-page navigation is implemented) |
| Backend/data | Supabase |
| Database | Supabase PostgreSQL |
| Authentication | Supabase anonymous sign-in for report identity |
| Map | Leaflet + React Leaflet |
| Map tiles | OpenStreetMap-compatible tile provider; follow its usage policy |
| Charts | Recharts (optional) |
| Icons | Lucide React |
| Hosting | Vercel or another static frontend host |
| Version control | Git + GitHub |

## 2. Required application behaviour

- The application must load without requiring a user to create an email/password account.
- Before a user submits or confirms a report, initialize or restore an anonymous Supabase session.
- Reports must be persisted in PostgreSQL, not only in browser state.
- The public report feed and map must use database data.
- A report's location must be approximate and user-selected.
- Users must not be able to change the reporter identity submitted by the client.
- A user may confirm a given report only once per anonymous account.

## 3. Security requirements

- Enable Row Level Security (RLS) on all exposed tables.
- Use the Supabase publishable/anon key in the browser. Never use the service-role key in frontend code.
- Validate all required fields in the frontend and enforce constraints in the database.
- Derive `reporter_id` and confirmation `user_id` from the authenticated session, not from user-controlled form fields.
- Do not collect phone numbers, CNICs, passwords, or exact residential addresses.
- Do not allow public users to update report status or delete reports in the MVP.
- Keep error messages useful but do not expose secrets, stack traces, or internal configuration.

## 4. Environment variables

Frontend `.env.local`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
```

Use the exact key name expected by the chosen server-side function runtime. Do not commit real secrets to Git.

## 5. Performance and reliability

- Initial dashboard should remain usable on an average mobile connection.
- Avoid loading unnecessary libraries or large assets on the initial screen.
- Show loading indicators during network requests.
- Show an empty state when there are no reports.
- Show a recoverable error state when the backend is unavailable.
- Prevent duplicate form submissions while a request is in progress.

## 6. Accessibility and usability

- Use semantic headings, buttons, labels, and form controls.
- Every form field must have a visible label.
- Do not communicate severity or status using colour alone.
- Ensure keyboard focus is visible.
- Maintain readable contrast and touch-friendly controls.
- On small screens, the report form and report cards must fit without horizontal scrolling.

## 7. Browser support

Target current versions of Chrome, Edge, and Firefox. Test at a narrow mobile viewport and a desktop viewport.

## 8. Data and map constraints

- Store latitude and longitude as numeric values.
- Validate coordinates against the configured Karachi demo bounds in the database and UI.
- Treat bounds as a coarse guardrail, not proof that a report is genuinely from Karachi.
- Display an approximate pin; do not display or request a user's live location by default.
- Map tiles require an internet connection. If tiles fail, the report list must still work.

## 9. Delivery requirements

- Project runs locally using documented commands.
- `.env.example` is committed with placeholder values only.
- Database schema and RLS policies are documented.
- README explains setup, environment variables, and deployment.
- No secrets or personal data are committed.
- A deployed demo URL is provided if hosting is available.
