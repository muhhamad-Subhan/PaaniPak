# PaaniPak Implementation Tasks

Complete tasks in order unless a dependency is explicitly marked otherwise. Check a task only after its acceptance condition is met.

## Foundation

- [ ] Initialize React/Vite JavaScript app and add required dependencies. **Done when:** the app starts locally using documented commands.
- [ ] Add routing, shared layout, navigation, and responsive base styles. **Done when:** dashboard, map, and report routes render and primary navigation works.
- [ ] Add `.env.example` and local setup documentation with placeholder values only. **Done when:** a developer can identify the required configuration without any committed secret.

## Backend and security

- [ ] Configure Supabase client and anonymous session service. **Done when:** a fresh visitor can establish a session without email registration.
- [ ] Apply reports/confirmations schema, constraints, indexes, and RLS. **Done when:** public reads work and inserts are tied to the authenticated identity; public update/delete is unavailable.
- [ ] Implement report create/list/detail and confirmation services. **Done when:** reports persist and duplicate confirmations are handled with a friendly message.
- [ ] Add frontend validation for category, description length, area, approximate coordinates, and severity. **Done when:** invalid values are blocked with field-level messages and database constraints remain authoritative.

## Product experience

- [ ] Build report form and successful submission feedback. **Done when:** a valid report is saved and discoverable without losing form data after a recoverable failure.
- [ ] Build dashboard counts and newest-first report feed. **Done when:** counts are based on backend data and loading, empty, and error states are present.
- [ ] Build report detail view and community confirmation action. **Done when:** full report details and confirmation count display, with clear non-verification wording.
- [ ] Build map markers and report popups. **Done when:** valid saved reports appear at approximate locations and users can open matching details.
- [ ] Add category/status filters synchronized between feed and map. **Done when:** filters update both and empty filtered results are explained.
- [ ] Verify mobile layout and keyboard access. **Done when:** primary workflows work at narrow and desktop widths without horizontal overflow or hover-only actions.

## Enhancements

- [ ] Add English, Urdu, and Roman Urdu UI translations. **Done when:** language switching works in the main workflows, Urdu is RTL, and Roman Urdu is LTR.
- [ ] Add optional server-side AI summary/category suggestion. **Done when:** output is schema-validated and labelled; malformed output or provider failure does not affect saved reports.

## Release readiness

- [ ] Run all applicable checks from `Testing-Plan.md`. **Done when:** submission, browsing, map, confirmation, filters, validation, security, and UX scenarios pass.
- [ ] Prepare deployment configuration and deploy if service access is available. **Done when:** a fresh browser session can complete the core flow on the deployed URL.
- [ ] Label all seeded/sample records as demo data. **Done when:** no fabricated report is presented as a real incident.
