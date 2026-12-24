# AI Assistance — Tasks

- [ ] Configure server-side Gemini secret, not a frontend variable. **Done when:** secret is unavailable to browser bundles.
- [ ] Implement function that loads saved report by ID. **Done when:** client-supplied text is not treated as authoritative.
- [ ] Validate structured summary/category response. **Done when:** summary is <=35 words and category is allowlisted.
- [ ] Handle timeout, malformed output, and provider errors. **Done when:** report remains available with AI fields null.
- [ ] Display generated text with clear AI label. **Done when:** original report fields remain unchanged.
