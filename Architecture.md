# Solution Architecture

## 1. High-level architecture

```text
Browser (React + Vite)
   |
   | Supabase client (publishable key + anonymous session)
   v
Supabase Auth
   |
   v
PostgreSQL + RLS (reports / confirmations)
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
- `components/` — reusable UI elements and report map.
- `services/` — Supabase report and confirmation calls.
- `utils/` — category labels, date formatting, and validation.
- `i18n/` — translations and direction switching.

### Supabase Auth
Provides anonymous identities so users can submit and confirm without email registration.

### PostgreSQL
Stores reports and confirmations. Row Level Security is the security boundary for browser-accessible database operations.

## 3. Data flow — report submission

1. Frontend ensures an anonymous session exists.
2. User fills out the form and selects an approximate location.
3. Frontend validates fields for quick feedback.
4. Supabase insert sends the report with reporter ID from the authenticated session.
5. Database policies verify the reporter ID against `auth.uid()`.
6. Frontend receives the created report and refreshes the feed and map.

## 4. Data flow — confirmation

1. Frontend ensures a session exists.
2. User selects “Confirm this issue.”
3. Frontend inserts the report ID and authenticated user ID.
4. Unique constraint prevents duplicate confirmation.
5. UI refreshes the confirmation count.

## 5. Deployment

- Frontend: Vercel or another static frontend host.
- Backend/data: Supabase project.
- Map tiles: configured tile provider.
- Configure public environment variables in the hosting dashboard.
- Test the deployed URL in a private/incognito browser session.
