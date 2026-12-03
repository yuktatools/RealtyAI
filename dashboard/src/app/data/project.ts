/** Project data from the plan documents dated Nov 19, 2026. */

export const MILESTONES = [
  { no: 'M1', name: 'Kickoff', date: 'Mon, Nov 30, 2026', iso: '2026-11-30', gate: 'Team & accounts', critical: false },
  { no: 'M2', name: 'Compliance sign-off', date: 'Fri, Jan 8, 2027', iso: '2027-01-08', gate: 'Script, opt-out wording, summary format', critical: true },
  { no: 'M3', name: 'Feature complete', date: 'Fri, Feb 19, 2027', iso: '2027-02-19', gate: 'Landlord summaries match reports 20/20; all 13 feature-complete', critical: false },
  { no: 'M4', name: 'UAT complete', date: 'Fri, Feb 26, 2027', iso: '2027-02-26', gate: 'No open blocker/critical bugs', critical: false },
  { no: 'M5', name: 'Pilot start', date: 'Mon, Mar 1, 2027', iso: '2027-03-01', gate: 'UAT exit criteria; no separate gate stated', critical: false },
  { no: 'M6', name: 'Go/no-go', date: 'Fri, Mar 12, 2027', iso: '2027-03-12', gate: 'Compliance 0 violations; accuracy at target; 95% first text < 5 min; agent time −30%+; < 2% failed sends; both agents would keep using it', critical: false },
  { no: 'M7', name: 'Full go-live', date: 'Mon, Mar 15, 2027', iso: '2027-03-15', gate: 'Go-live checklist (9 items)', critical: false },
];

export const PHASES = [
  { code: 'S0', name: 'Sprint 0', title: 'Enablers and setup', dates: 'Nov 30 – Dec 11, 2026', start: '2026-11-30', end: '2026-12-11', work: ['E1', 'E2', 'E3', 'E4', 'E5'], note: 'Feature flags · Eval sets (~100 emails, 300 texts) · 2-week baseline' },
  { code: 'S1', name: 'Sprint 1', title: 'Lead intake', dates: 'Dec 14, 2026 – Jan 8, 2027', start: '2026-12-14', end: '2027-01-08', work: ['AI-01', 'AI-02'], note: 'Shared intent router · Holiday break Dec 21 – Jan 1' },
  { code: 'S2', name: 'Sprint 2', title: 'Screening', dates: 'Jan 11 – Jan 22, 2027', start: '2027-01-11', end: '2027-01-22', work: ['AI-03', 'AI-04', 'AI-05', 'AI-06'], note: '' },
  { code: 'S3', name: 'Sprint 3', title: 'Replies & tours', dates: 'Jan 25 – Feb 5, 2027', start: '2027-01-25', end: '2027-02-05', work: ['AI-07', 'AI-08', 'AI-09', 'AI-11'], note: '' },
  { code: 'S4', name: 'Sprint 4', title: 'Applications', dates: 'Feb 8 – Feb 19, 2027', start: '2027-02-08', end: '2027-02-19', work: ['AI-12', 'AI-13', 'AI-10'], note: 'AI-10 only if legal approves · Feature complete' },
  { code: 'UAT', name: 'UAT', title: 'User acceptance testing', dates: 'Feb 22 – Feb 26, 2027', start: '2027-02-22', end: '2027-02-26', work: [], note: '13 scripts (U1–U13) · 2 agents' },
  { code: 'Pilot', name: 'Pilot', title: 'Two-week pilot', dates: 'Mar 1 – Mar 12, 2027', start: '2027-03-01', end: '2027-03-12', work: [], note: '2 agents · 5 properties' },
];

export const PROJECT_START = '2026-11-30';
export const PROJECT_END = '2027-03-15';
export const BREAK = { start: '2026-12-21', end: '2027-01-01' };

export const ENABLERS = [
  { id: 'E1', title: 'Inbox read access', needs: ['AI-01', 'AI-02'] },
  { id: 'E2', title: 'Lead tracker DB + audit log', needs: ['AI-01', 'AI-02'] },
  { id: 'E3', title: 'Two-way SMS with STOP handling (10DLC)', needs: ['AI-03', 'AI-04', 'AI-06'] },
  { id: 'E4', title: 'Calendar free/busy + booking', needs: ['AI-07', 'AI-08'] },
  { id: 'E5', title: 'Agent console (review queue, approve/decline, edit-and-send)', needs: ['AI-05', 'AI-11'] },
  { id: 'E6', title: 'RentSpree report PDF upload', needs: ['AI-13'], note: 'Not in the Sprint 0 row or checklist' },
];

export const SPRINT0 = [
  { id: 'S0-01', text: 'Accounts and access (AI provider, SMS 10DLC, inbox read, calendar API)', link: '' },
  { id: 'S0-02', text: 'E2 tracker tables', link: 'E2 · needed by AI-01, AI-02' },
  { id: 'S0-03', text: 'E3 two-way SMS with STOP rules', link: 'E3 · needed by AI-03, AI-04, AI-06' },
  { id: 'S0-04', text: 'E1 inbox polling every 3 min', link: 'E1 · needed by AI-01, AI-02' },
  { id: 'S0-05', text: 'E4 calendar read/create/cancel', link: 'E4 · needed by AI-07, AI-08' },
  { id: 'S0-06', text: 'E5 console skeleton', link: 'E5 · needed by AI-05, AI-11' },
  { id: 'S0-07', text: 'Feature flags per AI story', link: '' },
  { id: 'S0-08', text: 'Eval sets (~100 emails 20+/source, 300 texts)', link: 'Critical path · step 1' },
  { id: 'S0-09', text: 'Baseline logging', link: '' },
  { id: 'S0-10', text: 'Compliance package sent (needed by Jan 8)', link: 'Critical path · step 2' },
];

export const DEPENDENCIES: Record<string, { deps: string[]; blocks: string[]; note?: string }> = {
  'AI-01': { deps: ['E1', 'E2', 'Email eval set'], blocks: ['Everything downstream'] },
  'AI-02': { deps: ['E1', 'E2', 'Email eval set'], blocks: ['Everything downstream'] },
  'AI-03': { deps: ['E3', 'Approved script', 'Listing facts'], blocks: ['AI-05', 'AI-07'], note: 'Critical path · step 3' },
  'AI-04': { deps: ['E3', 'Approved script', 'Listing facts'], blocks: ['AI-05', 'AI-07'], note: 'Critical path · step 3' },
  'AI-05': { deps: ['AI-03', 'AI-04', 'E5'], blocks: ['AI-11'], note: 'Critical path · step 3' },
  'AI-06': { deps: ['E3', 'STOP rules', 'Intent router'], blocks: ['Go-live (legal must-have)'], note: 'Critical path · step 3' },
  'AI-07': { deps: ['E4', 'Intent router'], blocks: ['Tours in pilot'] },
  'AI-08': { deps: ['E4', 'Intent router'], blocks: ['Tours in pilot'] },
  'AI-09': { deps: ['Intent router', 'Tour records'], blocks: ['AI-12'], note: 'Slips second if late' },
  'AI-11': { deps: ['AI-05', 'E5', 'Vacancy/lockbox status'], blocks: ['Self-tours in pilot'], note: 'Affected if AI-10 slips' },
  'AI-10': { deps: ['Legal decision', 'Upload link'], blocks: ['AI-11 check items'], note: 'Slips first if late' },
  'AI-12': { deps: ['AI-03 occupants', 'AI-09'], blocks: ['RentSpree invites (manual)'], note: 'Affected if AI-09 slips' },
  'AI-13': { deps: ['E6', 'Owner criteria'], blocks: ['Landlord hand-off'] },
};

export const TEAM = [
  { role: 'PO', count: '1', alloc: 'Part-time', focus: 'Needs info', accountable: 'Scope · Enablers and AI stories · Eval sets · UAT · Go/no-go', responsible: 'Screening script and opt-out wording' },
  { role: 'Developers', count: '2', alloc: 'Needs info', focus: 'Full-stack; AI & integrations', accountable: '—', responsible: 'Enablers and AI stories · Eval sets' },
  { role: 'QA', count: '1', alloc: 'Needs info', focus: 'Needs info', accountable: '—', responsible: 'Eval sets · UAT' },
  { role: 'Lead agent SME', count: '1', alloc: '2–3 h/wk', focus: 'Needs info', accountable: '—', responsible: 'Eval sets · UAT' },
  { role: 'Compliance reviewer', count: 'Needs info', alloc: 'As needed', focus: 'Needs info', accountable: 'Screening script and opt-out wording', responsible: '—' },
];

export const METRICS = [
  { id: 'SM-1', goal: 'Faster first response', metric: 'Inquiry email → first text', target: '< 5 min for 95% of leads', gng: '95% first text < 5 min', by: 'Speed monitor: inquiry → first text (reviewed weekly by the PO after launch)' },
  { id: 'SM-2', goal: 'Less retyping', metric: 'Lead fields extracted correctly', target: '≥ 95%, 0 invented values', gng: 'Accuracy at target', by: 'AI-02 evaluation set (80 emails across 4 formats, 20 with missing fields); agent correction rate per field' },
  { id: 'SM-3', goal: 'Screening done for agent', metric: 'Leads finishing screening by text', target: '≥ 60%', gng: 'No matching criterion', by: 'Needs info' },
  { id: 'SM-4', goal: 'Agent time saved', metric: 'Agent minutes per lead to tour booked', target: '50% below baseline', gng: 'Agent time −30%+', by: '2-week baseline measured in Sprint 0, compared during the pilot' },
  { id: 'SM-5', goal: 'Replies understood', metric: 'Inbound text intent accuracy', target: '≥ 95%', gng: 'Accuracy at target', by: 'Evaluation sets for AI-06 to AI-09; weekly 50-item sample per service' },
  { id: 'SM-6', goal: 'Faster landlord hand-off', metric: 'Time to prepare landlord summary', target: '< 10 min', gng: 'No matching criterion', by: 'Needs info' },
  { id: 'SM-7', goal: 'Compliance', metric: 'Opt-outs honored / auto-rejections', target: '100% / 0', gng: 'Compliance 0 violations', by: 'Compliance monitor: opt-outs honored, blocked Declined attempts, texts after opt-out = 0; full audit log' },
];

export const GUARDRAILS = [
  { id: 'G1', title: 'No AI rejection, scoring or ranking', text: 'AI never rejects, scores or ranks a lead; only an agent sets Declined (enforced in system).', by: ['AI-05'], conflict: true },
  { id: 'G2', title: 'Same script for every lead', text: 'Same screening questions in same order.', by: ['AI-03', 'AI-04'] },
  { id: 'G3', title: 'STOP by rules first', text: 'STOP keywords by fixed rules first.', by: ['AI-06', 'E3'] },
  { id: 'G4', title: 'Flag missing data, never guess', text: 'Missing data flagged, never guessed; every number traces to source.', by: ['AI-02', 'AI-13'] },
  { id: 'G5', title: 'Agent approval before anything leaves', text: 'Nothing to a landlord, no lockbox code released, without agent approval.', by: ['AI-11', 'AI-13'] },
  { id: 'G6', title: "Texts come from the agent's assistant", text: "Texts say they come from the agent's assistant.", by: ['AI-03'] },
];

export const JOURNEY = [
  { n: 1, kind: 'Rules, no AI', title: 'Inquiry', text: 'A tour-request email arrives from a listing site.', refs: 'E1 · E2' },
  { n: 2, kind: 'AI step', title: 'Classification and extraction', text: 'AI spots tour requests and turns the email into a lead record.', refs: 'AI-01 · AI-02' },
  { n: 3, kind: 'AI step', title: 'Screening by text', text: "The agent's assistant asks the same questions in the same order.", refs: 'AI-03 · AI-04 · AI-06' },
  { n: 4, kind: 'Agent decides', title: 'Ready for review', text: 'The agent approves the lead for a tour or declines.', refs: 'AI-05' },
  { n: 5, kind: 'AI step', title: 'Tour scheduling', text: 'AI reads the reply, books a free slot and spots changes.', refs: 'AI-07 · AI-08' },
  { n: 6, kind: 'Agent decides', title: 'Self-tour approval', text: 'The agent approves or declines a self-tour in one tap.', refs: 'AI-11 · AI-10' },
  { n: 7, kind: 'AI step', title: 'Post-tour follow-up', text: 'A check-in text goes out and the reply is classified.', refs: 'AI-09' },
  { n: 8, kind: 'AI step', title: 'Applicant emails', text: 'AI collects one email for every adult applicant.', refs: 'AI-12' },
  { n: 9, kind: 'Manual in MVP', title: 'RentSpree application', text: 'The agent sends invites and uploads the report PDFs by hand.', refs: 'E6' },
  { n: 10, kind: 'Agent decides', title: 'Landlord draft', text: 'The agent picks the recommendation, edits and sends.', refs: 'AI-13 · E6' },
];

export const REALTOR_STAGES = [
  { n: 1, stage: 'Property inventory & listing', steps: ['FMLS/MLS import', 'Zillow distribution'], events: [['AE-01', 'New property imported', 'Create/update record'], ['AE-02', 'Property approved', 'Listing distribution task']] },
  { n: 2, stage: 'Lead capture', steps: [], events: [['AE-03', 'New inquiry', 'Create lead, notify realtor'], ['AE-04', 'New lead', 'Inquiry summary']] },
  { n: 3, stage: 'Prospect communication', steps: ['AI drafts', 'Realtor sends'], realtor: true, events: [] },
  { n: 4, stage: 'Tour management', steps: [], events: [['AE-05', 'Lead requests tour', 'Scheduling task'], ['AE-06', 'Tour scheduled', 'Confirmation'], ['AE-07', 'Upcoming tour', 'Reminder']] },
  { n: 5, stage: 'Post-tour follow-up', steps: [], events: [['AE-08', 'Tour completed', 'Follow-up task']] },
  { n: 6, stage: 'Application initiation', steps: ['RentSpree'], events: [['AE-09', 'Prospect wants to apply', 'Initiate/track invitation'], ['AE-10', 'Application not submitted', 'Reminder']] },
  { n: 7, stage: 'Document tracking', steps: [], events: [['AE-11', 'Missing documents', 'Notify realtor / request items'], ['AE-12', 'Application submitted', 'Notify realtor']] },
  { n: 8, stage: 'Review & completion', steps: ['Realtor decides'], realtor: true, events: [['AE-13', 'Review completed', 'Record status and communication']] },
] as { n: number; stage: string; steps: string[]; realtor?: boolean; events: string[][] }[];

export const DELIVERY_STEPS = [
  'Approve scope', 'Get blocking sign-offs', 'Set up team and tools', 'Measure baseline (2 weeks)', 'Build evaluation sets',
  'Build enablers (Sprint 0)', 'Build AI stories (Sprints 1–4)', 'Run UAT', 'Pilot two weeks', 'Go live and plan Release 2',
];

export const OUT_OF_SCOPE = [
  { title: 'Lockbox codes', ids: 'US-02 · US-03 · US-21 · US-22' },
  { title: 'Duplicate merge', ids: 'US-06' },
  { title: 'Reminder & cold-lead timers', ids: 'US-12 · US-13 · US-15 · US-16' },
  { title: 'RentSpree invites/reminders', ids: 'US-25 · US-26 · US-27' },
  { title: 'Landlord reminders', ids: 'No story IDs given' },
  { title: 'Deposit & move-in', ids: 'US-32 · US-33 · US-34 · US-35' },
  { title: 'Face matching', ids: 'AI-10 phase 2' },
];

export const SOURCES_INVENTORY = [
  { file: 'Realty AI Product Backlog.xlsx', type: 'Excel · 7 sheets', modified: 'Nov 20, 2026', what: 'Main source of truth: stories, PRD, sprint plan, architecture, test/go-live', rel: 'Core' },
  { file: 'MVP.xlsx', type: 'Excel · 1 sheet', modified: 'Dec 2, 2026', what: 'Early functionality list (lead pipeline, Go/No-Go)', rel: 'Conflicts with a guardrail' },
  { file: 'Licenses.xlsx', type: 'Excel · 2 sheets', modified: 'Nov 28, 2026', what: 'Tool subscriptions & costs, integration notes', rel: 'Tooling' },
  { file: 'Rental_Property_Workflow_Realtor_Review.docx', type: 'Word', modified: 'Nov 28, 2026', what: '8-stage rental business process for realtor validation', rel: 'Supporting' },
  { file: 'Autopilot_Infra_and_Licences.pdf', type: 'PDF · 2 pp', modified: 'Nov 11, 2026', what: 'Infra/licences for a "QA Autopilot" test-automation platform', rel: 'Not real estate' },
  { file: 'all_functional_specs_md.zip', type: 'Zip', modified: 'Nov 21, 2026', what: 'Markdown copies of the 13 AI-xx functional specs', rel: 'Core' },
  { file: 'Architecture/EstateFlow_AI_UX_v1.pdf', type: 'PDF · 16 pp', modified: 'Nov 26, 2026', what: 'UX design v1: page map, journeys, 11 desktop screens + mobile', rel: 'Conflicts with a guardrail' },
  { file: 'Architecture/Realty-AI-MVP-Process-Pipeline.pdf', type: 'PDF · 18 pp', modified: 'Nov 22, 2026', what: 'Visual pipeline + one page per AI story', rel: 'Core' },
  { file: 'MVP Documents/', type: 'Folder · 5 .docx', modified: 'Nov 19, 2026', what: '1 Scope & PRD, 2 Release & Sprint Plan, 3 Solution Architecture, 4 Test/UAT/Go-Live, 5 Epics & Stories', rel: 'Core' },
  { file: 'attachments/AI-01 … AI-13', type: '13 folders', modified: 'Nov 19, 2026', what: 'Each: functional spec, sample input/output, screenshot (mockup)', rel: 'Core' },
];

export const TEST_LAYERS = [
  { id: 'TL-1', name: 'Unit / integration', when: 'Every build', bar: 'Not stated' },
  { id: 'TL-2', name: 'AI evaluation sets', when: 'Every prompt/model change, weekly in production', bar: 'Not stated' },
  { id: 'TL-3', name: 'Guardrail tests', when: 'Every build', bar: 'Must be 100%' },
  { id: 'TL-4', name: 'End-to-end', when: 'Each sprint demo', bar: 'Not stated' },
  { id: 'TL-5', name: 'UAT', when: 'Feb 22 – Feb 26, 2027', bar: 'Not stated' },
];

export const UAT_SCRIPTS = [
  ['U1', 'New Zillow inquiry becomes a lead with no retyping', 'AI-01 · AI-02'],
  ['U2', 'Unknown sender goes to the review queue', 'AI-01'],
  ['U3', 'Missing phone number is flagged, never guessed', 'AI-02'],
  ['U4', 'Full screening by text in script order', 'AI-03'],
  ['U5', 'Financial answers parsed with no eligibility statement', 'AI-04'],
  ['U6', 'Screening summary has no score or verdict', 'AI-05'],
  ['U7', 'STOP and soft opt-out both stop texts', 'AI-06'],
  ['U8', 'Lead picks a slot by text and the tour is booked', 'AI-07'],
  ['U9', 'Cancel and reschedule replies are routed', 'AI-08'],
  ['U10', 'Post-tour reply is classified', 'AI-09'],
  ['U11', 'Self-tour packet hides Approve on an occupied unit', 'AI-11 · AI-10'],
  ['U12', 'One email collected per adult applicant', 'AI-12'],
  ['U13', 'Landlord draft numbers match the reports; never auto-sent', 'AI-13'],
];

export const GO_LIVE = [
  'Compliance sign-off on file', 'Evaluation sets at target for every live story', 'SMS 10DLC registration approved',
  'Feature flags verified per story', 'Rollback drill done (story off, SMS pause)', 'Audit log retention configured',
  'Agents trained on the console', 'Monitoring dashboards live', 'Support and escalation contacts set',
];

export const MONITORING = [
  ['First-response time', 'Daily', '95% < 5 min'],
  ['Opt-outs honored', 'Daily for 30 days, then weekly', '100%'],
  ['Texts after opt-out', 'Daily for 30 days, then weekly', '0'],
  ['Blocked Declined attempts', 'Daily', 'Logged'],
  ['Agent correction rate', 'Weekly', 'Trending down'],
  ['Intent accuracy (50-item sample)', 'Weekly per service', '≥ 95%'],
  ['Failed sends', 'Daily', '< 2%'],
];

export const DECISIONS_OPEN = [
  { id: 'Q2', title: 'SMS provider & 10DLC', q: 'SMS provider and number, 10DLC done?', when: 'Blocking now', sprint: 'Sprint 0 · Nov 30 – Dec 11, 2026', holds: ['S0-01', 'E3', 'AI-03', 'AI-04', 'AI-06', 'GL-3'] },
  { id: 'Q3', title: 'Google vs M365 calendar', q: 'Calendar Google or Microsoft 365?', when: 'Blocking now', sprint: 'Sprint 0 · Nov 30 – Dec 11, 2026', holds: ['S0-01', 'E4', 'AI-07', 'AI-08'] },
  { id: 'Q5', title: 'Compliance sign-off owner', q: 'Who signs off compliance (fair housing, TCPA, FCRA)?', when: 'Blocking now', sprint: 'Sprint 0 · Nov 30 – Dec 11, 2026', holds: ['S0-10', 'Compliance sign-off', 'Sprint 2', 'GL-2'] },
  { id: 'Q1', title: 'Pilot states & properties', q: 'Pilot states and properties?', when: 'Blocks in 40 days', sprint: 'Sprint 2 · Jan 11 – Jan 22, 2027', holds: ['AI-03', 'AI-10', 'Pilot', 'GL-5'] },
  { id: 'Q6', title: 'Owner screening criteria', q: "Owner's written screening criteria per pilot property?", when: 'Blocks in 40 days', sprint: 'Sprint 2 · Jan 11 – Jan 22, 2027', holds: ['AI-04', 'AI-13', 'GL-5'] },
  { id: 'Q4', title: 'RentSpree API access', q: 'RentSpree partner/API access?', when: 'Blocks in 68 days', sprint: 'Sprint 4 · Feb 8 – Feb 19, 2027', holds: ['E6', 'AI-13'] },
];

export const CONFLICTS = [
  { id: 'INC-1', title: 'AI scoring vs. "no scoring" guardrail', sev: 'High', text: 'The PRD, architecture and AI-05 spec say AI must never score, rank or reject a lead (fair housing). But the EstateFlow UX shows a 0–100 AI score with GO/REVIEW/NO-GO, and MVP.xlsx has "No-Go leads below threshold" and "decide to Go or No-Go." These directly conflict.', docs: ['Scope & PRD', 'Solution Architecture', 'AI-05 functional spec', 'EstateFlow_AI_UX_v1.pdf', 'MVP.xlsx'], rec: 'Follow PRD guardrail 1. Remove the 0–100 score and the GO/REVIEW/NO-GO labels from the UX, and retire the Go/No-Go and threshold rows in MVP.xlsx. Leads show "Ready for review" plus neutral Check items; only the agent sets Approved or Declined.' },
  { id: 'INC-2', title: 'Two product shapes', sev: 'Medium', text: 'The backlog MVP is a leasing/rentals SMS assistant. The UX and the realtor workflow doc also include FMLS import, multi-platform listing distribution, reports and sign-in, none of which are in the 13-story MVP.', docs: ['Realty AI Product Backlog.xlsx', 'EstateFlow_AI_UX_v1.pdf', 'Rental_Property_Workflow_Realtor_Review.docx'], rec: 'Treat the 13-story backlog as the MVP scope of record. Ask the PO to confirm that FMLS import, listing distribution, reports and sign-in are outside the MVP (Release 2 or a separate track), and label them that way in the UX and the workflow doc.' },
  { id: 'INC-3', title: 'Lead sources differ', sev: 'Medium', text: 'Zillow/Apartments.com/Leads.com (backlog) vs Zillow/Realtor.com/RentSpree (UX) vs Zillow/Gmail/RentSpree (MVP.xlsx).', docs: ['Realty AI Product Backlog.xlsx', 'EstateFlow_AI_UX_v1.pdf', 'MVP.xlsx'], rec: 'Have the PO and lead agent agree one lead-source list before the email evaluation set is built in Sprint 0 (it needs 20+ emails per source). Until then use the backlog list for the AI-01 sender rules; unknown senders already go through the classifier and the review queue.' },
  { id: 'INC-4', title: 'Pilot target', sev: 'Low', text: 'PRD goal is −50% agent time, go/no-go threshold is −30%. That is intentional, but worth making explicit.', docs: ['Scope & PRD', 'Test/UAT/Go-Live'], rec: 'Show both numbers side by side wherever the metric appears: MVP goal 50% below baseline, pilot go/no-go threshold −30% or better.' },
  { id: 'INC-5', title: 'Six PRD open questions are all "Not started"', sev: 'High', text: 'Pilot states & properties, SMS provider & 10DLC, Google vs M365 calendar, RentSpree API access, compliance sign-off owner, owner screening criteria. Sprint 0 has already started (Nov 30), so these are now blocking.', docs: ['Scope & PRD', 'Release & Sprint Plan'], rec: 'Give each of the six questions an owner and a due date now. Settle the compliance sign-off owner and the SMS provider / 10DLC first: they gate the Jan 8 compliance sign-off and Sprint 2.' },
];

export const RISKS = [
  { id: 'R1', title: 'Listing email formats change', stories: ['AI-01', 'AI-02'], mitigation: 'Monthly test-set re-run, low confidence to review queue' },
  { id: 'R2', title: 'AI misreads a reply', stories: ['AI-06', 'AI-07', 'AI-08', 'AI-09'], mitigation: 'Threshold, one clarifying question, alert on every cancel' },
  { id: 'R3', title: 'Fair housing / TCPA complaint', stories: ['AI-03', 'AI-04', 'AI-05', 'AI-06'], mitigation: 'Compliance sign-off before Sprint 2, full audit log' },
  { id: 'R4', title: 'No RentSpree API', stories: ['AI-13'], mitigation: 'PDF upload (E6)' },
  { id: 'R5', title: 'Biometric privacy laws', stories: ['AI-10'], mitigation: 'Quality checks only, per-state toggle off' },
  { id: 'R6', title: 'Holiday break slows Sprint 1', stories: ['AI-10', 'AI-09'], mitigation: 'First cut AI-10, then AI-09' },
];

export const COSTS = [
  { tool: 'Claude', note: '', decision: 'No decision recorded', billing: 'Not stated', cost: 100 },
  { tool: 'Glean', note: 'Demo form submitted, awaiting reply', decision: 'No decision recorded', billing: 'Per user', cost: 60 },
  { tool: 'TestRail', note: '', decision: 'Buy', billing: 'Not stated', cost: 35 },
  { tool: 'Jira Standard', note: 'Jira + Rovo', decision: 'Buy', billing: 'Not stated', cost: 14 },
  { tool: 'Anthropic API', note: '', decision: 'No decision recorded', billing: 'Usage', cost: 10 },
  { tool: 'Confluence Standard', note: '', decision: 'Hold', billing: 'Not stated', cost: 6 },
  { tool: 'Azure Container Registry', note: 'NAT gateway, logging, AKS monitoring', decision: 'No decision recorded', billing: 'Pay as you go', cost: 5 },
  { tool: 'AWS Bedrock', note: 'us-east-2', decision: 'No decision recorded', billing: 'Not stated', cost: 5 },
  { tool: 'GitHub', note: '', decision: 'Buy', billing: 'Not stated', cost: 4 },
  { tool: 'Frameworks', note: 'Next.js, React, Node.js, TypeScript, Playwright', decision: 'No decision recorded', billing: 'Not stated', cost: 0 },
];
