/** Shared types for the sample data. Replace the data files with API calls later. */

export type Stage =
  | 'New'
  | 'Screening'
  | 'Ready for review'
  | 'Approved for tour'
  | 'Tour booked'
  | 'Toured'
  | 'Application'
  | 'Application complete'
  | 'Landlord review'
  | 'Closed'
  | 'Declined by agent'
  | 'Opted out';

export const STAGES: Stage[] = [
  'New', 'Screening', 'Ready for review', 'Approved for tour', 'Tour booked', 'Toured',
  'Application', 'Application complete', 'Landlord review', 'Closed', 'Declined by agent', 'Opted out',
];

/** Stages for leads that have left the pipeline. */
export const CLOSED_STAGES: Stage[] = ['Closed', 'Declined by agent', 'Opted out'];

export type Source = 'Zillow' | 'Apartments.com' | 'Leads.com' | 'Other';
export type NextKind = 'wait' | 'action' | 'review' | 'warn' | 'none';
export type Tone = 'ok' | 'warn' | 'info' | 'err' | 'ai' | 'neutral';

export interface Lead {
  id: string;
  name: string;
  propertyId: string | null;
  source: Source;
  sourceNote?: string;
  stage: Stage;
  needsInfo?: number;
  checkItems?: number;
  textsPaused?: boolean;
  openQuestion?: boolean;
  next: { text: string; kind: NextKind };
  last: string;
  agent: 'Maya Okafor' | 'Daniel Reyes';
  phone?: string;
  email?: string;
  received?: string;
}

export interface Property {
  id: string;
  address: string;
  city: string;
  beds: number;
  baths: number;
  sqft: number;
  rent: number;
  available: string;
  availableIn: string;
  unit: string;
  pilot: boolean;
  vacant: boolean;
  lockboxReady: boolean;
  ownerCriteria: boolean;
  openLeads: number;
  toursThisWeek: number;
  applications: number;
  extraTags?: { text: string; tone: Tone; icon: string }[];
  landlord?: string;
  landlordEmail?: string;
  agent?: string;
}

export interface ActivityItem {
  icon: string;
  tone: 'blue' | 'amber' | 'grey' | 'purple';
  title: string;
  link?: string;
  actor: 'System' | string;
  when: string;
  detail?: string;
}
