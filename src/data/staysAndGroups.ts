import type { PlaceholderTone } from './activities';

export interface StayOption {
  id: string;
  bookingValue: string;
  title: string;
  description: string;
  checkInOut: string;
  prices: { label: string; amount: number }[];
  soloPrice?: number;
  photoLabel: string;
  photoDetail: string;
  tone: PlaceholderTone;
}

export interface ItineraryDay {
  day: string;
  title: string;
  schedule: { time?: string; activity: string }[];
}

export interface GroupTour {
  id: string;
  bookingValue: string;
  code: string;
  title: string;
  duration: string;
  priceNote: string;
  days: { day: string; summary: string }[];
  photoLabel: string;
  photoDetail: string;
  tone: PlaceholderTone;
}

export const CAMPING_GLAMPING_OPTIONS: StayOption[] = [
  {
    id: 'stay-camping',
    bookingValue: 'stay-camping',
    title: 'Camping',
    description: 'Sleep close to the Kiulu River on our seven-acre grounds with night security for campers.',
    checkInOut: 'Check-in 2:00 PM · Check-out 12:00 PM',
    prices: [
      { label: 'Adult', amount: 50 },
      { label: 'Solo guest', amount: 100 },
    ],
    soloPrice: 100,
    photoLabel: 'Riverside Camping Photo',
    photoDetail: 'Replace with real Riverbug tent camping photo beside the Kiulu River',
    tone: 'forest',
  },
  {
    id: 'stay-glamping-breakfast',
    bookingValue: 'stay-glamping-breakfast',
    title: 'Glamping with Breakfast',
    description: 'Comfortable riverside glamping stay with breakfast included for a relaxed morning in Kiulu.',
    checkInOut: 'Check-in 2:00 PM · Check-out 12:00 PM',
    prices: [
      { label: 'Adult', amount: 155 },
      { label: 'Child', amount: 135 },
      { label: 'Solo guest', amount: 250 },
    ],
    soloPrice: 250,
    photoLabel: 'Glamping with Breakfast Photo',
    photoDetail: 'Replace with real Riverbug glamping tent interior and exterior photo',
    tone: 'cream',
  },
  {
    id: 'stay-glamping-full-board',
    bookingValue: 'stay-glamping-full-board',
    title: 'Glamping Full Board',
    description: 'Glamping stay including breakfast, lunch and dinner at Traverse Adventure Centre.',
    checkInOut: 'Check-in 2:00 PM · Check-out 12:00 PM',
    prices: [
      { label: 'Adult', amount: 195 },
      { label: 'Child', amount: 175 },
    ],
    photoLabel: 'Glamping Full Board Photo',
    photoDetail: 'Replace with real Riverbug glamping & dining hall photo',
    tone: 'sunset',
  },
  {
    id: 'stay-campsite-only',
    bookingValue: 'stay-campsite-only',
    title: 'Campsite Only',
    description: 'Riverside campsite ground access for guests bringing their own camping setup.',
    checkInOut: 'Check-in 2:00 PM · Check-out 12:00 PM',
    prices: [{ label: 'Per person', amount: 35 }],
    photoLabel: 'Campsite Grounds Photo',
    photoDetail: 'Replace with real photo of the open camping grounds at Traverse Adventure Centre',
    tone: 'river',
  },
];

export const TRADITIONAL_GAMES_HIGHLIGHTS = [
  {
    name: 'Merampanau',
    description: 'Bamboo walking',
  },
  {
    name: 'Melastik',
    description: 'Slingshot',
  },
  {
    name: 'Boling Kelapa',
    description: 'Coconut bowling',
  },
  {
    name: 'Menangkus',
    description: 'Traditional fishing simulation',
  },
] as const;

export const TEAM_BUILDING_3D2N: ItineraryDay[] = [
  {
    day: 'Day 1',
    title: 'River arrival, rafting & Sabahan games',
    schedule: [
      { time: '8:30 AM', activity: 'Arrive at Traverse Adventure Centre' },
      { time: '9:00 AM', activity: 'Safety briefing' },
      { time: '9:30 AM', activity: 'Rafting' },
      { time: '11:30 AM', activity: 'Raft race' },
      { time: '1:00 PM', activity: 'Lunch and check-in' },
      {
        time: '2:30 PM',
        activity:
          'Traditional Sabahan games: Merampanau (bamboo walking), Melastik (slingshot), Boling Kelapa (coconut bowling), Menangkus (traditional fishing simulation)',
      },
      { time: '5:00 PM', activity: 'Free time' },
      { time: '7:00 PM', activity: 'Dinner' },
      { time: '8:30 PM', activity: 'Optional campfire or sharing, arranged by the group' },
      { time: '10:30 PM', activity: 'Lights out' },
    ],
  },
  {
    day: 'Day 2',
    title: 'Heights challenge & BBQ evening',
    schedule: [
      { time: '7:30 AM', activity: 'Breakfast' },
      { time: '9:00 AM', activity: 'Zipline plus wall climbing, abseiling or high ropes' },
      { time: '11:00 AM', activity: 'One extra activity (to be confirmed)' },
      { time: '12:30 PM', activity: 'Lunch' },
      { time: '2:30 PM', activity: 'Optional volleyball' },
      { time: '5:00 PM', activity: 'Free time' },
      { time: '7:00 PM', activity: 'BBQ dinner' },
      { time: '8:30 PM', activity: 'Optional talent night or reflection' },
      { time: '10:30 PM', activity: 'Rest' },
    ],
  },
  {
    day: 'Day 3',
    title: 'River leisure & farewell',
    schedule: [
      { time: '7:30 AM', activity: 'Breakfast' },
      { time: '8:30 AM', activity: 'River leisure and photos' },
      { time: '10:30 AM', activity: 'Pack up' },
      { time: '11:00 AM', activity: 'Check-out' },
    ],
  },
];

export const GROUP_TOURS: GroupTour[] = [
  {
    id: 'tour-5d4n',
    bookingValue: 'multi-5d4n-river-to-island',
    code: 'A',
    title: 'River to Island Escape',
    duration: '5D4N',
    priceNote: 'Price on enquiry · For schools and companies',
    days: [
      { day: 'Day 1', summary: 'Kiulu village and camping' },
      { day: 'Day 2', summary: 'Rafting, activities, camping' },
      { day: 'Day 3', summary: 'Island team bonding overnight at Mari Mari Dive & Lodge' },
      { day: 'Day 4', summary: 'Mari Mari Race, overnight in Kota Kinabalu' },
      { day: 'Day 5', summary: 'Souvenir shopping and departure' },
    ],
    photoLabel: '5D4N River to Island Escape Photo',
    photoDetail: 'Replace with real photo of Kiulu camping and Mari Mari Dive & Lodge',
    tone: 'river',
  },
  {
    id: 'tour-6d5n',
    bookingValue: 'multi-6d5n-highlands-to-island',
    code: 'B',
    title: 'Highlands to Island Adventure',
    duration: '6D5N',
    priceNote: 'Price on enquiry · For schools and companies',
    days: [
      { day: 'Day 1', summary: 'Kinabalu Park and Kundasang, overnight' },
      { day: 'Day 2', summary: 'Farm visit, archery, games, riverside camping' },
      { day: 'Day 3', summary: 'Rafting, then Mari Mari Dive & Lodge for sea kayaking and island stay' },
      { day: 'Day 4', summary: 'Seawalking, snorkelling, jungle trek' },
      { day: 'Day 5', summary: 'Mari Mari Race, native attire photos, city sunset, overnight' },
      { day: 'Day 6', summary: 'Free day and airport transfer' },
    ],
    photoLabel: '6D5N Highlands to Island Adventure Photo',
    photoDetail: 'Replace with real photo spanning Kinabalu Park, Kiulu and island stay',
    tone: 'forest',
  },
];
