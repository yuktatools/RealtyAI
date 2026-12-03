import { Lead } from './models';

/** 28 fictional demo leads. Demo clock: Thu, Mar 4, 2027. */
export const LEADS: Lead[] = [
  { id: 'L-1012', name: 'Noah Fischer', propertyId: 'P-103', source: 'Zillow', stage: 'New', next: { text: 'Waiting for the first reply', kind: 'wait' }, last: '4 min ago', agent: 'Daniel Reyes', received: '6 min ago' },
  { id: 'L-1004', name: 'Grace Liu', propertyId: 'P-101', source: 'Leads.com', stage: 'Tour booked', next: { text: 'Tour scheduled', kind: 'wait' }, last: '7 min ago', agent: 'Maya Okafor' },
  { id: 'L-1009', name: 'Tom Becker', propertyId: 'P-105', source: 'Zillow', stage: 'Tour booked', next: { text: 'Handle reschedule request', kind: 'action' }, last: '41 min ago', agent: 'Daniel Reyes' },
  { id: 'L-1013', name: 'Isabel Cruz', propertyId: null, source: 'Other', stage: 'New', needsInfo: 2, next: { text: 'Match the property', kind: 'warn' }, last: '1 h ago', agent: 'Maya Okafor', received: '1 h ago' },
  { id: 'L-1014', name: 'Priya Raman', propertyId: 'P-102', source: 'Apartments.com', stage: 'New', needsInfo: 1, next: { text: 'Add a phone number', kind: 'warn' }, last: '2 h ago', agent: 'Maya Okafor', received: '2 h ago' },
  { id: 'L-1010', name: 'Sofia Marino', propertyId: 'P-103', source: 'Zillow', stage: 'Approved for tour', next: { text: 'Review self-tour request', kind: 'review' }, last: 'yesterday', agent: 'Daniel Reyes' },
  { id: 'L-1011', name: 'Omar Haddad', propertyId: 'P-102', source: 'Zillow', stage: 'Approved for tour', next: { text: 'Review self-tour request', kind: 'review' }, last: 'yesterday', agent: 'Maya Okafor' },
  { id: 'L-1005', name: 'Derek Shaw', propertyId: 'P-101', source: 'Leads.com', stage: 'Screening', next: { text: 'Screening in progress', kind: 'wait' }, last: 'yesterday', agent: 'Maya Okafor' },
  { id: 'L-1002', name: 'Dana Whitfield', propertyId: 'P-104', source: 'Zillow', stage: 'Application complete', checkItems: 1, next: { text: 'Review and send the landlord draft', kind: 'review' }, last: 'yesterday', agent: 'Daniel Reyes' },
  { id: 'L-1001', name: 'Jordan Ellis', propertyId: 'P-101', source: 'Zillow', stage: 'Application complete', next: { text: 'Choose a recommendation', kind: 'review' }, last: 'yesterday', agent: 'Maya Okafor', phone: '(404) 555-0111', email: 'jordan.ellis@example.com', received: '9 days ago' },
  { id: 'L-1015', name: 'Olivia Grant', propertyId: 'P-105', source: 'Apartments.com', stage: 'Screening', textsPaused: true, next: { text: 'Decide the next step', kind: 'action' }, last: 'yesterday', agent: 'Daniel Reyes' },
  { id: 'L-1016', name: 'Sam Whitaker', propertyId: 'P-102', source: 'Other', stage: 'Screening', next: { text: 'Screening in progress', kind: 'wait' }, last: 'yesterday', agent: 'Maya Okafor' },
  { id: 'L-1006', name: 'Luis Ortega', propertyId: 'P-101', source: 'Zillow', stage: 'Approved for tour', next: { text: 'Book a tour', kind: 'action' }, last: 'yesterday', agent: 'Maya Okafor' },
  { id: 'L-1017', name: 'Fatima Zahra', propertyId: 'P-105', source: 'Zillow', stage: 'Approved for tour', next: { text: 'Book a tour', kind: 'action' }, last: 'yesterday', agent: 'Daniel Reyes' },
  { id: 'L-1007', name: 'Marcus Bell', propertyId: 'P-101', source: 'Other', sourceNote: 'Direct email from a personal address (Craigslist-style inquiry)', stage: 'Screening', next: { text: 'Screening in progress', kind: 'wait' }, last: 'yesterday', agent: 'Maya Okafor' },
  { id: 'L-1018', name: 'Ben Carter', propertyId: 'P-104', source: 'Other', stage: 'Toured', openQuestion: true, next: { text: 'Follow up after the tour', kind: 'action' }, last: 'yesterday', agent: 'Daniel Reyes' },
  { id: 'L-1019', name: 'Aisha Rahman', propertyId: 'P-105', source: 'Zillow', stage: 'Application', next: { text: 'Confirm applicants', kind: 'action' }, last: 'yesterday', agent: 'Daniel Reyes' },
  { id: 'L-1020', name: 'Hannah Kim', propertyId: 'P-104', source: 'Zillow', stage: 'Ready for review', checkItems: 2, next: { text: 'Review screening', kind: 'review' }, last: 'yesterday', agent: 'Daniel Reyes' },
  { id: 'L-1021', name: 'Chris Nguyen', propertyId: 'P-102', source: 'Apartments.com', stage: 'Application', next: { text: 'Waiting for reports', kind: 'wait' }, last: 'yesterday', agent: 'Maya Okafor' },
  { id: 'L-1022', name: 'Andre Thompson', propertyId: 'P-102', source: 'Leads.com', stage: 'Ready for review', needsInfo: 1, next: { text: 'Review screening', kind: 'review' }, last: 'yesterday', agent: 'Maya Okafor' },
  { id: 'L-1023', name: 'Rafael Costa', propertyId: 'P-103', source: 'Leads.com', stage: 'Landlord review', next: { text: 'Waiting for the landlord', kind: 'wait' }, last: '2 days ago', agent: 'Daniel Reyes' },
  { id: 'L-1024', name: 'Elena Petrova', propertyId: 'P-105', source: 'Zillow', stage: 'Ready for review', checkItems: 1, next: { text: 'Review screening', kind: 'review' }, last: '2 days ago', agent: 'Daniel Reyes' },
  { id: 'L-1025', name: 'Nia Brooks', propertyId: 'P-102', source: 'Apartments.com', stage: 'Tour booked', next: { text: 'Tour scheduled', kind: 'wait' }, last: '3 days ago', agent: 'Maya Okafor' },
  // Left the pipeline
  { id: 'L-1008', name: 'Keisha Morgan', propertyId: 'P-101', source: 'Zillow', stage: 'Opted out', next: { text: 'No action', kind: 'none' }, last: '2 days ago', agent: 'Maya Okafor' },
  { id: 'L-1003', name: 'Victor Hale', propertyId: 'P-101', source: 'Zillow', stage: 'Closed', next: { text: 'No action', kind: 'none' }, last: '5 days ago', agent: 'Maya Okafor' },
  { id: 'L-1026', name: 'Lena Fox', propertyId: 'P-104', source: 'Leads.com', stage: 'Opted out', next: { text: 'No action', kind: 'none' }, last: '3 days ago', agent: 'Daniel Reyes' },
  { id: 'L-1027', name: 'Paul Grimes', propertyId: 'P-105', source: 'Zillow', stage: 'Declined by agent', next: { text: 'No action', kind: 'none' }, last: '4 days ago', agent: 'Daniel Reyes' },
  { id: 'L-1028', name: 'Wes Turner', propertyId: 'P-102', source: 'Zillow', stage: 'Closed', next: { text: 'No action', kind: 'none' }, last: '6 days ago', agent: 'Maya Okafor' },
];

export const leadById = (id: string | null | undefined) => LEADS.find((l) => l.id === id);

/** Screening answers for the lead detail page. Only Jordan Ellis is filled in; others fall back. */
export const SCREENING: Record<string, { basics: [string, string][]; financial: [string, string][] }> = {
  'L-1001': {
    basics: [
      ['Move-in date', 'Mar 15, 2027'],
      ['Occupants', '2 (2 adults)'],
      ['Pets', '1 cat'],
      ['Tour availability', 'Weekends, mornings'],
    ],
    financial: [
      ['Monthly household income', '$7,000 / month'],
      ['Credit range', '700–749'],
      ['Collections', 'No'],
      ['Bankruptcy', 'No'],
      ['Eviction', 'No'],
    ],
  },
};

export interface SmsMessage {
  from: 'lead' | 'assistant' | 'agent';
  text: string;
  at: string;
}

export const CONVERSATION: SmsMessage[] = [
  { from: 'assistant', at: 'Feb 23 · 9:21 AM', text: "Hi Jordan, this is Maya Okafor's assistant about 22 Birch Ct. Thanks for your interest! May I ask a few quick questions to help Maya prepare? Reply STOP to opt out." },
  { from: 'lead', at: 'Feb 23 · 9:24 AM', text: 'Sure!' },
  { from: 'assistant', at: 'Feb 23 · 9:24 AM', text: 'When would you like to move in?' },
  { from: 'lead', at: 'Feb 23 · 9:26 AM', text: 'Mid March, the 15th ideally' },
  { from: 'assistant', at: 'Feb 23 · 9:26 AM', text: 'How many people will live in the home, and how many are adults?' },
  { from: 'lead', at: 'Feb 23 · 9:29 AM', text: 'Just 2 of us, both adults. We have one cat' },
  { from: 'assistant', at: 'Feb 23 · 9:30 AM', text: "Thanks. What is your total monthly household income before taxes?" },
  { from: 'lead', at: 'Feb 23 · 9:35 AM', text: 'Around 7k a month combined' },
  { from: 'assistant', at: 'Feb 23 · 9:36 AM', text: 'Thank you, that is everything for now. Maya will review your answers and follow up about a tour.' },
  { from: 'agent', at: 'Feb 23 · 11:07 AM', text: 'Hi Jordan, Maya here. Happy to show you 22 Birch Ct. Does Saturday at 10 AM work?' },
];
