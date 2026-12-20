export type Offering = {
  id: string;
  title: string;
  category: string;
  description: string;
  note: string;
  artwork: 'festive' | 'welcome' | 'branded' | 'client';
};

// These are gifting categories, not specific catalogue SKUs. Replace or expand
// them with product names and photos when the separate image files arrive.
export const offerings: Offering[] = [
  {
    id: 'festive-hampers',
    title: 'Festive hampers',
    category: 'By occasion',
    description: 'Seasonal gifting, thoughtfully put together for teams and clients.',
    note: 'Diwali · Christmas · Holi',
    artwork: 'festive',
  },
  {
    id: 'welcome-kits',
    title: 'Welcome & team kits',
    category: 'By people',
    description: 'A warm first-day welcome or a considered moment of team appreciation.',
    note: 'Onboarding · Milestones',
    artwork: 'welcome',
  },
  {
    id: 'branded-merchandise',
    title: 'Branded merchandise',
    category: 'By purpose',
    description: 'Useful everyday pieces made more memorable with your brand.',
    note: 'Events · Promotions',
    artwork: 'branded',
  },
  {
    id: 'client-gifting',
    title: 'Client appreciation',
    category: 'By people',
    description: 'Personal gestures that help strengthen the relationships behind your work.',
    note: 'Thank you · Partnerships',
    artwork: 'client',
  },
];
