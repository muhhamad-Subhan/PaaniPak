# Anonymous Identity — Tasks

- [x] Configure Supabase browser client with public environment values only. **Done when:** no secret key is bundled.
- [x] Implement anonymous session restore/create service. **Done when:** fresh and returning sessions both produce a user.
- [x] Gate report and confirmation writes on a valid session. **Done when:** failed initialization shows a recoverable message.
- [ ] Verify RLS derives identity from `auth.uid()`. **Done when:** spoofed identity inserts are rejected and IDs remain hidden in UI.
