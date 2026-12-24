# Client Brief — PaaniPak

**Document type:** Client product brief  
**Product:** PaaniPak  
**Challenge alignment:** Water and Rain / Paani Alert  
**Primary geography:** Karachi, Pakistan  
**Delivery context:** Solo-developer hackathon MVP

## 1. The situation

Residents can experience water shortages, leaking pipelines, and rain-related flooding, but information about these problems is often scattered across personal messages, social media posts, and informal complaints. It can be difficult for a resident to understand whether an issue is isolated or affecting nearby neighbourhoods too.

We want a simple shared platform that makes community-reported water and rain issues easier to discover and understand.

## 2. The product

PaaniPak is a community-powered reporting and information platform. Residents can submit a report, select the type of issue, mark an approximate location, and describe what is happening. Other residents can browse reports on a map and confirm that an issue is also affecting their area.

The platform should make information more organized and visible. It is not an emergency-response service and does not guarantee that a reported issue will be repaired.

## 3. The problem we want to solve

**Primary problem:** There is no single, easy-to-understand community view of reported water and rain-related problems across the areas represented in the platform.

**User pain points:**
- Residents may not know whether nearby areas are facing the same issue.
- Reports shared through informal channels are difficult to organize and compare.
- People need a quick way to communicate the type, approximate location, and current status of an issue.
- A large list of complaints is hard to interpret without basic filtering and summaries.

## 4. Target users

### Primary: Karachi residents
People who want to report a local water or rain-related issue, or check what has been reported nearby.

### Secondary: Community volunteers
People who want to understand clusters of reported problems and share useful information with neighbours.

### Demo evaluator
A reviewer who needs to understand the problem, use the main workflow, and see a clear demonstration of the product's value.

## 5. Main issue categories

The MVP must support these categories:

1. **Water shortage** — water is unavailable or supply is significantly disrupted.
2. **Pipeline leak** — visible water leakage or suspected pipeline damage.
3. **Urban flooding** — rainwater accumulation or local flooding affecting movement or access.
4. **Water accessibility** — a community has difficulty accessing a reliable water source or distribution point.
5. **Other water/rain issue** — a fallback category when none of the above accurately describes the report.

Do not replace these categories with unrelated categories. Category labels may be translated in the interface, but the stored values must remain stable.

## 6. Core user journey

1. A resident opens PaaniPak.
2. They see a dashboard with recent reports and simple summary counts.
3. They choose **Report an Issue**.
4. They select a category, enter a short description and area name, and mark an approximate location on the map.
5. They submit the report.
6. The report appears in the report feed and on the map.
7. Another resident opens the report and selects **Confirm this issue** if it also affects their area.
8. The dashboard/map reflects the updated community confirmation count.

## 7. Product goals

- Make reporting understandable without technical knowledge.
- Make submitted reports discoverable in a map and feed.
- Help users distinguish issue types.
- Show community confirmations without presenting them as official verification.
- Work on common mobile and desktop browser sizes.
- Support English, Urdu, and Roman Urdu if time permits; English must be complete first.

## 8. What success looks like

The MVP is successful when a first-time user can submit a report without assistance, the report is saved and visible to other users, the map displays its approximate location, and a second user can confirm it.

For the demo, the team should be able to demonstrate this flow reliably using two separate browser sessions or test accounts.

## 9. Out of scope

The following are explicitly not required for the MVP:

- Direct integration with government or utility complaint systems.
- Emergency dispatch, rescue coordination, or guaranteed response times.
- Live IoT water sensors or hardware.
- Automatic flood prediction or weather forecasting.
- Exact household-level address collection.
- Private messaging between residents.
- Public comments, image uploads, or video uploads.
- Admin moderation dashboard, unless the core MVP is already complete.
- Claims that a report has been independently verified by an authority.

## 10. Client priorities

In priority order:

1. Reliable report submission and persistence.
2. Clear report feed and interactive map.
3. Community confirmation flow.
4. Good mobile usability and clear visual hierarchy.
5. Basic dashboard summaries and filters.
6. AI-assisted categorization/summary as an enhancement, not a dependency.
7. Additional languages and visual polish.

## 11. Product tone and visual direction

The interface should feel civic, clear, modern, and trustworthy. Use a dark navy/charcoal foundation with restrained cyan/blue accents and a visible warning colour for high-priority reports. Avoid a game-like or overly flashy interface. Important actions and report status must remain readable.

## 12. Client acceptance statement

I will consider the MVP acceptable when the acceptance criteria in `User-Stories-and-Acceptance-Criteria.md` are met, the app is deployed or can be run locally, and the demo does not rely on fabricated real-world claims.
