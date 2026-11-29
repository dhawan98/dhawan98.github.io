export interface SectionLink {
  id: string;
  label: string;
}

export const navigationItems: SectionLink[] = [
  { id: 'bio', label: 'About' },
  { id: 'atlas', label: 'Atlas' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'beyond', label: 'Beyond the Lab' },
];
