# Anonymous Identity — Plan

1. Configure Supabase client from public URL and publishable/anon key.
2. Implement `ensureAnonymousSession()` to return the existing user or sign in anonymously.
3. Call it before report creation and confirmation; keep session errors safe and user-readable.
4. Enforce identity in database RLS checks and verify browser input cannot override it.

**Dependencies:** Supabase project with anonymous auth enabled and schema/RLS applied.
