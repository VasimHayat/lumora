export interface NavItem {
  label: string;
  icon: string; // PrimeIcon class
  route: string;
  badge?: string;
}

export interface NavSection {
  heading: string;
  items: NavItem[];
}

/** Primary navigation used by the sidebar. */
export const NAV_SECTIONS: NavSection[] = [
  {
    heading: 'Overview',
    items: [{ label: 'Dashboard', icon: 'pi pi-home', route: '/dashboard' }],
  },
  {
    heading: 'Learn',
    items: [
      { label: 'Modules', icon: 'pi pi-book', route: '/learn' },
      { label: 'Glossary', icon: 'pi pi-list', route: '/glossary' },
    ],
  },
  {
    heading: 'Practice',
    items: [
      { label: 'Markets', icon: 'pi pi-chart-bar', route: '/markets' },
      { label: 'Charts Lab', icon: 'pi pi-chart-line', route: '/charts-lab' },
      { label: 'Calculators', icon: 'pi pi-calculator', route: '/calculators' },
    ],
  },
];
