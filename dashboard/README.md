# EstateFlow AI dashboard (UI only)

The Leasing AI MVP agent console, built in Angular from the prototype walkthrough (`Realty_AI_Dashboard_Sample_DRAFT.pdf`).
It is **UI only**: no backend, no API calls. Every screen reads typed sample data from `src/app/data/`.
All names, addresses and numbers are fictional demo data.

## Run it

Requires Node 20.19+ (or 22.12+).

```bash
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build to dist/dashboard
```

Routes use hash URLs (`#/leads`, `#/project/plan`), so the built `dist/dashboard/browser` folder works on any static host.

## Stack

- Angular 21: standalone components, signals, new control flow (`@if`, `@for`), `OnPush`, lazy-loaded routes
- `lucide-angular` icons, wrapped in `<app-icon name="...">` (`src/app/shared/icon.ts`). Add new icons to the `ICONS` map.
- Plain SCSS. The design system (tokens, cards, badges, tables, forms, grids) is in `src/styles.scss`.

## Screens

| Route | Page | Folder |
|---|---|---|
| `#/` | Dashboard: needs-you-now, pilot numbers, tours, pipeline, charts | `pages/dashboard` |
| `#/leads`, `#/leads/:id` | Leads list and lead detail (Jordan Ellis `L-1001` has the full record) | `pages/leads` |
| `#/review` | Review queue (low-confidence AI output for an agent to confirm) | `pages/review` |
| `#/tours` | Tours: week calendar, approvals, follow-ups | `pages/tours` |
| `#/applications`, `#/applications/:id` | Applications, landlord drafts, application detail | `pages/applications` |
| `#/properties`, `#/properties/:id` | Properties and property detail | `pages/properties` |
| `#/controls` | AI controls: rollback switch, story switches, thresholds | `pages/controls` |
| `#/project` | Project overview, timeline, scope, guardrails, journey | `pages/project/overview` |
| `#/project/backlog` | Stories, epics, enablers, architecture | `pages/project/backlog` |
| `#/project/plan` | Release plan, Sprint 0 checklist, milestones, dependencies | `pages/project/plan` |
| `#/project/quality` | Tests, eval sets, UAT, go/no-go, go-live, monitoring | `pages/project/quality` |
| `#/project/risks` | Blocking decisions, document conflicts, risks, costs | `pages/project/risks` |

## Folder structure

```
src/
├── styles.scss           Global design system
└── app/
    ├── app.routes.ts     Lazy routes
    ├── layout/shell.*    Sidebar, top bar, mobile drawer
    ├── shared/           icon.ts, ui.ts (stage badge, next step, sparkline), dates.ts
    ├── data/             Sample data: models, leads, properties, workspace, ai, project
    └── pages/            One folder per screen
```

## Sample data and dates

- Workspace pages use a fixed demo clock: **Thu, Mar 4, 2027, pilot day 4 of 12**.
- Project pages use today's real date for countdowns and "blocking now" states (`shared/dates.ts`).
- Ticks, pass/fail records and notes on the Plan, Quality and Risks pages are kept in `localStorage` in your browser only.

To connect a backend, replace the constants in `src/app/data/` with services that return the same interfaces from `data/models.ts`.

## Responsive behaviour

| Width | Behaviour |
|---|---|
| ≤ 1200px | Wide grids drop columns |
| ≤ 1024px | Sidebar becomes a slide-out drawer (menu button). List/detail screens show one pane at a time |
| ≤ 760px | Tours default to list view; the week calendar scrolls sideways |
| ≤ 640px | Tables with `stack-sm` turn into stacked cards; grids go single-column |

## Guardrails the UI follows

- Leads are never scored, ranked or given a verdict. They show a stage and neutral **Check** items.
- Only an agent approves, declines or sends. AI output is labelled as a draft.
- Model confidence appears only on a classification in the review queue, never as a rating of a person.
