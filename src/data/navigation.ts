import type { FooterAccordionItem, FeaturedMenuStory, NavDropdownConfig } from './types';

export const NAV_DROPDOWNS: Record<NavDropdownConfig['id'], NavDropdownConfig> = {
  research: {
    id: 'research',
    label: 'Research',
    align: 'left',
    widthClass: 'w-[476px]',
    columns: [
      {
        links: [
          { label: 'Overview', docId: 'research-overview' },
          { label: 'Alignment', docId: 'claude-constitution' },
          { label: 'Interpretability', docId: 'research-interpretability' },
          { label: 'Engineering', docId: 'research-engineering' },
          { label: 'Science', docId: 'claude-conjectures' },
        ],
      },
      {
        links: [
          { label: 'The Anthropic Institute', docId: 'anthropic-institute' },
          { label: 'Economics', docId: 'economic-futures' },
          { label: 'Frontier Red Team', docId: 'rsp' },
          { label: 'Societal Impacts', docId: 'core-safety' },
        ],
      },
    ],
  },
  policy: {
    id: 'policy',
    label: 'Policy',
    align: 'left',
    widthClass: 'w-[280px]',
    columns: [
      {
        links: [
          { label: 'Overview', docId: 'core-safety' },
          { label: 'Policy on the AI Exponential', docId: 'ai-exponential' },
        ],
      },
    ],
  },
  commitments: {
    id: 'commitments',
    label: 'Commitments',
    align: 'left',
    widthClass: 'w-[512px]',
    columns: [
      {
        links: [
          { label: "Claude's Constitution", docId: 'claude-constitution' },
          { label: 'Beneficial Deployments', docId: 'beneficial-deployments' },
          { label: 'Responsible Scaling Policy', docId: 'rsp' },
          { label: 'Frontier Safety Roadmap', docId: 'frontier-safety-roadmap' },
        ],
      },
      {
        links: [
          { label: 'Transparency', docId: 'transparency-hub' },
          { label: 'Threat Intelligence', docId: 'threat-intelligence' },
        ],
      },
    ],
  },
  company: {
    id: 'company',
    label: 'Company',
    align: 'right',
    widthClass: 'w-[640px]',
    columns: [
      {
        heading: 'Who we are',
        links: [
          { label: 'About us', docId: 'about-us' },
          { label: 'Leadership', docId: 'leadership' },
          { label: 'Public benefit report', docId: 'public-benefit' },
          { label: 'Customers', docId: 'customers' },
          { label: 'Inside Anthropic', docId: 'inside-anthropic' },
        ],
      },
      {
        heading: 'Join us',
        links: [
          { label: 'Careers', docId: 'careers' },
          { label: 'Events', docId: 'events' },
        ],
      },
      {
        heading: 'Programs',
        links: [
          { label: 'Claude Corps', docId: 'claude-corps' },
          { label: 'Economic Futures', docId: 'economic-futures' },
        ],
      },
    ],
  },
  tryClaude: {
    id: 'tryClaude',
    label: 'Try Claude',
    align: 'right',
    widthClass: 'w-[216px]',
    columns: [
      {
        links: [
          { label: 'Claude AI', docId: 'try-claude' },
          { label: 'Console', docId: 'try-claude' },
        ],
      },
    ],
  },
};
export const FOOTER_ACCORDIONS: FooterAccordionItem[] = [
  {
    id: 'research',
    title: 'Research',
    links: [
      { label: 'Overview', docId: 'research-overview' },
      { label: 'Alignment', docId: 'claude-constitution' },
      { label: 'Interpretability', docId: 'research-interpretability' },
      { label: 'Engineering', docId: 'research-engineering' },
      { label: 'Science', docId: 'claude-conjectures' },
      { label: 'The Anthropic Institute', docId: 'anthropic-institute' },
      { label: 'Economics', docId: 'economic-futures' },
      { label: 'Frontier Red Team', docId: 'rsp' },
    ],
  },
  {
    id: 'policy',
    title: 'Policy',
    links: [
      { label: 'Overview', docId: 'core-safety' },
      { label: 'Policy on the AI Exponential', docId: 'ai-exponential' },
    ],
  },
  {
    id: 'commitments',
    title: 'Commitments',
    links: [
      { label: "Claude's Constitution", docId: 'claude-constitution' },
      { label: 'Beneficial Deployments', docId: 'beneficial-deployments' },
      { label: 'Responsible Scaling Policy', docId: 'rsp' },
      { label: 'Frontier Safety Roadmap', docId: 'frontier-safety-roadmap' },
      { label: 'Transparency', docId: 'transparency-hub' },
      { label: 'Threat Intelligence', docId: 'threat-intelligence' },
    ],
  },
  {
    id: 'company',
    title: 'Company',
    links: [
      { label: 'About us', docId: 'about-us' },
      { label: 'Leadership', docId: 'leadership' },
      { label: 'Public benefit report', docId: 'public-benefit' },
      { label: 'Customers', docId: 'customers' },
      { label: 'Inside Anthropic', docId: 'inside-anthropic' },
      { label: 'Careers', docId: 'careers' },
      { label: 'Events', docId: 'events' },
    ],
  },
  {
    id: 'products',
    title: 'Products',
    columns: [
      [
        { label: 'Claude', docId: 'try-claude', external: true },
        { label: 'Claude Code Enterprise', docId: 'customers', external: true },
        { label: '@Claude', docId: 'try-claude', external: true },
        { label: 'Claude Duet', docId: 'try-claude', external: true },
        { label: 'Claude Security', docId: 'threat-intelligence', external: true },
        { label: 'Claude for Microsoft 365', docId: 'customers', external: true },
        { label: 'Pricing', docId: 'contact-sales', external: true },
      ],
      [
        { label: 'Claude Code', docId: 'try-claude', external: true },
        { label: 'Claude Cowork', docId: 'try-claude', external: true },
        { label: 'Claude Design', docId: 'try-claude', external: true },
        { label: 'Claude Science', docId: 'claude-conjectures', external: true },
        { label: 'Claude for Chrome', docId: 'download-app', external: true },
        { label: 'Skills', docId: 'try-claude', external: true },
        { label: 'Claude Platform', docId: 'try-claude', external: true },
      ],
    ],
    links: [
      { label: 'Claude', docId: 'try-claude', external: true },
      { label: 'Claude Code', docId: 'try-claude', external: true },
      { label: 'Claude Code Enterprise', docId: 'customers', external: true },
      { label: 'Claude Cowork', docId: 'try-claude', external: true },
      { label: '@Claude', docId: 'try-claude', external: true },
      { label: 'Claude Design', docId: 'try-claude', external: true },
      { label: 'Claude Duet', docId: 'try-claude', external: true },
      { label: 'Claude Science', docId: 'claude-conjectures', external: true },
      { label: 'Claude Security', docId: 'threat-intelligence', external: true },
      { label: 'Claude for Chrome', docId: 'download-app', external: true },
      { label: 'Claude for Microsoft 365', docId: 'customers', external: true },
      { label: 'Skills', docId: 'try-claude', external: true },
      { label: 'Pricing', docId: 'contact-sales', external: true },
      { label: 'Claude Platform', docId: 'try-claude', external: true },
    ],
  },
  {
    id: 'models',
    title: 'Models',
    columns: [
      [
        { label: 'Mythos', docId: 'model-mythos-52' },
        { label: 'Fable', docId: 'model-fable-52' },
        { label: 'Opus', docId: 'model-opus-56' },
        { label: 'Sonnet', docId: 'model-sonnet-56' },
        { label: 'Haiku', docId: 'model-haiku' },
      ],
    ],
    links: [
      { label: 'Mythos', docId: 'model-mythos-52' },
      { label: 'Fable', docId: 'model-fable-52' },
      { label: 'Opus', docId: 'model-opus-56' },
      { label: 'Sonnet', docId: 'model-sonnet-56' },
      { label: 'Haiku', docId: 'model-haiku' },
    ],
  },
  {
    id: 'solutions',
    title: 'Solutions',
    links: [
      { label: 'Software engineering', docId: 'research-engineering' },
      { label: 'Scientific research', docId: 'claude-conjectures' },
      { label: 'Financial analysis', docId: 'fable-mythos-52' },
      { label: 'Public sector', docId: 'ai-exponential' },
    ],
  },
  {
    id: 'help',
    title: 'Help and security',
    links: [
      { label: 'System status', docId: 'transparency-hub' },
      { label: 'Threat intelligence', docId: 'threat-intelligence' },
      { label: 'Support center', docId: 'contact-sales' },
    ],
  },
  {
    id: 'terms',
    title: 'Terms and policies',
    links: [
      { label: 'Privacy policy', docId: 'policy-briefs' },
      { label: 'Terms of service', docId: 'policy-briefs' },
      { label: 'Usage policy', docId: 'claude-constitution' },
      { label: 'Transparency reporting', docId: 'transparency-hub' },
    ],
  },
];
export const MENU_FEATURED_STORIES: FeaturedMenuStory[] = [
  {
    id: 'story-opus',
    category: 'Announcements',
    date: 'Dec 21, 2026',
    title: 'Introducing Claude Opus 5.6 and Claude Sonnet 5.6',
    docId: 'opus-sonnet-56',
    image: '/assets/images/menu-opus.png',
    aspect: 'wide',
  },
  {
    id: 'story-math',
    date: 'Dec 23, 2026',
    title: 'Tools for building a golden library for all of mathematics',
    docId: 'golden-math-library',
    image: '/assets/images/menu-math.png',
    aspect: 'square',
  },
  {
    id: 'story-darkmatter',
    date: 'Dec 22, 2026',
    title: 'Will Claude discover dark matter? No, but it can help (a lot)',
    docId: 'dark-matter',
    image: '/assets/images/menu-darkmatter.png',
    aspect: 'square',
  },
  {
    id: 'story-oss',
    date: 'Dec 22, 2026',
    title: 'OSS Scanner: Early results and updates',
    docId: 'oss-scanner',
    image: '/assets/images/menu-oss.png',
    aspect: 'square',
  },
  {
    id: 'story-ai-research',
    date: 'Dec 21, 2026',
    title: 'How AI is changing AI research',
    docId: 'ai-changing-research',
    image: '/assets/images/menu-ai-research.png',
    aspect: 'square',
  },
];
