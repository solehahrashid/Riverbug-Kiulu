import type { PlaceholderTone } from './activities';

export interface FacilityItem {
  id: string;
  name: string;
  detail: string;
  photoLabel: string;
  tone: PlaceholderTone;
}

export const FACILITIES_INTRO = {
  heading: 'Traverse Adventure Centre',
  subtitle: 'Come for the adventure. Stay for the comfort, convenience and time together.',
} as const;

export const FACILITIES_LIST: FacilityItem[] = [
  {
    id: 'toilets',
    name: 'Toilets',
    detail: 'On-site restroom facilities for day guests and campers.',
    photoLabel: 'Toilets Photo Placeholder',
    tone: 'cream',
  },
  {
    id: 'showers',
    name: 'Showers',
    detail: 'Rinse off after rafting, tubing or kayaking.',
    photoLabel: 'Showers Photo Placeholder',
    tone: 'river',
  },
  {
    id: 'changing-rooms',
    name: 'Changing Rooms',
    detail: 'Dedicated spaces to change into dry clothes before heading home.',
    photoLabel: 'Changing Rooms Photo Placeholder',
    tone: 'cream',
  },
  {
    id: 'dining-halls',
    name: 'Dining Halls',
    detail: 'Spacious riverside halls for lunches, tea breaks and group meals.',
    photoLabel: 'Dining Halls Photo Placeholder',
    tone: 'forest',
  },
  {
    id: 'multi-purpose-hall',
    name: 'Multi-Purpose Hall',
    detail: 'Covered space for briefings, group sessions and team gatherings.',
    photoLabel: 'Multi-Purpose Hall Photo Placeholder',
    tone: 'forest',
  },
  {
    id: 'gazebos',
    name: 'Gazebos',
    detail: 'Equipped with cooking, pantry, cold storage, fans, lights, sockets and seating.',
    photoLabel: 'Gazebos Photo Placeholder',
    tone: 'sunset',
  },
  {
    id: 'campfire-grounds',
    name: 'Campfire and Camping Grounds',
    detail: 'Open riverside areas for tents, glamping and group evenings.',
    photoLabel: 'Campfire & Camping Grounds Photo Placeholder',
    tone: 'forest',
  },
  {
    id: 'aed',
    name: 'AED',
    detail: 'Automated external defibrillator stationed on site.',
    photoLabel: 'AED Station Photo Placeholder',
    tone: 'sunset',
  },
  {
    id: 'cafe',
    name: 'Cafe',
    detail: 'Refreshments and drinks on site at the Centre.',
    photoLabel: 'Cafe Photo Placeholder',
    tone: 'cream',
  },
  {
    id: 'souvenir-shop',
    name: 'Souvenir Shop',
    detail: 'Pick up keepsakes from your Kiulu river visit.',
    photoLabel: 'Souvenir Shop Photo Placeholder',
    tone: 'sunset',
  },
  {
    id: 'equipment-rental',
    name: 'Equipment and Towel Rental',
    detail: 'Convenient on-site rental for gear and towels.',
    photoLabel: 'Equipment & Towel Rental Photo Placeholder',
    tone: 'river',
  },
  {
    id: 'parking',
    name: 'Parking',
    detail: 'On-site parking for guests arriving by own transport.',
    photoLabel: 'Parking Area Photo Placeholder',
    tone: 'cream',
  },
  {
    id: 'night-security',
    name: 'Night Security for Campers',
    detail: 'Overnight security presence for campers staying at the Centre.',
    photoLabel: 'Night Security Photo Placeholder',
    tone: 'forest',
  },
];
