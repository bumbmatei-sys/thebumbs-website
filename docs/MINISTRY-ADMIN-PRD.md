# THEBUMBS Ministry Administration — Product Requirements Document

**Date:** December 16, 2026  
**Status:** Roadmap; first admin implementation under review in PR #61 (depends on partnership onboarding PR #58).  
**Target:** admin.thebumbs.com

## 1. Vision
A lightweight private ministry management system for Matei and Larisa. Reuse actual Harvest V2 UI components and suitable domain logic instead of building another SaaS. Use this ministry as a real-world feedback environment for Harvest. The public website remains a focused ministry and partnership experience, not a public-facing business dashboard.

## 2. Architecture and constraints
- Existing Cloudflare Worker and D1 database; preview data isolated from production.
- Independent ministry data; no Harvest production database coupling, multi-tenancy, subscription billing or Stripe dependency.
- Two separately authenticated administrators, server-side authorization on every private operation, salted password hashes and revocable secure sessions. Never store credentials or password hashes in the repository. Do not expose private contact details on the public site.
- Existing giving providers remain available without registration. Monthly gifts require manual action by partners; there is no automated recurring payment on the site.
- Website partnership submission creates a pending intention and a partner profile automatically, deduplicated by email. Intended, verified and received amounts are distinct.
- Prefer portable schemas, integer minor currency units, explicit currency conversion and auditable financial corrections. No invented receipts or donor statistics.

## 3. Current foundation (implemented in review; deployment and authentication verification pending)
- Overview: verified monthly commitments, money received, active partners and pending intentions.
- Partners: intake, manual profiles, search, verification and status changes.
- Contributions: manual received-payment ledger and audited voids.
- Expenses: planned and actual spending, budget comparison.
- Newsletter: read-only subscriber directory.
- Goals: $6,000 verified monthly support; $27,400 planned Orlando/Tanzania mission budget.
- Responsive Harvest-derived card, table, KPI and CRM formatting components.
- Username/password login, database-backed sessions and throttling. Production provisioning and domain activation remain release gates.

## 4. Product roadmap
### Phase 1 — Reliable funding and launch
- Verify sign-in, authorization, logout, session expiry, rate limits, database migration, preview isolation and admin domain routing. Replace any redundant email-code gate only after secure password authentication is verified.
- Verify intake → pending partner → administrator confirmation → separately reconciled contribution.
- Public funding progress: aggregate only verified active monthly commitments, alongside the $6,000 goal. Clearly distinguish commitments from cash received; exclude paused and pending records. Never expose private partner identities. Hide unavailable data instead of reporting invented zeroes.
- Confirm accessibility and mobile layout. Document backups and restoration.
### Phase 2 — Communication and relationships (priority)
- Newsletter: reuse Harvest editor, audience and campaign patterns. Create, preview, test, send and schedule through Resend; track delivery state, consent and unsubscribes; separate ministry updates from transactional welcome emails. Confirm recipients before sending.
- Unified inbox: capture website contact messages, link to partner/prospect, assign conversation status, reply and keep history; add external channels only as supported.
- Outreach: CRM pipeline for churches, businesses and individuals; contact records, notes, stages, tasks, follow-up dates and outcome history. No automatic unsolicited mass sending.
- Journal manager: draft, edit, preview and publish bilingual EN/RO articles; cover and inline images, audio, metadata, translations, scheduling if supported; preserve existing URLs and published content.
### Phase 3 — Financial and workflow operations
- Financial reports: month-level received income, expenses, balances, verified commitments, funding forecasts clearly labeled as projections, and downloadable reports. Support currency equivalents and corrections.
- Automations: transactional welcome email, optional consent-based monthly manual-giving reminders, internal follow-up reminders, unsubscribe/suppression handling and delivery logs. Never imply automatic charging or create donations from reminders.
### Phase 4 — Website management
- Analytics: privacy-aware visits, journal readership, partnership funnel (start, intention, provider outbound click; never label outbound clicks as confirmed payment), conversion and attribution with consent where required.
- Website editor: approved content fields for mission dates, budget, text, photographs, bilingual variants; draft/preview/publish and revision history. Preserve design, SEO, links and public routes.
- Settings: admin account lifecycle, secure password changes, notification preferences, permissions, audit and data export/deletion.

## 5. Navigation
Workspace: Overview, Inbox.
Relationships: Partners, Outreach.
Finances: Contributions, Expenses, Reports.
Communication: Newsletter, Journal, Automations.
Website: Analytics, Website editor.
Settings: account and workspace configuration.
Only show functional sections; future routes must not masquerade as working features.

## 6. Design principles
- Reuse Harvest V2 code with source references and check dependency/license suitability; adapt SaaS-specific logic to a single ministry.
- Responsive sidebar/mobile navigation, simple forms, readable tables, accessible states; THEBUMBS olive accent.
- Keep the system small; no fake sample records in live environments.
- Keep public site focused on mission, stories and partnership. No forced signup to give.
- Each phase gets a separate reviewable PR, migration plan, test evidence and preview. Production changes follow review; never bypass access controls.

## 7. Success criteria
- A consented website intention appears automatically in admin, and duplicate email profiles are avoided.
- Pending intentions never inflate public support; manual gifts and verified commitments remain independent.
- Both administrators can safely manage real records on a phone.
- Newsletter and reminders respect consent, opt-out and manual giving.
- Journal and site content can ultimately be published without GitHub editing.
- Harvest reuse reduces implementation effort while producing concrete feedback for the main Harvest product.

## 8. Non-goals
Automatic recurring charges, storing payment credentials, public donor directory, replacing Harvest, building a second multi-tenant platform, or migrating ClickUp records without explicit approval.

## Production activation
Keep the admin custom domain behind the existing Cloudflare Access allowlist. On his first visit after verifying the allowlisted email, Matei chooses a fresh password on the site; the Worker checks the signed Access identity and stores only a salted hash. Setup is one-time and cannot reset an existing account. Do not copy preview passwords into production. Larisa's account requires separately verified Access enrollment and individual provisioning.
