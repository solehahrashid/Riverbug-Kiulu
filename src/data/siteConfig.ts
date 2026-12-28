export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: 'Riverbug Kiulu',
  tagline: 'Traverse Adventure Centre, Kiulu, Sabah',
  whatsappPlaceholderNumber: '60120000000',
  whatsappPlaceholderDisplay: '+60 12-000 0000 (placeholder)',
  whatsappNote:
    'Placeholder WhatsApp number — replace before launch in src/data/siteConfig.ts.',
  centreName: 'Traverse Adventure Centre',
  villageArea: 'Kampung Rangalau Lama, Kiulu, Sabah, Malaysia',
  propertySize: 'Seven-acre riverside centre',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'Camping', href: '#camping' },
  { label: 'Team Building', href: '#team-building' },
  { label: 'Courses', href: '#courses' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Safety', href: '#safety' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Plan Your Visit', href: '#plan-your-visit' },
];

export const HERO_CONTENT = {
  title: 'Find Your Adventure in Kiulu',
  subtitle: 'Ride the river. Discover village life. Stay close to nature.',
  text: 'A splash of adventure or a peaceful riverside escape, what will your Kiulu story be? Beside the Kiulu River among the Dusun villages of Kampung Rangalau Lama, our seven-acre Traverse Adventure Centre is your gateway to Riverbug Kiulu.',
  photoLabel: 'Kiulu River & Traverse Adventure Centre',
  photoDetail: 'Replace with wide hero photo of Riverbug Kiulu rafters on the Kiulu River beside the rainforest hills',
  photoRatio: '16:9 wide',
  buttons: {
    primary: { label: 'Explore Activities', href: '#experiences' },
    secondary: { label: 'Discover Camping', href: '#camping' },
    tertiary: { label: 'Plan Your Visit', href: '#plan-your-visit' },
  },
} as const;

export const SAFETY_CONTENT = {
  heading: 'Our home river. Your adventure. Nearly 30 years of experience.',
  body: 'A homegrown team of local guides who know the river, villages and changing water conditions. Safety briefing before entering the river.',
  highlights: [
    {
      title: 'Local Kiulu river guides',
      description:
        'English-speaking homegrown guides familiar with the Kiulu River, surrounding Dusun villages and changing water conditions.',
    },
    {
      title: 'Safety briefing first',
      description:
        'Every rafting trip begins with a safety briefing before guests enter the river.',
    },
    {
      title: 'Approved equipment',
      description:
        'Rafting equipment approved by the American Coast Guard is provided for all rafting sessions.',
    },
    {
      title: 'Water-level start points',
      description:
        'Rafting start points adjust between Riverbug Camp (low water) and Pukak, Tamparuli (high water).',
    },
  ],
  photoLabel: 'Safety Briefing & Local Guides',
  photoDetail: 'Replace with real Riverbug photo of local guides conducting a pre-rafting safety briefing with helmets and life jackets',
} as const;

export const GALLERY_CONTENT = {
  heading: 'Real experiences. Shared adventures. Memories from Kiulu.',
  subtext:
    'Photo slots below are reserved for real Riverbug Kiulu guest photography featuring families, beginners, village life and riverside gatherings.',
  notice: 'No stock photos, AI images, fake reviews or invented ratings are displayed here.',
  placeholders: [
    {
      id: 'gallery-families',
      label: 'Families on Grade 1-2 Rapids',
      note: 'Real Riverbug photo: smiling family paddling together on gentle Kiulu rapids',
      aspect: 'wide' as const,
      tone: 'river' as const,
    },
    {
      id: 'gallery-beginners',
      label: 'First-Time Rafters & Guides',
      note: 'Real Riverbug photo: beginners celebrating after finishing their first rafting trip',
      aspect: 'standard' as const,
      tone: 'forest' as const,
    },
    {
      id: 'gallery-village',
      label: 'Dusun Village & Farm Moments',
      note: 'Real Riverbug photo: guests exploring Kampung Rangalau Lama surroundings',
      aspect: 'standard' as const,
      tone: 'cream' as const,
    },
    {
      id: 'gallery-games',
      label: 'Traditional Sabahan Games',
      note: 'Real Riverbug photo: Merampanau bamboo walking, Boling Kelapa or group laughter',
      aspect: 'standard' as const,
      tone: 'sunset' as const,
    },
    {
      id: 'gallery-camp',
      label: 'Evening Riverside Camp',
      note: 'Real Riverbug photo: campers gathered near the Kiulu River at Traverse Adventure Centre',
      aspect: 'wide' as const,
      tone: 'forest' as const,
    },
    {
      id: 'gallery-kids',
      label: 'Kids & Non-Rafters Riverside',
      note: 'Real Riverbug photo: younger guests enjoying tubing, kayaking or picnic areas',
      aspect: 'standard' as const,
      tone: 'river' as const,
    },
  ],
} as const;
