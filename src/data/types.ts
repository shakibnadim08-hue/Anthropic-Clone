export interface NavDropdownColumn {
  heading?: string;
  links: { label: string; docId: string; external?: boolean }[];
}

export interface NavDropdownConfig {
  id: 'research' | 'policy' | 'commitments' | 'company' | 'tryClaude';
  label: string;
  align: 'left' | 'right';
  widthClass: string;
  columns: NavDropdownColumn[];
}

export interface AnnouncementLinkItem {
  label: string;
  docId: string;
  icon: 'arrow' | 'download' | 'external';
}

export interface AnnouncementRow {
  title: string;
  links: AnnouncementLinkItem[];
}

export interface AnnouncementCardData {
  id: string;
  category: string;
  date: string;
  title: string;
  description: string;
  rows: AnnouncementRow[];
  docId: string;
}

export interface SafetyCardData {
  id: string;
  kicker: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  docId: string;
}

export interface FooterAccordionItem {
  id: string;
  title: string;
  columns?: { label: string; docId: string; external?: boolean }[][];
  links: { label: string; docId: string; external?: boolean }[];
}

export interface FeaturedMenuStory {
  id: string;
  category?: string;
  date: string;
  title: string;
  docId: string;
  image: string;
  aspect: 'wide' | 'square';
}

export interface EditorialDocument {
  id: string;
  category: string;
  date?: string;
  title: string;
  subtitle: string;
  image?: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  specs?: { label: string; value: string }[];
  actionLabel?: string;
}
