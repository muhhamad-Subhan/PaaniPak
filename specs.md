# PaaniPak Project Specification

## Purpose

PaaniPak is a community reporting and information platform for water and rain-related issues in Karachi. It helps residents share reports with an approximate location and lets others browse reports and indicate that an issue also affects their area. It is not an emergency-response service, an official verification system, or a guarantee of repair.

## Users

- Karachi residents who want to report or discover a local issue.
- Community volunteers who want to understand the distribution of reports.
- Demo reviewers evaluating the main reporting and browsing workflow.

## Core product requirements

- Users can submit a report without email registration, using an anonymous Supabase session.
- A report contains one supported category, a 10–1000 character description, an area name, an approximate map location, and optional severity.
- Supported categories are water shortage, pipeline leak, urban flooding, water accessibility, and other water/rain issue.
- Reports persist in Supabase PostgreSQL and appear in a newest-first feed and on a Leaflet map.
- Users can open report details, filter by category and status, and confirm once per anonymous account that an issue affects their area.
- Dashboard counts come from stored reports. Loading, empty, and recoverable error states are provided.
- The responsive interface supports English, Urdu, and Roman Urdu. Urdu uses right-to-left layout; English and Roman Urdu use left-to-right layout.
- Optional AI may provide a neutral summary and category suggestion after report save. AI is advisory, clearly labelled, and cannot block the core workflow or overwrite user content.

## Data, privacy, and trust rules

- Reporter and confirmer IDs come from the authenticated session, never from form input.
- Reporter identity is not displayed publicly.
- Ask for approximate public locations only; do not request phone numbers, CNICs, or exact home addresses.
- Karachi coordinate bounds are a coarse input guardrail, not proof of location or report truth.
- Community confirmations are not official verification.
- User-submitted reports remain open unless a trusted moderation process is introduced. Public users cannot change status or delete reports.
- Never present fabricated demo data as real incidents. Label sample data clearly.
- Keep service-role and Gemini API secrets server-side; never bundle them in browser code.

## Out of scope

Government or utility integrations, emergency dispatch, guaranteed response, flood prediction, IoT sensors, push notifications, live tracking, public comments, media uploads, private messaging, and an admin moderation dashboard are outside the MVP.

## Technical baseline

Use React with Vite and JavaScript/JSX, Supabase Auth and PostgreSQL with Row Level Security, Leaflet/React Leaflet, and an OpenStreetMap-compatible tile provider that follows its usage rules. Host the frontend on Vercel or another static host. Gemini integration, if configured, runs through a server-side function.

## Supporting specifications

These existing files contain detailed requirements and remain references for this summary:

- `Client-Brief.md` — product context, users, goals, and scope.
- `Product-Specification.md` and `User-Stories-and-Acceptance-Criteria.md` — features and acceptance outcomes.
- `Tech-Requirements.md`, `Architecture.md`, `API-Contracts.md`, and `Database-Schema.sql` — implementation, data, and security details.
- `UI-Requirements.md` and `AI-Requirements.md` — interface and optional AI behaviour.
- `Testing-Plan.md` and `12-Hour-Execution-Plan.md` — verification and suggested delivery sequence.
- `Decisions-and-Assumptions.md` — confirmed direction and implementation assumptions.
