# Realty AI · EstateFlow AI

**Leasing AI MVP: AI reads, extracts, summarizes and drafts. People decide.**

Realty AI (UX brand **EstateFlow AI**) is an AI layer that sits on top of today's manual rental-leasing process. It reads listing-site inquiry emails, runs the text-message screening conversation, understands replies about tours, prepares self-tour approval packets, and turns RentSpree applications into landlord-ready drafts.

No lead is rejected, no self-tour is approved and no landlord email is sent without an agent.

> **Status (Dec 2026):** Sprint 0 (enablers and setup). A clickable **dashboard prototype with fictional sample data** exists and covers every planned screen. The production enablers and the 13 AI stories have not been built yet. See [Where we are](#where-we-are).

---

## Contents

- [The problem](#the-problem)
- [What the MVP does](#what-the-mvp-does)
- [Non-negotiable guardrails](#non-negotiable-guardrails)
- [Renter journey](#renter-journey)
- [Dashboard prototype](#dashboard-prototype)
- [Architecture](#architecture)
- [Backlog: 5 epics, 13 AI stories](#backlog-5-epics-13-ai-stories)
- [Enablers](#enablers)
- [Release plan](#release-plan)
- [Success metrics and go/no-go](#success-metrics-and-gono-go)
- [Quality and evaluation](#quality-and-evaluation)
- [Out of scope](#out-of-scope)
- [Open decisions and risks](#open-decisions-and-risks)
- [Where we are](#where-we-are)
- [Repository layout](#repository-layout)

---

## The problem

Rental leasing runs by hand today. Agents read listing-site inquiry emails, retype lead details, run the screening conversation by text, schedule tours, approve self-tours and write up RentSpree applications for landlords.

The PRD goals are: a faster first response, less retyping, screening done for the agent, agent time saved, replies understood, a faster landlord hand-off, and compliance.

## What the MVP does

| AI does | People do |
|---|---|
| Classifies listing-site emails and extracts lead details | Approve or decline every lead |
| Runs the fixed text-message screening script | Approve or decline every self-tour |
| Interprets replies about tour times, cancellations and interest | Choose the landlord recommendation and send the email |
| Prepares one-tap self-tour approval packets | Release lockbox codes (manual in the MVP) |
| Summarizes RentSpree reports into a landlord email draft | Send RentSpree invites (manual in the MVP) |

A **rules-based workflow engine** owns the inbox, SMS, calendar and database. The AI services only read and draft, and they return strict JSON.

## Non-negotiable guardrails

From the PRD. Both the prototype and the product are built to these.

| # | Guardrail | Carried by |
|---|---|---|
| G1 | **No AI rejection, scoring or ranking.** Only an agent sets Declined, and the system enforces it. | AI-05 |
| G2 | **Same script for every lead.** Same screening questions, in the same order. | AI-03, AI-04 |
| G3 | **STOP by rules first.** STOP keywords are handled by fixed rules before any AI. | AI-06, E3 |
| G4 | **Flag missing data, never guess.** Every number traces back to its source. | AI-02, AI-13 |
| G5 | **Agent approval before anything leaves.** Nothing goes to a landlord, and no lockbox code is released, without an agent. | AI-11, AI-13 |
| G6 | **Texts come from the agent's assistant.** Every text says so. | AI-03 |

Leads show **"Ready for review"** plus neutral **Check items**. They never show a number, a rank or a verdict. Model confidence appears only on a classification (an email category or a text intent), never as a rating of a person. If the system account attempts an agent-only action, the store refuses it and writes the refused attempt to the audit log.

## Renter journey

```
 1 Inquiry ──► 2 Classify & extract ──► 3 Screening by text ──► 4 Ready for review ──► 5 Tour scheduling
   (rules)       (AI-01, AI-02)           (AI-03, AI-04, AI-06)    AGENT DECIDES (AI-05)   (AI-07, AI-08)
                                                                                                │
10 Landlord draft ◄── 9 RentSpree application ◄── 8 Applicant emails ◄── 7 Post-tour ◄── 6 Self-tour approval
   AGENT DECIDES        (manual in MVP, E6)          (AI-12)              (AI-09)          AGENT DECIDES
   (AI-13, E6)                                                                             (AI-11, AI-10)
```

There are 10 steps: 5 AI steps, 3 agent decisions, 1 manual step and 1 rules step. The system account cannot make any of the three agent decisions.

## Dashboard prototype

The prototype is a single-page app with hash routes. It runs on **fictional demo data** with a demo clock set during the planned pilot (Thu, Mar 4, 2027). No calendar, SMS or inbox is connected. Bookings and local notes are kept in the browser only.

### Workspace

| Screen | Route | What it shows |
|---|---|---|
| Dashboard | `#/` | "Needs you now" decision list, pilot numbers, today's tours, newest leads, activity, workflow counts, pipeline and trends, pilot go/no-go tracker |
| Leads inbox | `#/leads` | Every lead by stage and source, with filters, flags, saved views and keyboard navigation (↑ ↓ Enter X) |
| Lead detail | `#/leads/L-1001` | Extracted fields, screening answers marked "stated by lead", neutral AI summary, agent decision, SMS thread, audit trail |
| Review queue | `#/review` | Low-confidence AI output to confirm or correct. Each correction becomes an evaluation example |
| Tours | `#/tours` | Weekly calendar with 30-minute buffers, self-tour approval packets, post-tour follow-ups |
| Applications | `#/applications` | Six-stage application pipeline and landlord drafts |
| Application detail | `#/applications/L-1001` | Applicants, RentSpree summary (verified vs stated), checks, missing documents, landlord email draft |
| Properties | `#/properties` | Pilot and non-pilot units, occupancy, lockbox and self-tour readiness |
| Property detail | `#/properties/P-101` | Listing facts, pet and occupancy limits, owner criteria, leads pipeline, per-state AI-10 switch |
| AI controls & compliance | `#/controls` | Per-story switches, confidence thresholds, the "Pause all outbound SMS" rollback switch, compliance monitor, quality and cost, audit log |

### Project

| Screen | Route | What it shows |
|---|---|---|
| Project overview | `#/project` | PRD, success metrics, scope, guardrails, users, renter journey, realtor workflow, delivery steps, source inventory |
| Backlog & architecture | `#/project/backlog` | 5 epics, 13 AI stories with spec detail, enablers, architecture and data model |
| Release plan | `#/project/plan` | Timeline, Sprint 0 checklist, milestones, dependencies, team and RACI |
| Test, UAT & go-live | `#/project/quality` | Test layers, evaluation sets, UAT scripts U1–U13, go/no-go, go-live checklist, monitoring |
| Risks, decisions & costs | `#/project/risks` | Blocking decisions, document conflicts, risk register, tooling costs, integration notes |

Project pages use the real calendar date. Workspace pages use the demo clock.

## Architecture

```
            ┌──────────────────────────── Rules-based workflow engine ───────────────────────────┐
 Listing    │  Inbox poll (3 min) · SMS + STOP rules (10DLC) · Calendar · Lead tracker DB + audit │
 emails ───►│  Feature flag per AI story · Confidence thresholds · Review queue                    │
 SMS   ◄───►│                                                                                    │
            └───────────────┬───────────────────────────────────────────────▲────────────────────┘
                            │ input                                strict JSON │
                            ▼                                                  │
     ┌──────────────── AI services (read / extract / summarize / draft only) ─────────────────┐
     │ Email classifier        AI-01                      small, fast model  threshold 0.80   │
     │ Lead extractor          AI-02                      small, fast model  threshold 0.80   │
     │ Screening conversation  AI-03, AI-04               mid-size model     threshold 0.80   │
     │ Inbound-text intent     AI-06, 07, 08, 09, 12      small, fast model  threshold 0.85   │
     │ Summarizer / drafter    AI-05, AI-11, AI-13        mid-size model     threshold 0.80   │
     │ Photo check             AI-10 (not deployed)       vision / ID vendor threshold 0.85   │
     └─────────────────────────────────────────────────────────────────────────────────────────┘
                            │
                            ▼
                Agent console: review queue, approve / decline, edit-and-send
```

- Output **at or above** its threshold continues. Output **below** it goes to the agent's review queue.
- Turning a story **off** never drops work. The work goes to the review queue instead.
- **Rollback:** turn off the affected story, or pause all outbound SMS with one switch. Agents are notified within 15 minutes. Fix the problem, re-run the evaluation set, then switch back on after product owner approval.
- Any prompt or script change re-runs the evaluation set before it goes live.

Fixed rules: screening script v1.3, `stop-keywords@v1`, `opt-out-confirmation@v1`, 1 re-ask per question, 30-minute tours with a 30-minute buffer between properties, a post-tour check-in 60 minutes after the tour, a no-show rule at tour time + 15 minutes, and at most 2 photo re-upload requests.

## Backlog: 5 epics, 13 AI stories

There are 6 Must, 6 Should and 1 Could stories. All are **To Do**.

| Story | Title | Priority | Sprint | AI service | Evaluation target |
|---|---|---|---|---|---|
| **EP-AI-01** | **Lead Intake Intelligence** | | | | |
| AI-01 | Classify inbound emails as tour requests | Should | S1 | Email classifier | ≥90% recall on unknown-source requests |
| AI-02 | Extract lead details from emails | Must | S1 | Lead extractor | ≥95% field accuracy, 0 invented values |
| **EP-AI-02** | **Conversational Screening Agent** | | | | |
| AI-03 | Run basic screening by text | Must | S2 | Screening conversation | ≥95% fields captured, script order 100% |
| AI-04 | Ask & parse financial questions | Must | S2 | Screening conversation | ≥95% correct values, 0 eligibility statements |
| AI-05 | Summarize screening for agent review (no auto-reject) | Must | S2 | Summarizer / drafter | 0 factual errors (20 leads) |
| AI-06 | Detect opt-out beyond STOP | Must | S2 | Intent router | ≥95% soft opt-out recall, 100% STOP |
| **EP-AI-03** | **Reply Understanding** | | | | |
| AI-07 | Interpret tour-time replies & book | Should | S3 | Intent router | ≥98% correct slot, 0 double-bookings |
| AI-08 | Detect cancel / reschedule intent | Should | S3 | Intent router | ≥95% intent accuracy |
| AI-09 | Classify post-tour replies | Should | S3 | Intent router | ≥95% category accuracy |
| **EP-AI-04** | **Self-Tour Verification Assist** | | | | |
| AI-10 | Photo quality pre-check (no face match in MVP) | Could | S4 | Photo check | Unreadable caught ≥95%, advisory only |
| AI-11 | One-tap self-tour approval packet | Should | S3 | Summarizer / drafter | Approve hidden on occupied units 100% |
| **EP-AI-05** | **Application Intelligence** | | | | |
| AI-12 | Collect adult applicant emails | Should | S4 | Intent router | ≥95% pairs correct, typos confirmed |
| AI-13 | Summarize application, draft landlord email | Must | S4 | Summarizer / drafter | Numbers match source 20/20, never auto-sent |

AI-10 is **off by default**, with a per-state switch (GA, IL, TX, WA), until a legal review of biometric privacy law is complete.

## Enablers

| ID | Enabler | Needed by |
|---|---|---|
| E1 | Inbox read access (poll every 3 min) | AI-01, AI-02 |
| E2 | Lead tracker DB + audit log | AI-01, AI-02 |
| E3 | Two-way SMS with STOP handling (10DLC) | AI-03, AI-04, AI-06 |
| E4 | Calendar free/busy + booking | AI-07, AI-08 |
| E5 | Agent console (review queue, approve/decline, edit-and-send) | AI-05, AI-11 |
| E6 | RentSpree report PDF upload | AI-13 |

## Release plan

Nov 30, 2026 to Mar 15, 2027. There is a holiday break from Dec 21 to Jan 1.

| Phase | Dates | Work |
|---|---|---|
| Sprint 0: Enablers and setup | Nov 30 – Dec 11, 2026 | E1–E5, feature flags, eval sets (~100 emails, 300 texts), 2-week baseline |
| Sprint 1: Lead intake | Dec 14, 2026 – Jan 8, 2027 | AI-01, AI-02, shared intent router |
| Sprint 2: Screening | Jan 11 – Jan 22, 2027 | AI-03, AI-04, AI-05, AI-06 |
| Sprint 3: Replies & tours | Jan 25 – Feb 5, 2027 | AI-07, AI-08, AI-09, AI-11 |
| Sprint 4: Applications | Feb 8 – Feb 19, 2027 | AI-12, AI-13, AI-10 (only if legal approves) |
| UAT | Feb 22 – Feb 26, 2027 | 13 scripts (U1–U13), 2 agents |
| Pilot | Mar 1 – Mar 12, 2027 | 2 agents, 5 properties |

**Milestones:** Kickoff (Nov 30) · **Compliance sign-off (Jan 8, on the critical path)** · Feature complete (Feb 19) · UAT complete (Feb 26) · Pilot start (Mar 1) · Go/no-go (Mar 12) · Full go-live (Mar 15).

**Critical path:** evaluation sets → compliance sign-off → screening agent.
**Slip rule:** if the schedule runs late, AI-10 moves to Release 2 first, then AI-09.

**Team:** PO (part-time), 2 full-stack developers (AI and integrations), 1 QA, 1 lead agent SME (2–3 h/week), and a compliance reviewer as needed.

## Success metrics and go/no-go

| ID | Goal | Metric | MVP target | Pilot go/no-go |
|---|---|---|---|---|
| SM-1 | Faster first response | Inquiry email → first text | < 5 min for 95% of leads | 95% first text < 5 min |
| SM-2 | Less retyping | Lead fields extracted correctly | ≥ 95%, 0 invented values | Accuracy at target |
| SM-3 | Screening done for the agent | Leads finishing screening by text | ≥ 60% | — |
| SM-4 | Agent time saved | Agent minutes per lead to tour booked | 50% below baseline | Agent time −30% or better |
| SM-5 | Replies understood | Inbound text intent accuracy | ≥ 95% | Accuracy at target |
| SM-6 | Faster landlord hand-off | Time to prepare landlord summary | < 10 min | — |
| SM-7 | Compliance | Opt-outs honored / auto-rejections | 100% / 0 | 0 violations |

The go/no-go also requires fewer than 2% failed sends, and both agents must say they would keep using the product. If compliance fails, the pilot stops that day. Otherwise, if criteria are not met, the pilot is extended by one week.

## Quality and evaluation

| Layer | Runs | Pass bar |
|---|---|---|
| TL-1 Unit / integration | Every build | — |
| TL-2 AI evaluation sets (one per story) | Every prompt or model change, and weekly in production | Story target |
| TL-3 Guardrail tests | Every build | **100%** |
| TL-4 End-to-end | Each sprint demo | — |
| TL-5 UAT (U1–U13) | Feb 22 – Feb 26, 2027 | No open blocker or critical bugs |

The evaluation sets range from 15 self-tour packets to 150 opt-out texts. Agent corrections in the review queue are logged as new evaluation examples.

## Out of scope

These stay manual or move to Release 2:

- Lockbox codes
- Duplicate merge
- Reminder and cold-lead timers
- RentSpree invites and reminders
- Landlord reminders
- Deposit and move-in
- Face matching (AI-10 phase 2)

Also outside the 13-story MVP: FMLS/MLS import, multi-platform listing distribution, reports, and sign-in.

## Open decisions and risks

**Blocking decisions (PRD open questions; none answered yet)**

| # | Question | First blocks |
|---|---|---|
| Q2 | SMS provider and number, 10DLC registration | Sprint 0 (E3) |
| Q3 | Google or Microsoft 365 calendar | Sprint 0 (E4) |
| Q5 | Who signs off compliance (fair housing, TCPA, FCRA) | Sprint 0 (compliance package, due Jan 8) |
| Q1 | Pilot states and properties | Sprint 2 |
| Q6 | Owner's written screening criteria per pilot property | Sprint 2 |
| Q4 | RentSpree partner/API access | Sprint 4 |

**Document conflicts to resolve:** the main one (high severity) is that the earlier UX draft and MVP list show a 0–100 AI lead score with GO/REVIEW/NO-GO labels. This conflicts with guardrail G1. The prototype follows the PRD and shows no scores. The other conflicts are about product shape (leasing assistant vs listing platform), differing lead-source lists, and the agent-time target (−50% goal vs −30% go/no-go threshold).

**Risks (from the PRD):** listing email formats change · AI misreads a reply · a fair housing or TCPA complaint · no RentSpree API (mitigated by E6 PDF upload) · biometric privacy laws · the holiday break slows Sprint 1.

## Where we are

| Area | Status |
|---|---|
| Product requirements, backlog, functional specs (13 drafts for review) | Done (plan documents dated Nov 19, 2026) |
| Dashboard prototype with fictional sample data (workspace + project pages) | Done, with a walkthrough generated Dec 2, 2026 |
| Sprint 0 enablers, feature flags, eval sets, baseline | Not started |
| AI stories AI-01 – AI-13 | To Do |
| Evaluation results, UAT, pilot | Not run |

**Next steps:**
1. Answer the blocking questions, starting with Q5 (compliance owner) and Q2 (SMS / 10DLC).
2. Build the Sprint 0 enablers.
3. Build the evaluation sets.
4. Send the compliance package by Jan 8, 2027.

## Repository layout

```
realtyai/
├── README.md        This file
├── dashboard/       Angular UI for the agent console and project pages (sample data, no backend)
├── docs/            PRD, release plan, functional specs, prototype walkthrough (planned)
└── src/             Workflow engine, AI services (planned, from Sprint 0)
```

To run the dashboard: `cd dashboard`, then `npm install` and `npm start`. See [dashboard/README.md](dashboard/README.md).

---

*All names, addresses and numbers in the prototype are fictional demo data.*
