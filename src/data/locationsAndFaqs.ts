export interface MapLocation {
  id: string;
  name: string;
  role: string;
  note?: string;
  mapUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TRAVERSE_CENTRE_LOCATION: MapLocation = {
  id: 'traverse-centre',
  name: 'Traverse Adventure Centre',
  role: 'Main gateway · Kampung Rangalau Lama, Kiulu',
  note: 'Seven-acre riverside centre for village activities, camping, dining and facilities.',
  mapUrl: 'https://maps.app.goo.gl/Qw1k5rYF11iuYcuK6',
};

export const RAFTING_START_POINTS: MapLocation[] = [
  {
    id: 'low-water',
    name: 'Riverbug Camp',
    role: 'Low water rafting start point',
    note: 'Separate from Traverse Adventure Centre. Confirm your meeting point before travelling.',
    mapUrl: 'https://maps.app.goo.gl/MPk6QD1E55Wit5mJ6',
  },
  {
    id: 'high-water',
    name: 'Pukak, Tamparuli',
    role: 'High water rafting start point',
    note: 'Separate from Traverse Adventure Centre. Confirm your meeting point before travelling.',
    mapUrl: 'https://www.google.com/maps?q=6.028411,116.32037',
  },
];

export const KK_PICKUP_POINTS: MapLocation[] = [
  {
    id: 'pickup-api-api',
    name: "McDonald's Api-Api entrance",
    role: 'Kota Kinabalu city pickup point',
    mapUrl: 'https://maps.app.goo.gl/6HboBKkVT7Tdq2pb9',
  },
  {
    id: 'pickup-centre-point',
    name: 'Centre Point Mall, Jollibee entrance',
    role: 'Kota Kinabalu city pickup point',
    mapUrl: 'https://maps.app.goo.gl/iHr5DTaEsRvnzAq58',
  },
  {
    id: 'pickup-suria-sabah',
    name: 'Suria Sabah main entrance',
    role: 'Kota Kinabalu city pickup point',
    mapUrl: 'https://maps.app.goo.gl/eks4pMD6reQx8WLY7',
  },
  {
    id: 'pickup-imago',
    name: 'Imago main entrance, orange convenience store side',
    role: 'Kota Kinabalu city pickup point',
    mapUrl: 'https://maps.app.goo.gl/doM74ywiWyY8KGZL7',
  },
];

export const OUTSIDE_CITY_PICKUP_NOTE =
  'Hotels outside the city centre: hotel pickup, to be confirmed by the team.';

export const RAFTING_FAQS: FaqItem[] = [
  {
    id: 'faq-experience',
    question: 'Experience needed?',
    answer: 'No, beginners are welcome.',
  },
  {
    id: 'faq-swim',
    question: "Can't swim?",
    answer:
      "Swimming is recommended but not compulsory. Tell the team if you can't swim or feel nervous.",
  },
  {
    id: 'faq-age',
    question: 'Minimum age?',
    answer: "5. Give children's ages when booking.",
  },
  {
    id: 'faq-health',
    question: 'Health and weight?',
    answer:
      'Good health required. Not suitable for pregnant guests or serious medical conditions. Maximum about 120kg, subject to assessment.',
  },
  {
    id: 'faq-bring',
    question: 'What to wear and bring?',
    answer:
      'Clothes that can get wet, strapped sandals or secure shoes, change of clothes, towel, sunscreen, insect repellent. Leave valuables behind.',
  },
  {
    id: 'faq-meals',
    question: 'Special meals?',
    answer: 'Tell us before your visit.',
  },
  {
    id: 'faq-waiver',
    question: 'Waiver?',
    answer: 'All participants must sign a liability waiver.',
  },
  {
    id: 'faq-next-day',
    question: 'Next-day hotel pickup?',
    answer: 'Book before 8 PM. Later, call the hotline, subject to availability.',
  },
  {
    id: 'faq-flight',
    question: 'Flight the same day?',
    answer: 'Not advised if it departs between 2 PM and 9 PM.',
  },
];
