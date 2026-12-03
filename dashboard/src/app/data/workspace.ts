import { ActivityItem } from './models';

/** "Needs you now" decisions on the dashboard. */
export interface Decision {
  kind: 'alert' | 'review' | 'selftour' | 'draft' | 'queue';
  icon: string;
  tone: 'amber' | 'purple';
  title: string;
  tags: { text: string; tone: string; icon?: string; mono?: boolean }[];
  meta: string;
  when: string;
  action: string;
  link: string;
  secondary?: string;
}

export const DECISIONS: Decision[] = [
  { kind: 'alert', icon: 'clock', tone: 'amber', title: 'Grace Liu is running about 10 minutes late', tags: [{ text: 'Tour Today · 11:00 AM', tone: 'warn', icon: 'calendar' }], meta: 'Running late · Tour at 22 Birch Ct today at 11:00 AM.', when: '8 min ago', action: 'Open tour', link: '/tours', secondary: 'Acknowledge' },
  { kind: 'review', icon: 'clipboard-check', tone: 'amber', title: 'Andre Thompson', tags: [{ text: 'Needs info', tone: 'warn', icon: 'warn' }], meta: 'Ready for review · 418 Alder St, Unit 3A · answers are stated by lead · only an agent approves or declines', when: 'yesterday', action: 'Review screening', link: '/leads/L-1022' },
  { kind: 'selftour', icon: 'key', tone: 'amber', title: 'Omar Haddad', tags: [], meta: 'Self-tour request · Tomorrow · 5:30 PM · 418 Alder St, Unit 3A · approval packet ready · not approved until you approve it', when: 'yesterday', action: 'Open approval packet', link: '/tours' },
  { kind: 'draft', icon: 'file', tone: 'amber', title: 'Jordan Ellis', tags: [{ text: 'Awaiting recommendation', tone: 'warn', icon: 'clock' }, { text: 'Check: stated and verified income differ', tone: 'warn', icon: 'warn' }], meta: 'Landlord draft · 22 Birch Ct · to Harold Voss · not sent until you send it', when: 'yesterday', action: 'Choose recommendation', link: '/applications/L-1001' },
  { kind: 'queue', icon: 'clipboard-check', tone: 'purple', title: 'Two phone numbers in one email', tags: [{ text: 'confidence 0.66', tone: '', mono: true }], meta: 'Lead extraction · Sam Whitaker · Sam Whitaker: "404 555 0133 (or 0139 in the evenings)"', when: 'yesterday', action: 'Confirm or correct', link: '/review' },
  { kind: 'queue', icon: 'clipboard-check', tone: 'purple', title: 'Low-confidence classification', tags: [{ text: 'confidence 0.74', tone: '', mono: true }], meta: 'Email classification · Shared inbox · Vendor invoice mentioning 1310 Willow Bend Dr', when: 'yesterday', action: 'Confirm or correct', link: '/review' },
  { kind: 'queue', icon: 'clipboard-check', tone: 'purple', title: 'General question needs a person', tags: [{ text: 'confidence 0.84', tone: '', mono: true }], meta: 'Email classification · Theo Banks · "What\'s the pet policy at the Alder St apartment?"', when: '37 min ago', action: 'Confirm or correct', link: '/review' },
  { kind: 'queue', icon: 'clipboard-check', tone: 'purple', title: 'Property not matched', tags: [{ text: 'confidence 0.41', tone: '', mono: true }], meta: 'Lead extraction · Isabel Cruz · "the 2 bedroom on Sycamore near the park"', when: '1 h ago', action: 'Confirm or correct', link: '/review' },
  { kind: 'queue', icon: 'clipboard-check', tone: 'purple', title: 'Low-confidence classification', tags: [{ text: 'confidence 0.62', tone: '', mono: true }], meta: 'Email classification · Forwarded marketplace message: "is this still available"', when: '2 h ago', action: 'Confirm or correct', link: '/review' },
  { kind: 'queue', icon: 'clipboard-check', tone: 'purple', title: 'Output failed validation', tags: [{ text: 'confidence 0.58', tone: '', mono: true }], meta: 'Financial parsing · Derek Shaw: "5k a month, credit around 680... well maybe 700 idk"', when: 'yesterday', action: 'Confirm or correct', link: '/review' },
];

export const ACTIVITY: ActivityItem[] = [
  { icon: 'plus', tone: 'blue', title: 'New lead from Zillow', link: 'Noah Fischer', actor: 'System', when: '6 min ago' },
  { icon: 'plus', tone: 'blue', title: 'New lead from another sender', link: 'Isabel Cruz', actor: 'System', when: '1 h ago' },
  { icon: 'plus', tone: 'blue', title: 'New lead from Apartments.com', link: 'Priya Raman', actor: 'System', when: '2 h ago' },
  { icon: 'key', tone: 'amber', title: 'Self-tour requested', link: 'Sofia Marino, 77 Juniper Way, Unit 12', actor: 'System', when: 'yesterday', detail: 'Unit is occupied and the lockbox is not ready: Approve is not offered.' },
  { icon: 'key', tone: 'amber', title: 'Self-tour requested', link: 'Omar Haddad, 418 Alder St, Unit 3A', actor: 'System', when: 'yesterday', detail: 'Approval packet prepared. Waiting for the agent.' },
  { icon: 'pencil', tone: 'grey', title: 'Landlord draft edited', link: '905 Sycamore Ave, Unit 2', actor: 'Daniel Reyes', when: 'yesterday', detail: 'Added a line about the current-landlord reference.' },
  { icon: 'flag', tone: 'grey', title: 'Recommendation chosen: Approve with conditions', link: '905 Sycamore Ave, Unit 2', actor: 'Daniel Reyes', when: 'yesterday' },
  { icon: 'plus', tone: 'blue', title: 'New lead from Leads.com', link: 'Derek Shaw', actor: 'System', when: 'yesterday' },
  { icon: 'ban', tone: 'amber', title: 'Blocked: system account tried to set Declined', link: 'Paul Grimes', actor: 'System', when: '4 days ago', detail: 'Only an agent can approve or decline. The attempt was refused and logged.' },
  { icon: 'ban', tone: 'amber', title: 'Blocked: system account tried to approve a self-tour', link: 'Sofia Marino', actor: 'System', when: 'yesterday', detail: 'Only an agent can approve a self-tour. The attempt was refused and logged.' },
];

export const PIPELINE: { stage: string; n: number; out?: boolean }[] = [
  { stage: 'New', n: 3 }, { stage: 'Screening', n: 4 }, { stage: 'Ready for review', n: 3 },
  { stage: 'Approved for tour', n: 4 }, { stage: 'Tour booked', n: 3 }, { stage: 'Toured', n: 1 },
  { stage: 'Application', n: 2 }, { stage: 'Application complete', n: 2 }, { stage: 'Landlord review', n: 1 },
  { stage: 'Closed', n: 2, out: true }, { stage: 'Declined by agent', n: 1, out: true }, { stage: 'Opted out', n: 2, out: true },
];

export const SOURCES = [
  { source: 'Zillow', n: 15, pct: 54 },
  { source: 'Apartments.com', n: 4, pct: 14 },
  { source: 'Leads.com', n: 5, pct: 18 },
  { source: 'Other', n: 4, pct: 14 },
];

export const LEADS_PER_DAY = [
  { day: 'Mar 1', n: 6 }, { day: 'Mar 2', n: 7 }, { day: 'Mar 3', n: 6 }, { day: 'Mar 4', n: 3 },
];
export const FIRST_RESPONSE = [2.5, 2.0, 2.5, 2.0];
export const SCREENING_RATE = [100, 84, 68, 65];

export const WORKFLOW = [
  { title: 'Properties', icon: 'building', link: '/properties', rows: [['In the pilot', 2], ['Vacant', 3], ['Occupied', 1], ['Self-tour possible', 3], ['Missing owner criteria', 0]], note: 'Leased status and listing publishing are outside the MVP and are not tracked here.' },
  { title: 'Leads', icon: 'users', link: '/leads', rows: [['New inquiries', 2], ['Contacted', 10], ['Awaiting a reply', 3], ['Ready for review', 1, true], ['Needs info', 3, true]] },
  { title: 'Tours', icon: 'calendar', link: '/tours', rows: [['Today', 1], ['Upcoming', 2], ['Awaiting approval', 1, true], ['Completed', 4], ['Cancelled or no-show', 1]] },
  { title: 'Follow-ups', icon: 'clock', link: '/tours', rows: [['Due today', 2], ['Overdue', 1, true], ['Pending responses', 6], ['Open alerts', 1, true]] },
  { title: 'Applications', icon: 'file', link: '/applications', rows: [['Initiated', 0], ['Reports in progress', 1], ['Submitted', 1], ['Missing documents', 1, true], ['Awaiting your review', 1, true], ['With the landlord', 0]] },
] as { title: string; icon: string; link: string; rows: [string, number, boolean?][]; note?: string }[];

export const GO_NO_GO = [
  { icon: 'shield-check', title: 'Compliance', status: 'On track', ok: true, value: '0 violations', note: 'Zero violations. If compliance fails, the pilot stops that day.' },
  { icon: 'target', title: 'Accuracy', status: 'Needs info', ok: false, value: '95.5% text intent', note: 'Each AI service at its evaluation target.' },
  { icon: 'zap', title: 'Speed', status: 'On track', ok: true, value: '100% within 5 min', note: '95% of leads get a first text within 5 minutes.' },
  { icon: 'clock', title: 'Agent value', status: 'Needs info', ok: false, value: '50% less agent time', note: 'Agent time per lead at least 30% below baseline, and both agents would keep using it.' },
  { icon: 'plug', title: 'Stability', status: 'On track', ok: true, value: '0.4% failed sends', note: 'Fewer than 2% failed sends.' },
];

/* ---------------- Tours ---------------- */
export interface Tour {
  day: number; // 0 = Mon Mar 1 … 6 = Sun Mar 7
  start: number; // hour, decimal
  lead: string;
  leadId: string;
  property: string;
  kind: 'agent' | 'self';
  status: 'Done' | 'No-show' | 'Cancelled' | 'Late +10m' | 'Move asked' | 'Confirmed' | 'Pending' | 'Not available' | 'Scheduled';
  agent: string;
}

export const TOURS: Tour[] = [
  { day: 1, start: 16, lead: 'Chris Nguyen', leadId: 'L-1021', property: '418 Alder St, Unit 3A', kind: 'agent', status: 'Done', agent: 'Maya Okafor' },
  { day: 2, start: 10, lead: 'Aisha Rahman', leadId: 'L-1019', property: '1310 Willow Bend Dr', kind: 'agent', status: 'Done', agent: 'Daniel Reyes' },
  { day: 2, start: 11, lead: 'Ben Carter', leadId: 'L-1018', property: '905 Sycamore Ave, Unit 2', kind: 'agent', status: 'Done', agent: 'Daniel Reyes' },
  { day: 2, start: 14, lead: 'Fatima Zahra', leadId: 'L-1017', property: '1310 Willow Bend Dr', kind: 'agent', status: 'No-show', agent: 'Daniel Reyes' },
  { day: 2, start: 17.5, lead: 'Luis Ortega', leadId: 'L-1006', property: '22 Birch Ct', kind: 'agent', status: 'Cancelled', agent: 'Maya Okafor' },
  { day: 3, start: 11, lead: 'Grace Liu', leadId: 'L-1004', property: '22 Birch Ct', kind: 'agent', status: 'Late +10m', agent: 'Maya Okafor' },
  { day: 3, start: 16, lead: 'Tom Becker', leadId: 'L-1009', property: '1310 Willow Bend Dr', kind: 'agent', status: 'Move asked', agent: 'Daniel Reyes' },
  { day: 4, start: 14, lead: 'Nia Brooks', leadId: 'L-1025', property: '418 Alder St, Unit 3A', kind: 'agent', status: 'Confirmed', agent: 'Maya Okafor' },
  { day: 4, start: 17.5, lead: 'Omar Haddad', leadId: 'L-1011', property: '418 Alder St, Unit 3A', kind: 'self', status: 'Pending', agent: 'Maya Okafor' },
  { day: 5, start: 10, lead: 'Sofia Marino', leadId: 'L-1010', property: '77 Juniper Way, Unit 12', kind: 'self', status: 'Not available', agent: 'Daniel Reyes' },
];

export const TOUR_ALERTS = [
  { icon: 'clock', title: 'Grace Liu is running about 10 min late', meta: 'Today · 11:00 AM at 22 Birch Ct · now expected about 11:10 AM', who: 'MO', whoName: 'You', action: 'Open tour' },
  { icon: 'key', title: 'Omar Haddad is waiting for a self-tour decision', meta: 'Tomorrow · 5:30 PM at 418 Alder St, Unit 3A. Approve or decline in one tap.', who: 'MO', whoName: 'You', action: 'Review packet' },
  { icon: 'repeat', title: 'Tom Becker asked to move the Today · 4:00 PM tour', meta: 'Asked for Sunday (Mar 7). The old slot is held until the new one is booked.', who: 'DR', whoName: 'Daniel', action: 'Pick a new slot' },
  { icon: 'lock', title: 'Self-tour not available for Sofia Marino', meta: 'Sat, Mar 6 · 10:00 AM at 77 Juniper Way, Unit 12. Decline the request or offer an agent tour.', who: 'DR', whoName: 'Daniel', action: 'Review packet' },
];

export const FOLLOW_UPS = [
  { lead: 'Ben Carter', leadId: 'L-1018', property: '905 Sycamore Ave, Unit 2', category: 'Question', text: '"Is the parking spot covered? And can we paint the bedroom?"', when: 'yesterday', conf: 0.91 },
  { lead: 'Aisha Rahman', leadId: 'L-1019', property: '1310 Willow Bend Dr', category: 'Wants to apply', text: '"Loved it! How do we apply? There are 3 of us."', when: 'yesterday', conf: 0.95 },
  { lead: 'Chris Nguyen', leadId: 'L-1021', property: '418 Alder St, Unit 3A', category: 'Wants to apply', text: '"I\'d like to go ahead with the application."', when: '2 days ago', conf: 0.97 },
  { lead: 'Fatima Zahra', leadId: 'L-1017', property: '1310 Willow Bend Dr', category: 'No check-in on record', text: 'No-show: no check-in by tour time + 15 min. The assistant sent one check-in text.', when: 'yesterday', conf: null },
];

/* ---------------- Applications ---------------- */
export const APP_STAGES = [
  { n: 1, title: 'Collecting adult emails', count: 1, warn: '1 needs action', note: 'One email per adult. Typos and count mismatches wait here.' },
  { n: 2, title: 'Invites pending', count: 0, note: 'Emails confirmed. You send the RentSpree invites: manual in the MVP.' },
  { n: 3, title: 'In progress', count: 1, note: 'Invited. Waiting for each RentSpree report PDF.' },
  { n: 4, title: 'Complete', count: 2, warn: '2 need action', note: 'Reports are in. The landlord draft needs your recommendation.' },
  { n: 5, title: 'Landlord review', count: 1, note: 'Sent by an agent. Waiting for the landlord.' },
  { n: 6, title: 'Decided', count: 0, note: 'Closed, declined by an agent or opted out.' },
];

export const APPLICATIONS = [
  { leadId: 'L-1002', lead: 'Dana Whitfield', property: '905 Sycamore Ave, Unit 2', stage: 'Complete', applicants: '1 applicant + 1 guarantor', reports: '2 of 2 reports in', next: 'Review and send the landlord email', nextKind: 'action', activity: 'yesterday' },
  { leadId: 'L-1001', lead: 'Jordan Ellis', property: '22 Birch Ct', stage: 'Complete', applicants: '2 applicants', reports: '2 of 2 reports in', next: 'Choose a recommendation', nextKind: 'action', activity: 'yesterday' },
  { leadId: 'L-1019', lead: 'Aisha Rahman', property: '1310 Willow Bend Dr', stage: 'Collecting emails', applicants: '3 applicants', reports: '0 of 3 reports in', next: 'Resolve 4 applicant checks', nextKind: 'action', activity: 'yesterday' },
  { leadId: 'L-1021', lead: 'Chris Nguyen', property: '418 Alder St, Unit 3A', stage: 'In progress', applicants: '1 applicant', reports: '0 of 1 report in', next: 'Waiting for 1 report', nextKind: 'wait', activity: 'yesterday' },
  { leadId: 'L-1023', lead: 'Rafael Costa', property: '77 Juniper Way, Unit 12', stage: 'Landlord review', applicants: '2 applicants', reports: '2 of 2 reports in', next: 'Waiting for the landlord', nextKind: 'wait', activity: '2 days ago' },
];

export const DRAFTS = [
  { id: 'D-801', title: 'Application summary: 22 Birch Ct (Jordan Ellis and Sam Rivera)', to: 'Harold Voss', state: 'Awaiting recommendation', stateTone: 'warn', sub: 'Not sent', rec: null as string | null, recBy: '', updated: 'yesterday', link: '/applications/L-1001' },
  { id: 'D-802', title: 'Application summary: 905 Sycamore Ave, Unit 2 (Dana Whitfield, guarantor Robert Whitfield)', to: 'Owen Castellan', state: 'Ready to send', stateTone: 'info', edited: true, sub: 'Not sent', rec: 'Approve with conditions', recBy: 'Chosen by Daniel Reyes', updated: 'yesterday', link: '/applications/L-1001' },
  { id: 'D-803', title: 'Application summary: 77 Juniper Way, Unit 12 (Rafael Costa and Lucia Costa)', to: 'Marta Lindqvist', state: 'Sent', stateTone: 'ok', sub: 'By Daniel Reyes · Tue, Mar 2 · 3:40 PM', rec: 'Approve', recBy: 'Chosen by Daniel Reyes', updated: '2 days ago', link: '/applications/L-1001' },
];
