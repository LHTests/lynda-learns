// Upcoming events shown in the "Coming up" strip on the home page.
// To add one, copy a block and change the details. Past events disappear
// automatically the next time the site is built (i.e. when you next publish).

export interface EventItem {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  time: string;
  url: string;
  organiser: string;
}

export const events: EventItem[] = [
  {
    title: 'If AI Is Everywhere, What Shall I Do?',
    date: '2027-01-21',
    time: '13:30–14:30 UK',
    url: 'https://www.ministryoftesting.com/chapters/ai/events/if-ai-is-everywhere-what-shall-i-do-210127',
    organiser: 'Ministry of Testing',
  },
  {
    title: 'AI Governance: Whose Headache Is It Anyway?',
    date: '2027-02-25',
    time: '13:30–14:30 UK',
    url: 'https://www.ministryoftesting.com/chapters/ai/events/ai-governance-whose-headache-is-it-anyway-250227',
    organiser: 'Ministry of Testing',
  },
  {
    title: "Don't Trust Claims, Test the Harness",
    date: '2027-04-22',
    time: '13:30–14:30 UK',
    url: 'https://www.ministryoftesting.com/chapters/ai/events/don-t-trust-claims-test-the-harness-220427',
    organiser: 'Ministry of Testing',
  },
];
