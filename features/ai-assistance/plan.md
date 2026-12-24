# AI Assistance — Plan

1. Defer this feature until report create, persistence, feed, and map work end-to-end.
2. Add server-side function accepting a saved report ID and loading authoritative report content.
3. Call Gemini with constrained instructions and structured output; validate summary length and category allowlist.
4. Persist only permitted AI fields and display a labelled summary or non-blocking unavailable state.

**Dependencies:** core report workflow, server-side secret configuration, AI database fields.
