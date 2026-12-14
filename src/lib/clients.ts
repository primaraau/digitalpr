// How each client is shown on the site. The key is the client name exactly as Relay's release
// feed gives it. A client not listed here is still counted in the totals but gets no card.
// Robert, 14 Dec 2026: clients may be named on digitalpr.com.au.
export interface ClientInfo {
  name: string;
  sector: string;
  quote?: { text: string; who: string; role: string; source: 'Google review' | 'Client' };
}

export const CLIENTS: Record<string, ClientInfo> = {
  'Credit24': {
    name: 'Credit24', sector: 'Personal finance',
    quote: {
      text: 'We engaged Primara Research for a 3-month digital PR pilot for Credit24, and the results exceeded our expectations. Their speed of execution, valuable insights and quality media coverage have been outstanding.',
      who: 'Tiffany Nguyen', role: 'Head of Growth and Sales, Credit24', source: 'Google review',
    },
  },
  'Airteam': {
    name: 'Airteam', sector: 'Air conditioning',
    quote: {
      text: 'The team at Digital PR worked hard to drive brand recognition for us through digital media. Always thinking of different story angles and taking a data-driven and sometimes divergent approach to news.',
      who: 'Patrick Goffin', role: 'Executive Director, Airteam', source: 'Google review',
    },
  },
  'Money.com.au': { name: 'money.com.au', sector: 'Personal finance' },
  'homeloanrates.com.au': { name: 'homeloanrates.com.au', sector: 'Home loans' },
  'Green Energy': {
    name: 'Green.com.au', sector: 'Solar and batteries',
    quote: {
      text: 'Working with DigitalPR has been an excellent investment. Their program launched quickly and precisely, we were part of the journey and the ROI has been awesome.',
      who: 'David Green', role: 'CEO, Green.com.au', source: 'Google review',
    },
  },
  'Temple & Webster': { name: 'Temple & Webster', sector: 'Furniture and homewares' },
  'National Courses': { name: 'National Courses', sector: 'Training' },
  'Ourtop10.com.au': { name: 'Ourtop10.com.au', sector: 'Consumer reviews' },
  'Fishbowl Inventory': {
    name: 'Fishbowl Inventory', sector: 'Software',
    quote: {
      text: 'The volume of stories generated and the level of media uptake exceeded our expectations, with Primara consistently identifying opportunities and securing interest from a wide range of media outlets.',
      who: 'Craig Scarr', role: 'Marketing Director, Fishbowl Inventory', source: 'Google review',
    },
  },
  'SuperConcepts': { name: 'SuperConcepts', sector: 'Superannuation' },
  'refinance.com.au': { name: 'refinance.com.au', sector: 'Home loans' },
  'Angel Aesthetics Clinic': { name: 'Angel Aesthetics', sector: 'Health and beauty' },
  'Workclone': { name: 'Workclone', sector: 'AI and software' },
  'PRX Vault': { name: 'PRX Vault', sector: 'Shopping and cashback' },
  'VroomVroomVroom': { name: 'VroomVroomVroom', sector: 'Car hire' },
  'The Shed Company': { name: 'The Shed Company', sector: 'Sheds and steel buildings' },
  'Bheja.ai': { name: 'Bheja.ai', sector: 'AI' },
};

// Never shown as a client (our own research, tests, unnamed).
export const HIDDEN_CLIENTS = new Set(['Primara Research', 'Aegentra', '']);

// A client gets a card once it has this much coverage, so a single pickup is never a "case study".
export const CARD_MIN = { stories: 2, placements: 5 };

// The journalist's word: shown beside the coverage, not attached to a client.
export const JOURNALIST_QUOTE = {
  text: 'This is a story I’ve been wanting to write since I started reporting on property. I thought people with young children, or who want to have children, were starting to leave Sydney due to housing affordability but it was a tricky trend to show. Thanks to Primara Research for the great analysis.',
  who: 'Lucy Slade', role: 'Reporter, The Australian Financial Review',
};
