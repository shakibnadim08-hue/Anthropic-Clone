import type { AnnouncementCardData, SafetyCardData } from './types';

export const ANNOUNCEMENT_CARDS: AnnouncementCardData[] = [
  {
    id: 'opus-sonnet-56',
    category: 'Announcements',
    date: 'Dec 21, 2026',
    title: 'Introducing Opus 5.6 and Sonnet 5.6',
    description:
      'More intelligent models for coding, analysis, and visual work. Claude Opus 5.6 brings new depth to complex coding, knowledge work, and interactive artifacts, and Claude Sonnet 5.6 delivers higher quality to everyday reports, reviews, and bug fixes.',
    rows: [
      {
        title: 'Model Details',
        links: [
          { label: 'Opus', docId: 'model-opus-56', icon: 'arrow' },
          { label: 'Sonnet', docId: 'model-sonnet-56', icon: 'arrow' },
        ],
      },
      {
        title: 'System Card',
        links: [{ label: 'View', docId: 'system-card-56', icon: 'download' }],
      },
    ],
    docId: 'opus-sonnet-56',
  },
  {
    id: 'claude-conjectures',
    category: 'Science',
    date: 'Dec 17, 2026',
    title: 'Introducing Claude Conjectures',
    description:
      'An open catalog of promising biology ideas our scientists found with Claude, plus up to $100 million in grants to help researchers explore them.',
    rows: [
      {
        title: 'Catalog',
        links: [{ label: 'Explore', docId: 'conjectures-catalog', icon: 'external' }],
      },
    ],
    docId: 'claude-conjectures',
  },
  {
    id: 'fable-mythos-52',
    category: 'Announcements',
    date: 'Nov 9, 2026',
    title: 'Introducing Fable 5.2 and Mythos 5.2',
    description:
      'Our most capable models for daunting technical work. Claude Fable 5.2 sets a new bar in coding, finance, and the sciences.',
    rows: [
      {
        title: 'Model Details',
        links: [
          { label: 'Fable', docId: 'model-fable-52', icon: 'arrow' },
          { label: 'Mythos', docId: 'model-mythos-52', icon: 'arrow' },
        ],
      },
      {
        title: 'System Card',
        links: [{ label: 'View', docId: 'system-card-52', icon: 'download' }],
      },
    ],
    docId: 'fable-mythos-52',
  },
];

export const SAFETY_CARDS: SafetyCardData[] = [
  {
    id: 'anthropic-institute',
    kicker: 'Institute',
    image: '/assets/images/card-institute.png',
    imageAlt: 'Classical architectural columns paired with geometric grid linework',
    title: 'The Anthropic Institute',
    description:
      'Our effort to confront the most significant challenges that powerful AI will pose to our societies.',
    docId: 'anthropic-institute',
  },
  {
    id: 'claude-constitution',
    kicker: 'Alignment',
    image: '/assets/images/card-constitution.png',
    imageAlt: 'Engraved compass rose overlaid on warm cream and yellow grid paper',
    title: 'Claude’s Constitution',
    description: 'A detailed description of our vision for Claude’s values and behavior.',
    docId: 'claude-constitution',
  },
  {
    id: 'rsp',
    kicker: 'Responsible Scaling Policy',
    image: '/assets/images/card-rsp.png',
    imageAlt: 'Green vertical bar beside an x-ray cross-section of a nautilus shell',
    title: 'Responsible scaling policy',
    description:
      'Our voluntary framework for managing catastrophic risks from advanced AI systems.',
    docId: 'rsp',
  },
  {
    id: 'core-safety',
    kicker: 'Policy',
    image: '/assets/images/card-policy.png',
    imageAlt: 'Muted blue and sage geometric rectangles overlaid on a classic cloud painting',
    title: 'Core views on AI safety',
    description:
      'Why we believe AI safety research is critical, and how we approach it at Anthropic.',
    docId: 'core-safety',
  },
];
