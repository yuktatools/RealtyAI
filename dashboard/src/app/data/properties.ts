import { Property } from './models';

const CITY = 'Larkfield, GA 30000';

export const PROPERTIES: Property[] = [
  { id: 'P-101', address: '22 Birch Ct', city: CITY, beds: 2, baths: 1, sqft: 940, rent: 1850, available: 'Mar 8', availableIn: 'In 4 days', unit: 'Whole home', pilot: true, vacant: true, lockboxReady: true, ownerCriteria: true, openLeads: 5, toursThisWeek: 1, applications: 1, landlord: 'Harold Voss', landlordEmail: 'harold.voss@example.com', agent: 'Maya Okafor' },
  { id: 'P-102', address: '418 Alder St, Unit 3A', city: CITY, beds: 1, baths: 1, sqft: 680, rent: 1450, available: 'Mar 1', availableIn: 'Available now', unit: '3A', pilot: true, vacant: true, lockboxReady: true, ownerCriteria: true, openLeads: 6, toursThisWeek: 3, applications: 1, extraTags: [{ text: '1 self-tour request', tone: 'warn', icon: 'key' }, { text: '1 ready for review', tone: 'warn', icon: 'eye' }], landlord: 'Ruth Abara', landlordEmail: 'ruth.abara@example.com', agent: 'Maya Okafor' },
  { id: 'P-103', address: '77 Juniper Way, Unit 12', city: CITY, beds: 3, baths: 2, sqft: 1320, rent: 2200, available: 'Apr 1', availableIn: 'In 28 days', unit: '12', pilot: true, vacant: false, lockboxReady: false, ownerCriteria: true, openLeads: 3, toursThisWeek: 1, applications: 1, extraTags: [{ text: '1 self-tour request', tone: 'warn', icon: 'key' }], landlord: 'Marta Lindqvist', landlordEmail: 'marta.lindqvist@example.com', agent: 'Daniel Reyes' },
  { id: 'P-104', address: '905 Sycamore Ave, Unit 2', city: CITY, beds: 2, baths: 1, sqft: 860, rent: 1675, available: 'Mar 10', availableIn: 'In 6 days', unit: '2', pilot: true, vacant: true, lockboxReady: true, ownerCriteria: true, openLeads: 3, toursThisWeek: 1, applications: 1, extraTags: [{ text: '1 ready for review', tone: 'warn', icon: 'eye' }], landlord: 'Owen Castellan', landlordEmail: 'owen.castellan@example.com', agent: 'Daniel Reyes' },
  { id: 'P-105', address: '1310 Willow Bend Dr', city: CITY, beds: 3, baths: 2.5, sqft: 1680, rent: 2450, available: 'Mar 15', availableIn: 'In 11 days', unit: 'Whole home', pilot: true, vacant: true, lockboxReady: true, ownerCriteria: false, openLeads: 5, toursThisWeek: 3, applications: 1, extraTags: [{ text: '1 ready for review', tone: 'warn', icon: 'eye' }], landlord: 'Grant Ellery', landlordEmail: 'grant.ellery@example.com', agent: 'Daniel Reyes' },
  { id: 'P-106', address: '56 Hawthorn Ln, Unit B', city: CITY, beds: 1, baths: 1, sqft: 610, rent: 1300, available: 'May 1', availableIn: 'In 58 days', unit: 'B', pilot: false, vacant: false, lockboxReady: false, ownerCriteria: true, openLeads: 0, toursThisWeek: 0, applications: 0 },
  { id: 'P-107', address: '240 Cedar Row, Unit 5', city: CITY, beds: 2, baths: 1, sqft: 800, rent: 1595, available: 'Mar 20', availableIn: 'In 16 days', unit: '5', pilot: false, vacant: true, lockboxReady: false, ownerCriteria: false, openLeads: 0, toursThisWeek: 0, applications: 0 },
  { id: 'P-108', address: '9 Linden Terrace', city: CITY, beds: 4, baths: 3, sqft: 2150, rent: 2900, available: 'Apr 15', availableIn: 'In 42 days', unit: 'Whole home', pilot: false, vacant: true, lockboxReady: true, ownerCriteria: true, openLeads: 0, toursThisWeek: 0, applications: 0 },
];

export const propertyById = (id: string | null | undefined) => PROPERTIES.find((p) => p.id === id);
export const propertyName = (id: string | null | undefined) => propertyById(id)?.address ?? 'No property matched';

export function selfTourText(p: Property): string {
  if (p.vacant && p.lockboxReady) return 'Self-tour approval available';
  if (!p.vacant && !p.lockboxReady) return 'Self-tour not available: unit is occupied, lockbox is not ready';
  if (!p.vacant) return 'Self-tour not available: unit is occupied';
  return 'Self-tour not available: lockbox is not ready';
}
