# Agent Instructions

## Read first

Before changing the project, read `specs.md`, `plan.md`, and `tasks.md`. Consult the linked detailed documents when working on a specific subsystem. The existing detailed specifications are supporting requirements, not obsolete drafts.

## Product rules

- The product name is **PaaniPak**. Use it consistently in new user-facing text and documentation.
- Build the community reporting and visibility tool described in `specs.md`; do not claim official verification, emergency response, guaranteed repair, or flood prediction.
- Preserve the fixed report categories and the English/Urdu/Roman Urdu language requirements.
- Treat confirmations as community signals, not proof.
- Mark sample or fabricated records clearly as demo data.

## Security and data handling

- Keep Supabase Row Level Security enabled for exposed tables.
- Derive reporter and confirmer identities from the authenticated Supabase session. Never trust identity fields supplied by browser forms.
- Do not expose reporter identity in the UI.
- Do not collect phone numbers, CNICs, or exact home addresses. Use approximate public locations.
- Request browser geolocation only after the user activates the location button, and round the selected location before saving it.
- Never put service-role credentials or other server secrets in frontend code, `VITE_` variables, or committed files.
- Keep public users from changing report status or deleting reports unless a future approved specification establishes a trusted workflow.

## Implementation practices

- Follow the stack and sequencing in `plan.md`; complete core report persistence, feed, map, and confirmation before polish.
- Maintain loading, success, empty, and recoverable error states for data-backed screens.
- Keep map and feed filters consistent and preserve the list experience if map tiles are unavailable.
- Preserve form input after recoverable submission errors and prevent duplicate submissions while saving.
- Use visible labels, keyboard-operable controls, readable status/severity labels, and responsive layouts.
- Do not silently change requirements. If a P0 requirement must change, update the relevant specs, acceptance criteria, and data/API contracts together.

## Completion and verification

- Update `tasks.md` only when task acceptance conditions have actually been met.
- Follow `Testing-Plan.md` for manual acceptance, validation, security, and UX checks.
- Report what changed, what was verified, and any configuration or deployment dependency that remains.
