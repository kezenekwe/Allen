# Allen — Project Documentation

Allen is a personal productivity app implementing David Allen's **Getting Things Done (GTD)** methodology. It serves as the user's trusted external brain for capturing, clarifying, organizing, and reviewing all commitments.

## Project Status
**Phase:** Phase 0 — Foundation (Steps 1-2 complete, Step 3 pending)
**Stage:** Scaffolded. Next.js 16 + Supabase SSR wired up. Awaiting Supabase project credentials + Vercel deploy.

## Important: Next.js 16 Breaking Changes
This project uses **Next.js 16** which has significant changes from v14/v15:
- `middleware.ts` is **deprecated** → use `proxy.ts` with exported `proxy()` function
- `cookies()` is **async** — always `await cookies()`
- New `unauthorized()` / `forbidden()` functions for auth errors
- Auth pattern: DAL with `verifySession()` using `getClaims()` (local JWT validation, no network call)
- Do NOT use `getSession()` for auth decisions (unverified, reads from cookie only)
- Use `getClaims()` for proxy/middleware auth checks, `getUser()` only when fresh DB data is needed

## Problem Statement
Knowledge workers are overwhelmed by commitments scattered across email, notes, and their heads. Existing todo apps are either too simple (flat lists) or too complex (team project managers). Allen bridges the gap with a personal GTD system: capture everything, process it through a decision tree, and maintain a set of trusted lists that replace mental overhead.

## Target Users
Knowledge workers and productivity seekers (engineers, managers, consultants) who are overwhelmed and want a system — whether or not they've read GTD. The UI uses plain English alongside GTD terms; no GTD vocabulary assumed.

## Platform
**Web app** (Next.js). Mobile and desktop deferred post-MVP.

## GTD Workflow (core mental model)

```
"Stuff" → Inbox → Is it actionable?
  NO  → Trash | Someday/Maybe | Reference
  YES → What's the next action?
          < 2 minutes? → Do it now
          Delegate?    → Waiting For (person + date)
          Defer?       → Calendar (specific time) OR Next Actions (ASAP)
          Multi-step?  → Create a Project, define its next action
```

Weekly Review closes the loop: empty inbox, verify every project has a next action, follow up on Waiting For items, activate anything from Someday/Maybe.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Frontend | Next.js (React) |
| Styling | Tailwind CSS |
| Backend | Next.js API routes |
| Database | PostgreSQL via Supabase |
| Auth | Supabase Auth (Google OAuth + email/password) |
| Hosting | Vercel |

## MVP Feature List

### Core (ship nothing until these work well)
1. **Inbox capture** — fast single-field entry (< 3 sec to log)
2. **Process flow** — GTD decision tree walked per inbox item
3. **Six core lists** — Inbox, Next Actions, Projects, Waiting For, Calendar, Someday/Maybe
4. **Project → Next Action link** — every project surfaces its current next action
5. **Contexts** — tag next actions with @context (@work, @home, @phone, @computer)
6. **Weekly Review mode** — guided checklist through all lists
7. **Auth + persistence** — Supabase Auth, data survives refresh
8. **Reference storage** — searchable notes/links, read-only from workflow

### Supporting (after core is solid)
- Due dates on Calendar items
- Bulk process inbox items
- Keyboard shortcuts
- Search across all lists

## Non-Goals (explicitly deferred)
- Mobile native app
- Calendar sync (Google/Apple)
- Email integration (Gmail capture)
- Recurring tasks
- Team / sharing features
- AI features
- Time tracking / analytics
- Notifications / reminders
- Offline / PWA
- Import from Todoist/Notion

## MVP Success Criteria
A user can:
1. Dump 10 items into Inbox in < 2 minutes
2. Process those items through the decision tree with zero confusion
3. See a clean Next Actions list filtered by context
4. Complete a guided Weekly Review
5. Trust the system enough to not keep a parallel list elsewhere

## Data Model (planned)

### Core entities
- `users` — auth, managed by Supabase
- `items` — universal record for any piece of "stuff"
  - `id`, `user_id`, `title`, `notes`, `status`, `list`, `context`, `project_id`, `waiting_for_person`, `due_date`, `created_at`, `updated_at`
- `projects` — multi-step outcomes
  - `id`, `user_id`, `title`, `notes`, `status`, `next_action_id`
- `weekly_reviews` — log of completed reviews
  - `id`, `user_id`, `completed_at`, `notes`

### Item `list` enum values
`inbox` | `next_actions` | `projects` | `waiting_for` | `calendar` | `someday_maybe` | `reference` | `trash`

## Directory Structure (planned)
```
allen/
├── app/                  # Next.js App Router
│   ├── (auth)/           # Login / signup pages
│   ├── (app)/            # Protected app shell
│   │   ├── inbox/
│   │   ├── next-actions/
│   │   ├── projects/
│   │   ├── waiting-for/
│   │   ├── calendar/
│   │   ├── someday-maybe/
│   │   ├── reference/
│   │   └── weekly-review/
│   └── api/              # API routes
├── components/
│   ├── ui/               # Primitive components
│   ├── inbox/
│   ├── process/          # GTD decision tree UI
│   └── lists/
├── lib/
│   ├── supabase/
│   └── gtd/              # GTD business logic
├── types/
└── CLAUDE.md
```

## Monetization (Post-MVP)

Allen will have tiered subscriptions. Payments are explicitly deferred from MVP but must be kept in mind when designing the data model and auth layer.

### Planned tiers (provisional)
| Tier | Price | Limits |
|------|-------|--------|
| Free | $0 | Core GTD lists, no Weekly Review history, 1 device |
| Pro | ~$8/mo | Full Weekly Review history, contexts, reference storage, unlimited items |
| (Future) Team | TBD | Shared projects, delegation tracking across users |

### Implementation plan (when ready)
- **Payment provider:** Stripe (Checkout + Customer Portal for self-serve subscription management)
- **Billing model:** Stripe Subscriptions with monthly/annual options
- **Webhook:** Stripe → `/api/webhooks/stripe` to sync subscription status to DB
- **DB additions:** `subscriptions` table — `user_id`, `stripe_customer_id`, `stripe_subscription_id`, `plan`, `status`, `current_period_end`
- **Auth gate:** Middleware checks `subscription.plan` for Pro-only routes/features
- **Free tier enforcement:** Item count limit or feature flags checked server-side

### Design constraint
Keep user auth and DB schema subscription-aware from day one — adding `plan` as a concept to the `users` table (even just `free` by default) avoids a painful migration later.

## Key Design Decisions
- **No AI in MVP** — the GTD system is the value; don't obscure it
- **Solo user only** — "delegate" is a personal Waiting For entry, not real-time collaboration
- **Plain English first** — avoid GTD jargon in UI labels where possible
- **Weekly Review is non-negotiable** — it's what makes GTD a system, not just a list

---
*Last updated: 2026-05-17 | Status: MVP defined, development not yet started*
