# Solution Architecture

## 1. High-level architecture

```text
Browser (React + Vite)
   |
   | Supabase client (publishable key + anonymous session)
   v
Supabase Auth ----------------------+
   |                                |
   v                                v
PostgreSQL + RLS              Supabase Edge Function
   |                                |
   | reports / confirmations        | server-side secret
   |                                v
   |                           Gemini API
   |
   v
React report feed, dashboard, and Leaflet map

OpenStreetMap-compatible tile service
   ^
   |
Leaflet map in browser
```

## 2. Component responsibilities

### Frontend
- `pages/` — route-level screens.
- `components/` — reusable UI elements.
- `services/` — Supabase and AI function calls.
- `hooks/` — reusable data loading/state logic.
- `utils/` — category labels, date formatting, validation.
- `i18n/` — translations and direction switching.

### Supabase Auth
Provides anonymous identities so users can submit and confirm without email registration.

### PostgreSQL
Stores reports and confirmations. RLS is the security boundary for browser-accessible database operations.

### Edge Function
Receives a saved report ID or validated report text, calls Gemini using a server-side secret, validates the response, and writes only the permitted AI fields.

## 3. Data flow — report submission

1. Frontend ensures an anonymous session exists.
2. User fills out the form and selects an approximate location.
3. Frontend validates fields for quick feedback.
4. Supabase insert sends the report without a client-supplied reporter ID.
5. Database policy/trigger or trusted service derives the reporter ID from `auth.uid()`.
6. Frontend receives the created report and refreshes the feed/map.
7. Optional AI analysis runs separately. A failure does not roll back the saved report.

## 4. Data flow — confirmation

1. Frontend ensures a session exists.
2. User selects “Confirm this issue.”
3. Frontend inserts the report ID; database derives `user_id` from `auth.uid()`.
4. Unique constraint prevents duplicate confirmation.
5. UI refreshes the confirmation count.

## 5. Suggested frontend structure

```text
src/
  components/
    Navbar.jsx
    StatCard.jsx
    ReportCard.jsx
    ReportForm.jsx
    ReportMap.jsx
    MapPopup.jsx
    FilterBar.jsx
    LoadingState.jsx
    EmptyState.jsx
  pages/
    Dashboard.jsx
    MapPage.jsx
    ReportPage.jsx
    ReportDetails.jsx
  services/
    supabase.js
    reports.js
    ai.js
  hooks/
    useReports.js
  utils/
    categories.js
    validation.js
    formatDate.js
  i18n/
    index.js
    translations.js
  styles/
    global.css
    dashboard.css
    forms.css
    map.css
  App.jsx
  main.jsx
```

Adjust the structure if a simpler layout helps delivery, but keep UI, data access, and validation responsibilities understandable.

## 6. Deployment

- Frontend: Vercel.
- Backend/data: Supabase project.
- Map tiles: configured tile provider.
- AI: Supabase Edge Function or another server-side endpoint.
- Configure environment variables in the hosting dashboard.
- Test the deployed URL in a private/incognito browser session.
