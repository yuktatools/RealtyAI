/** AI stories, review queue items and AI-service settings. */

export interface Story {
  id: string;
  title: string;
  prio: 'Must' | 'Should' | 'Could';
  sprint: string;
  sprintName: string;
  sprintDates: string;
  service: string;
  model: string;
  target: string;
  whenOff: string;
  us: string;
  epic: string;
  on: boolean;
  evalSet: string;
}

export interface Epic {
  id: string;
  title: string;
  desc: string;
  long: string;
}

export const EPICS: Epic[] = [
  { id: 'EP-AI-01', title: 'Lead intake intelligence', desc: 'Recognize tour-request emails and turn them into lead records without retyping.', long: 'Recognize tour-request emails from any listing source and turn them into clean lead records without manual typing.' },
  { id: 'EP-AI-02', title: 'Conversational screening agent', desc: 'Run pre-screening by text and hand every lead to the agent for a human decision.', long: 'AI texting assistant runs pre-screening, turns free-text replies into structured answers, hands every lead to the agent for a human decision.' },
  { id: 'EP-AI-03', title: 'Reply understanding', desc: 'Interpret replies about tour times, changes and interest so the right step runs.', long: 'AI interprets what a lead means in a text (picking a time, cancelling, showing interest) so the right scheduling or tracker action runs.' },
  { id: 'EP-AI-04', title: 'Self-tour verification assist', desc: 'Prepare photos and lead details so the agent can decide in one step.', long: 'AI prepares ID photos and lead details so the agent can approve or decline a self-tour in one step.' },
  { id: 'EP-AI-05', title: 'Application intelligence', desc: 'Gather applicant details and summarize RentSpree reports into a landlord-ready draft.', long: 'AI gathers applicant details and summarizes completed RentSpree applications into a landlord-ready recommendation draft.' },
];

const S1 = ['S1', 'Lead intake', 'Dec 14, 2026 – Jan 8, 2027'];
const S2 = ['S2', 'Screening', 'Jan 11 – Jan 22, 2027'];
const S3 = ['S3', 'Replies & tours', 'Jan 25 – Feb 5, 2027'];
const S4 = ['S4', 'Applications', 'Feb 8 – Feb 19, 2027'];
const mk = (s: string[]) => ({ sprint: s[0], sprintName: s[1], sprintDates: s[2] });

export const STORIES: Story[] = [
  { id: 'AI-01', title: 'Classify inbound emails as tour requests', prio: 'Should', ...mk(S1), service: 'Email classifier', model: 'small model', target: '≥90% recall on unknown-source requests', whenOff: 'Emails from unknown senders go to the review queue unclassified.', us: 'US-04', epic: 'EP-AI-01', on: true, evalSet: '100 emails' },
  { id: 'AI-02', title: 'Extract lead details from emails', prio: 'Must', ...mk(S1), service: 'Lead extractor', model: 'small model', target: '≥95% field accuracy, 0 invented values', whenOff: 'Tour-request emails wait in the review queue for manual entry.', us: 'US-05', epic: 'EP-AI-01', on: true, evalSet: '80 emails across 4 formats, 20 with missing fields' },
  { id: 'AI-03', title: 'Run basic screening by text', prio: 'Must', ...mk(S2), service: 'Screening conversation', model: 'mid model', target: '≥95% fields captured, script order 100%', whenOff: 'New leads go to the agent for manual first contact.', us: 'US-08', epic: 'EP-AI-02', on: true, evalSet: '40 scripted conversations' },
  { id: 'AI-04', title: 'Ask and parse financial questions', prio: 'Must', ...mk(S2), service: 'Screening conversation', model: 'mid model', target: '≥95% correct values, 0 eligibility statements', whenOff: 'Financial questions are left for the agent to ask.', us: 'US-09', epic: 'EP-AI-02', on: true, evalSet: '60 financial replies' },
  { id: 'AI-05', title: 'Summarize screening for agent review', prio: 'Must', ...mk(S2), service: 'Summarizer / drafter', model: 'mid model', target: '0 factual errors (20 leads)', whenOff: 'Leads reach Ready for review with raw answers and no summary.', us: 'US-10', epic: 'EP-AI-02', on: true, evalSet: '20 screened leads' },
  { id: 'AI-06', title: 'Detect opt-out beyond STOP', prio: 'Must', ...mk(S2), service: 'Inbound-text intent router', model: 'small model', target: '≥95% soft opt-out recall, 100% STOP', whenOff: 'Only the fixed STOP keywords opt a lead out; other replies go to the agent.', us: 'US-11', epic: 'EP-AI-02', on: true, evalSet: '150 texts' },
  { id: 'AI-07', title: 'Interpret tour-time replies and book', prio: 'Should', ...mk(S3), service: 'Inbound-text intent router', model: 'small model', target: '≥98% correct slot, 0 double-bookings', whenOff: 'Slot replies go to the agent to book by hand.', us: 'US-14', epic: 'EP-AI-03', on: true, evalSet: '100 slot replies' },
  { id: 'AI-08', title: 'Detect cancel / reschedule intent', prio: 'Should', ...mk(S3), service: 'Inbound-text intent router', model: 'small model', target: '≥95% intent accuracy', whenOff: 'Replies about booked tours go to the agent unlabelled.', us: 'US-17', epic: 'EP-AI-03', on: true, evalSet: '80 texts' },
  { id: 'AI-09', title: 'Classify post-tour replies', prio: 'Should', ...mk(S3), service: 'Inbound-text intent router', model: 'small model', target: '≥95% category accuracy', whenOff: 'Post-tour replies go to the agent unlabelled.', us: 'US-23', epic: 'EP-AI-03', on: true, evalSet: '80 post-tour replies' },
  { id: 'AI-10', title: 'Photo quality pre-check (no face match in MVP)', prio: 'Could', ...mk(S4), service: 'Photo check', model: 'vision or ID vendor', target: 'Unreadable photos caught ≥95%, advisory only', whenOff: 'No photo pre-check; the approval packet says "Not collected".', us: 'US-19', epic: 'EP-AI-04', on: false, evalSet: '40 test photos' },
  { id: 'AI-11', title: 'One-tap self-tour approval packet', prio: 'Should', ...mk(S3), service: 'Summarizer / drafter', model: 'mid model', target: 'Approve hidden on occupied units 100%', whenOff: 'Self-tour requests reach the agent without a prepared packet.', us: 'US-20', epic: 'EP-AI-04', on: true, evalSet: '15 packets' },
  { id: 'AI-12', title: 'Collect adult applicant emails', prio: 'Should', ...mk(S4), service: 'Inbound-text intent router', model: 'small model', target: '≥95% pairs correct, typos confirmed', whenOff: 'The agent collects applicant emails by hand.', us: 'US-24', epic: 'EP-AI-05', on: true, evalSet: '40 replies' },
  { id: 'AI-13', title: 'Summarize application, draft landlord email', prio: 'Must', ...mk(S4), service: 'Summarizer / drafter', model: 'mid model', target: 'Numbers match source 20/20, never auto-sent', whenOff: 'Reports are attached to the lead with no summary or draft.', us: 'US-31', epic: 'EP-AI-05', on: true, evalSet: '20 redacted RentSpree reports' },
];

export interface AiService {
  name: string;
  stories: string[];
  threshold: number;
  def: number;
  inReview: number;
  prompt: string;
  model: string;
  modelNote: string;
  deployed: boolean;
}

export const SERVICES: AiService[] = [
  { name: 'Email classifier', stories: ['AI-01'], threshold: 0.8, def: 0.8, inReview: 3, prompt: 'email-classifier@v4', model: 'small-fast/2027-02', modelNote: 'Small, fast model', deployed: true },
  { name: 'Lead extractor', stories: ['AI-02'], threshold: 0.8, def: 0.8, inReview: 2, prompt: 'lead-extractor@v6', model: 'small-fast/2027-02', modelNote: 'Small, fast model', deployed: true },
  { name: 'Screening conversation', stories: ['AI-03', 'AI-04'], threshold: 0.8, def: 0.8, inReview: 1, prompt: 'screening-conversation@v9', model: 'mid/2027-02', modelNote: 'Mid-size model', deployed: true },
  { name: 'Inbound-text intent router', stories: ['AI-06', 'AI-07', 'AI-08', 'AI-09', 'AI-12'], threshold: 0.85, def: 0.85, inReview: 2, prompt: 'intent-router@v7', model: 'small-fast/2027-02', modelNote: 'Small, fast model', deployed: true },
  { name: 'Summarizer / drafter', stories: ['AI-05', 'AI-11', 'AI-13'], threshold: 0.8, def: 0.8, inReview: 0, prompt: 'summarizer@v5', model: 'mid/2027-02', modelNote: 'Mid-size model', deployed: true },
  { name: 'Photo check', stories: ['AI-10'], threshold: 0.85, def: 0.85, inReview: 0, prompt: 'photo-check@v0', model: 'not deployed', modelNote: 'Vision model or ID vendor (not deployed)', deployed: false },
];

export const FIXED_RULES: [string, string][] = [
  ['Screening script', 'Screening script v1.3'],
  ['STOP keyword rules', 'stop-keywords@v1'],
  ['Opt-out confirmation', 'opt-out-confirmation@v1'],
  ['Inbox poll', '3 min'],
  ['Re-asks per question', '1, then "Not answered"'],
  ['Tour length', '30 min'],
  ['Buffer between properties', '30 min'],
  ['Post-tour check-in', '60 min after the tour'],
  ['No-show rule', 'No check-in by tour time + 15 min'],
  ['Photo re-upload requests', 'At most 2'],
];

export const STATE_SWITCHES = [
  { code: 'GA', name: 'Georgia', note: 'Demo pilot state. Still covered by the open legal review of AI-10.', legal: false },
  { code: 'IL', name: 'Illinois', note: 'Illinois BIPA (biometric privacy). Legal review is open.', legal: true },
  { code: 'TX', name: 'Texas', note: 'Texas biometric privacy law. Legal review is open.', legal: true },
  { code: 'WA', name: 'Washington', note: 'Washington biometric privacy law. Legal review is open.', legal: true },
];

/* ---------------- Review queue ---------------- */
export interface ReviewItem {
  id: string;
  group: 'Email classification' | 'Lead extraction' | 'Text intent' | 'Failed output validation';
  story: string;
  title: string;
  quote: string;
  output: string;
  outputIcon: 'sparkles' | 'warn';
  conf: number;
  threshold: number;
  when: string;
  from?: string;
  subject?: string;
  received?: string;
  body?: string;
  category?: string;
  reason?: string;
  service: string;
  prompt: string;
  model: string;
  options: { label: string; note: string; ai?: boolean }[];
}

const EMAIL_OPTIONS = (ai: string) => [
  { label: 'Tour request', note: 'Marked processed as a tour request. Lead extraction (AI-02) is the next step.', ai: ai === 'Tour request' },
  { label: 'General question', note: 'Marked processed. A person answers it; the classifier never replies.', ai: ai === 'General question' },
  { label: 'Spam or marketing', note: 'Filed, not deleted. It stays in the email log.', ai: ai === 'Spam or marketing' },
  { label: 'Other', note: 'Filed, not deleted. It stays in the email log.', ai: ai === 'Other' },
];

export const REVIEW_ITEMS: ReviewItem[] = [
  { id: 'R-902', group: 'Email classification', story: 'AI-01', title: 'General question needs a person', quote: '"What\'s the pet policy at the Alder St apartment?"', output: 'General question', outputIcon: 'sparkles', conf: 0.84, threshold: 0.8, when: '37 min ago', from: 'Theo Banks <theo.banks@example.com>', subject: 'Question about Alder St', received: 'Today · 9:52 AM', body: "What's the pet policy at the Alder St apartment? I have a small dog.", category: 'general_question', reason: 'Classified general_question (0.84). General questions always go to the agent; the classifier never replies.', service: 'Email classifier', prompt: 'email-classifier@v4', model: 'small-fast/2027-02', options: EMAIL_OPTIONS('General question') },
  { id: 'R-901', group: 'Email classification', story: 'AI-01', title: 'Low-confidence classification', quote: 'Forwarded marketplace message: "is this still available"', output: 'Tour request', outputIcon: 'sparkles', conf: 0.62, threshold: 0.8, when: '2 h ago', from: 'Marketplace notifications <noreply@marketplace.example>', subject: 'Fwd: New message about your listing', received: 'Today · 8:10 AM', body: 'is this still available', category: 'tour_request', reason: 'Short message with no tour time or name. Could be a tour request or a general question.', service: 'Email classifier', prompt: 'email-classifier@v4', model: 'small-fast/2027-02', options: EMAIL_OPTIONS('Tour request') },
  { id: 'R-898', group: 'Email classification', story: 'AI-01', title: 'Low-confidence classification', quote: 'Vendor invoice mentioning 1310 Willow Bend Dr', output: 'Other', outputIcon: 'sparkles', conf: 0.74, threshold: 0.8, when: 'yesterday', from: 'Larkfield Lawn Care <billing@lawncare.example>', subject: 'Invoice #4471 – 1310 Willow Bend Dr', received: 'Yesterday · 4:18 PM', body: 'Please find attached invoice #4471 for lawn service at 1310 Willow Bend Dr. Payment due in 30 days.', category: 'other', reason: 'Mentions a pilot address but has no inquiry language.', service: 'Email classifier', prompt: 'email-classifier@v4', model: 'small-fast/2027-02', options: EMAIL_OPTIONS('Other') },
  { id: 'R-899', group: 'Lead extraction', story: 'AI-02', title: 'Property not matched', quote: 'Isabel Cruz wrote "the 2 bedroom on Sycamore near the park"', output: 'No value saved', outputIcon: 'warn', conf: 0.41, threshold: 0.8, when: '1 h ago', from: 'Isabel Cruz <isabel.cruz@example.com>', subject: 'Apartment', received: 'Today · 8:47 AM', body: "Hi, is the 2 bedroom on Sycamore near the park still open? I'd love to see it this week.", category: 'property', reason: 'No listed address matches exactly. 905 Sycamore Ave, Unit 2 is a 2 bd unit, but the email gives no number. The extractor flags it and never guesses.', service: 'Lead extractor', prompt: 'lead-extractor@v6', model: 'small-fast/2027-02', options: [{ label: '905 Sycamore Ave, Unit 2', note: 'Link the lead to this property.' }, { label: 'Another property', note: 'Pick from the property list.' }, { label: 'Leave unmatched', note: 'The lead stays in Needs info.' }] },
  { id: 'R-897', group: 'Lead extraction', story: 'AI-02', title: 'Two phone numbers in one email', quote: 'Sam Whitaker: "404 555 0133 (or 0139 in the evenings)"', output: '(404) 555-0133', outputIcon: 'sparkles', conf: 0.66, threshold: 0.8, when: 'yesterday', from: 'Sam Whitaker <sam.w@example.com>', subject: 'Tour 418 Alder', received: 'Yesterday · 1:02 PM', body: 'Hi! I want to see 418 Alder this weekend. Call or text 404 555 0133 (or 0139 in the evenings).', category: 'phone', reason: 'Two numbers found. The first is saved as primary; the second is ambiguous.', service: 'Lead extractor', prompt: 'lead-extractor@v6', model: 'small-fast/2027-02', options: [{ label: '(404) 555-0133', note: 'Save as the lead phone.', ai: true }, { label: '(404) 555-0139', note: 'Save as the lead phone.' }, { label: 'Ask the lead', note: 'The agent asks which number to text.' }] },
  { id: 'R-895', group: 'Text intent', story: 'AI-06', title: 'Soft opt-out?', quote: 'Olivia Grant: "found another place, thanks"', output: 'Not interested in this property', outputIcon: 'sparkles', conf: 0.88, threshold: 0.85, when: 'yesterday', body: 'found another place, thanks', category: 'not_interested', reason: 'Could be a soft opt-out or just not interested in this unit. Texts are paused until an agent decides.', service: 'Inbound-text intent router', prompt: 'intent-router@v7', model: 'small-fast/2027-02', options: [{ label: 'Not interested in this property', note: 'Close the lead. No more texts about this unit.', ai: true }, { label: 'Opt-out', note: 'Record an opt-out. No texts are ever sent again.' }, { label: 'Other', note: 'The agent replies by hand.' }] },
  { id: 'R-894', group: 'Text intent', story: 'AI-08', title: 'Ambiguous intent', quote: 'Fatima Zahra after a no-show: "sorry!! can we still come by?"', output: 'Reschedule', outputIcon: 'sparkles', conf: 0.71, threshold: 0.85, when: 'yesterday', body: 'sorry!! can we still come by?', category: 'reschedule', reason: 'No time given. Could mean today or a new slot.', service: 'Inbound-text intent router', prompt: 'intent-router@v7', model: 'small-fast/2027-02', options: [{ label: 'Reschedule', note: 'Offer new slots.', ai: true }, { label: 'Cancel', note: 'Cancel the tour.' }, { label: 'Other', note: 'The agent replies by hand.' }] },
  { id: 'R-893', group: 'Failed output validation', story: 'AI-04', title: 'Output failed validation', quote: 'Derek Shaw: "5k a month, credit around 680... well maybe 700 idk"', output: 'No value saved', outputIcon: 'warn', conf: 0.58, threshold: 0.8, when: 'yesterday', body: '5k a month, credit around 680... well maybe 700 idk', category: 'financial', reason: 'The model output failed the JSON schema (credit range not a single bucket), so nothing was saved.', service: 'Screening conversation', prompt: 'screening-conversation@v9', model: 'mid/2027-02', options: [{ label: 'Income $5,000 · credit 650–699', note: 'Save these values as stated by lead.' }, { label: 'Income $5,000 · credit 700–749', note: 'Save these values as stated by lead.' }, { label: 'Re-ask the lead', note: 'One re-ask, then "Not answered".' }] },
];
