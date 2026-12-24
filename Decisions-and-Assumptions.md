# Decisions and Assumptions Log

This file separates confirmed product direction from implementation assumptions.

## Confirmed product direction

- Product name: PaaniPak (formerly PaaniWatch in the original handoff documents).
- Primary challenge: Water and Rain / Paani Alert.
- Geography: Karachi.
- Core problem: make community-reported water and rain issues easier to report, discover, and understand.
- Main categories:
  - `water_shortage`
  - `pipeline_leak`
  - `urban_flooding`
  - `water_accessibility`
  - `other`
- MVP includes report submission, public feed, map, details, and community confirmation.
- AI is optional and must not block the core workflow.

## Working assumptions

- A responsive web app is sufficient for the hackathon MVP.
- Supabase anonymous authentication is acceptable for low-friction identity.
- The initial map is centred on Karachi.
- A coarse coordinate boundary is used only to reject obviously unrelated coordinates; it does not verify a report's location.
- No formal moderator/admin workflow is available in the MVP.
- Public users cannot change status after submission.
- Reports and confirmations are public, but reporter identity is private.

## Open decisions for the developer

Resolve these deliberately before implementation if they affect the architecture:

1. **Map location input:** click-to-place marker is preferred; geolocation must not be requested by default.
2. **Report status:** keep `open` for all user-submitted reports unless a trusted moderation process is added.
3. **Confirmation wording:** use “This issue also affects my area,” not “Verified.”
4. **AI category:** show as a suggestion only; never silently replace the user's category.
5. **Language scope:** English is P0; Urdu and Roman Urdu are P2.
6. **Map tile provider:** choose a provider and follow its attribution and usage rules.

## Change control

When changing a P0 requirement:
- Record the change here.
- Update the product spec and acceptance criteria.
- Update database constraints or API contracts if affected.
- Re-test the affected user journey.

Do not quietly change category names in only one layer. The UI, database constraints, validation, and AI allowlist must stay aligned.
