# API and Service Contracts

This document describes frontend service functions. Supabase JS is the data transport; these are application-level contracts, not a requirement to build a separate REST server.

## 1. Authentication service

### `ensureAnonymousSession()`
**Input:** none  
**Returns:** authenticated Supabase user  
**Behaviour:**
- Return the current session user if a valid session exists.
- Otherwise call anonymous sign-in.
- Throw a safe, user-readable error if sign-in fails.

## 2. Report service

### `createReport(input)`
Input:
```js
{
  category: "water_shortage",
  description: "Water has not been supplied in this area since yesterday.",
  area: "Example neighbourhood",
  latitude: 24.8607,
  longitude: 67.0011,
  severity: "medium"
}
```
The example coordinates and description are placeholders for development only. Do not present them as a real incident.

Rules:
- Do not accept `reporter_id` from the form.
- Ensure the anonymous session exists.
- Insert the report with `reporter_id` taken from the authenticated user.
- Return the inserted report.
- Surface validation/backend errors safely.

### `getReports(filters)`
Input:
```js
{
  category: "all",
  status: "all",
  search: ""
}
```
Rules:
- Fetch reports newest first.
- Apply only filters that are set.
- Return an array, including an empty array when no reports exist.

### `getReportById(reportId)`
Returns one report and its confirmation count (or the report plus a separate count query).

### `confirmReport(reportId)`
Rules:
- Ensure an anonymous session exists.
- Do not accept `user_id` from the form.
- Insert report ID and authenticated user ID.
- Handle unique-constraint duplicate errors with a friendly “You already confirmed this report” message.

### `getConfirmationCount(reportId)`
Returns the number of confirmation rows for the report.

## 3. AI function contract (optional)

### Request
```json
{
  "reportId": "uuid"
}
```

The server-side function should load the saved report itself, rather than trusting a browser-supplied description as authoritative.

### Successful response
```json
{
  "available": true,
  "summary": "A short neutral summary of the reported issue.",
  "suggestedCategory": "pipeline_leak"
}
```

### Failure response
```json
{
  "available": false,
  "message": "AI analysis is currently unavailable."
}
```

The AI function must validate the category against the fixed allowlist. It must not change the user's original category or description automatically.

## 4. Error handling

Expected user-facing cases:
- Session initialization failed.
- Required field missing.
- Invalid coordinate or category.
- Report save failed.
- Report already confirmed by this user.
- Map tile service unavailable.
- AI analysis unavailable.

Never show raw API keys, SQL details, or full server stack traces to the user.
