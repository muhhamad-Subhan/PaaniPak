# Community Confirmations — Plan

1. Ensure anonymous session before the write.
2. Insert report ID and authenticated user identity through the confirmation service; enforce uniqueness in PostgreSQL.
3. Translate duplicate constraint errors into friendly UI feedback.
4. Refresh or update the count after success and expose it in cards, popups, and details.

**Dependencies:** anonymous identity, confirmation table/RLS, report details/count display.
