# 12-Hour Solo Build Plan

This is a risk-first plan. Keep the core workflow working before adding impressive extras.

| Time | Goal | Deliverable |
|---|---|---|
| 0:00–0:30 | Project setup | React app runs; dependencies installed; Git initialized |
| 0:30–1:15 | Supabase setup | Project created; anonymous auth enabled; schema/RLS applied |
| 1:15–2:45 | UI skeleton | Navigation, dashboard layout, report form |
| 2:45–4:00 | Report backend | Anonymous session, create report, fetch reports |
| 4:00–5:15 | Report feed/details | Cards, detail view, loading/empty/error states |
| 5:15–6:30 | Map | Leaflet map, report markers, marker popup |
| 6:30–7:15 | Confirmation | Unique confirmation flow and count |
| 7:15–8:00 | Filters and dashboard | Category/status filters and real counts |
| 8:00–9:00 | AI enhancement | Gemini Edge Function if core is stable; otherwise improve UX |
| 9:00–10:00 | Responsive polish | Mobile layout, validation, accessibility |
| 10:00–11:00 | Testing and fixes | Run the acceptance checklist; fix demo blockers |
| 11:00–12:00 | Deploy and pitch | Deploy, test deployed URL, prepare 2-minute demo |

## Cut line if behind schedule

Cut in this order:
1. Charts beyond basic counts.
2. Urdu and Roman Urdu translations.
3. AI summary integration.
4. Advanced search.

Do not cut:
- Report persistence.
- Report feed.
- Map markers.
- RLS.
- Basic validation.
- Final end-to-end test.

## Suggested demo sequence (about 2 minutes)

- 0:00–0:20 — Explain the fragmented-reporting problem.
- 0:20–0:45 — Submit a report.
- 0:45–1:05 — Show it in the feed and on the map.
- 1:05–1:25 — Confirm it from a second session.
- 1:25–1:45 — Show filters and summary counts; show AI summary only if implemented.
- 1:45–2:00 — Explain that PaaniPak turns scattered community reports into a shared information view.

## Demo reliability checklist

- Use a stable network.
- Keep a backup local run available.
- Prepare one clearly labelled sample report if the live flow fails.
- Never call sample data real incidents.
- Test the deployed site in a private browser before presenting.
