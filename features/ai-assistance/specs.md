# AI Assistance — Specification

## Goal
Optionally help residents scan reports using a neutral summary and category suggestion.

## Requirements
- AI is post-submission, optional, and never required for core workflows.
- Server-side function loads the saved report; Gemini key remains a server secret.
- Return a neutral summary of at most 35 words and an allowed category only.
- Do not invent causes, counts, duration, verification, or authority actions. Treat report text as untrusted input.
- Validate output; on timeout, malformed response, or provider error, leave AI fields null and show a non-blocking unavailable state.
- Never automatically modify original description, selected category, status, or severity.

## Acceptance
Valid output is labelled AI-generated; unavailable/invalid AI does not affect report persistence or browsing.

## References
`AI-Requirements.md`, `API-Contracts.md` section 3, `Database-Schema.sql`.
