# PaaniPak Implementation Plan

This plan describes the intended build. It does not mean the application has already been implemented.

## Phase 1 — Project foundation

- Create a React/Vite JavaScript app and install the dependencies required by the specs.
- Add app entry point, routing, global layout, navigation, and responsive styling foundation.
- Add `.env.example` with placeholder Supabase settings and document local setup.

## Phase 2 — Supabase and report services

- Configure the Supabase browser client using only the publishable/anon key.
- Apply the documented PostgreSQL schema, constraints, indexes, grants, and RLS policies.
- Implement anonymous session restoration, report creation, report listing/detail retrieval, and confirmation operations.
- Validate the form in the UI and rely on database constraints as the final data boundary.

## Phase 3 — Core user journeys

- Build dashboard summaries, recent report cards, report form, report detail view, and confirmation interaction.
- Build the Leaflet report map with approximate report markers and marker summaries.
- Keep feed and map filters synchronized; ensure the report list remains useful if map tiles fail.
- Add loading, success, empty, validation, duplicate confirmation, and recoverable error states.

## Phase 4 — Languages and optional AI

- Add English, Urdu, and Roman Urdu translations; set RTL direction for Urdu and preserve form state when switching language.
- Add the optional server-side Gemini function only after the core flow works. Load the saved report server-side, validate structured output, and show AI failure without blocking reports.

## Phase 5 — Verification and delivery

- Run the manual acceptance, validation, security, and UX checks in `Testing-Plan.md`.
- Fix demo blockers and document any required environment setup.
- Deploy the frontend if hosting access is available; configure secrets only in appropriate server-side settings.
- Test the deployed site in a fresh browser session and clearly label any demo records.

## Technical choices

- React + Vite, JavaScript/JSX, organized CSS, and React Router for the multi-screen experience.
- Supabase anonymous auth and PostgreSQL with RLS for identity and persistence.
- Leaflet and an OpenStreetMap-compatible tile provider for approximate locations.
- Gemini only through a server-side function, with AI disabled gracefully when credentials or service are unavailable.
