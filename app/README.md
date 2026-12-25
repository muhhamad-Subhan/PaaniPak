# PaaniPak App

React and Vite application for PaaniPak. Product requirements and feature plans are in the parent folder.

## Local setup

1. Install Node.js 20.19+ or 22.12+.
2. Install packages with `npm install`.
3. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (the publishable/anon key).
4. In Supabase, enable anonymous sign-ins, then run `../Database-Schema.sql` in the SQL Editor.
5. Start the development server with `npm run dev`.

The browser app only uses the public project URL and publishable/anon key. Never put a service-role key or other server credential in `.env`, a `VITE_` variable, or browser code.

## Available commands

- `npm run dev` — start the development server.
- `npm run build` — create a production build in `dist/`.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run the configured Oxlint checks.

The Supabase client is initialized in `src/lib/supabaseClient.js`. It remains `null` until both public environment values are configured.
