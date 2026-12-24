# PaaniPak — Spec-Driven Development Package

Welcome. This is the client handoff package for **PaaniPak**, a community-powered water and rain issue reporting platform for Karachi.

The documents are written as a client brief and a build specification. Treat them as the source of truth for the MVP. If implementation details conflict with a requirement here, raise the conflict before silently changing the product.

## Start here

1. `specs.md` — concise PaaniPak product requirements and links to the detailed specs.
2. `plan.md` — proposed implementation sequence and technical choices.
3. `tasks.md` — ordered implementation checklist with completion criteria.
4. `AGENTS.md` — instructions for coding agents working in this project.
5. `Client-Brief.md` — why the product exists, who it serves, and what success means.
6. `Tech-Requirements.md` — required stack, technical constraints, and quality expectations.
7. `Product-Specification.md` — detailed MVP scope and functional requirements.
8. `User-Stories-and-Acceptance-Criteria.md` — testable user outcomes.
9. `Architecture.md` — proposed system boundaries and data flow.
10. `Database-Schema.sql` — initial Supabase schema and row-level security policies.
11. `API-Contracts.md` — frontend/backend service contracts.
12. `UI-Requirements.md` and `AI-Requirements.md` — interface and optional Gemini behaviour.
13. `Testing-Plan.md`, `12-Hour-Execution-Plan.md`, and `Decisions-and-Assumptions.md` — verification, delivery guidance, and recorded assumptions.

## Product in one sentence

PaaniPak lets Karachi residents report water shortages, pipeline leaks, urban flooding, and water-accessibility problems, then view community-submitted reports on a map and understand patterns through simple summaries.

## MVP boundary

Build a credible reporting and visibility tool. Do **not** claim that PaaniPak dispatches repair teams, verifies government action, predicts floods, or directly resolves water supply problems.

## Development rules

- Build the smallest complete vertical slice first: submit a report → save it → display it in the feed and on the map.
- Use realistic sample data only when clearly labelled **DEMO DATA**.
- Do not expose private keys in browser code.
- Do not collect personal phone numbers, CNICs, or exact home addresses.
- AI output is advisory, not a verified fact.
- If time gets tight, cut optional analytics and AI polish before cutting core report submission, map visibility, or testing.

## Definition of MVP done

A user can submit a valid report, see it appear in the public report list and map, open its details, and confirm that the issue is also affecting their area. The app handles empty, loading, and error states without crashing.
