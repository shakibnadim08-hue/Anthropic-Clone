import { EDITORIAL_DOCS } from './editorial';

export const TOP_SEARCHES = [
  'Alignment',
  'Cybersecurity',
  'Interpretability',
  'Life sciences',
  'Safeguards',
  'Transparency',
];
export const SEARCHABLE_ITEMS = Object.values(EDITORIAL_DOCS).map((doc) => ({
  id: doc.id,
  title: doc.title,
  category: doc.category,
  date: doc.date,
  subtitle: doc.subtitle,
  image: doc.image,
}));
