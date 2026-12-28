export interface BookingPackageOption {
  value: string;
  label: string;
  group: 'Rafting' | 'Single Activities' | 'Half-Day Combos' | 'Full-Day Combos' | 'Camping & Glamping' | 'Multi-Day & Groups';
  minGuests: number;
  allowsSolo?: boolean;
  soloRate?: number;
  adultRate?: number | null;
  childRate?: number | null;
  nonRafterRate?: number | null;
  groupTwoRate?: number;
  groupThreePlusRate?: number;
  supportsNonRafters?: boolean;
  supportsChildren?: boolean;
  includesTransfer?: boolean;
  pricingType: 'tiered' | 'group-tier' | 'per-person' | 'enquiry';
  sessionNote?: string;
}

export const BOOKING_PACKAGES: BookingPackageOption[] = [
  {
    value: 'rafting-no-transfer',
    label: 'Rafting — Own Transport (Grade 1-2)',
    group: 'Rafting',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 240,
    adultRate: 155,
    childRate: 145,
    nonRafterRate: 50,
    supportsNonRafters: true,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: '10:00 AM or 2:00 PM · Min 2 (solo RM 240)',
  },
  {
    value: 'rafting-with-transfer',
    label: 'Rafting — With Return KK Transfer (Grade 1-2)',
    group: 'Rafting',
    minGuests: 5,
    allowsSolo: false,
    adultRate: 205,
    childRate: 190,
    nonRafterRate: 90,
    supportsNonRafters: true,
    supportsChildren: true,
    includesTransfer: true,
    pricingType: 'tiered',
    sessionNote: '10:00 AM or 2:00 PM · Min 5 guests',
  },
  {
    value: 'single-farm-visit',
    label: 'Farm Visit (30 min)',
    group: 'Single Activities',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 90,
    adultRate: 70,
    childRate: 70,
    supportsChildren: true,
    pricingType: 'per-person',
    sessionNote: '12:00 PM or 3:00 PM · Min 2 (solo RM 90)',
  },
  {
    value: 'single-archery',
    label: 'Archery (30 min)',
    group: 'Single Activities',
    minGuests: 1,
    allowsSolo: true,
    soloRate: 60,
    adultRate: 60,
    childRate: 60,
    supportsChildren: true,
    pricingType: 'per-person',
    sessionNote: '10 AM, 11 AM, 2 PM or 3 PM · Min 1',
  },
  {
    value: 'single-traditional-games',
    label: 'Traditional Games (45 min)',
    group: 'Single Activities',
    minGuests: 1,
    allowsSolo: true,
    soloRate: 60,
    adultRate: 60,
    childRate: 60,
    supportsChildren: true,
    pricingType: 'per-person',
    sessionNote: '10 AM, 11 AM, 2 PM or 3 PM · Min 1',
  },
  {
    value: 'single-tubing',
    label: 'Try Tubing (45 min)',
    group: 'Single Activities',
    minGuests: 1,
    allowsSolo: true,
    soloRate: 60,
    adultRate: 60,
    childRate: 60,
    supportsChildren: true,
    pricingType: 'per-person',
    sessionNote: '10 AM, 11 AM, 2 PM or 3 PM · Min 1',
  },
  {
    value: 'single-kayaking',
    label: 'Try Kayaking (45 min)',
    group: 'Single Activities',
    minGuests: 1,
    allowsSolo: true,
    soloRate: 60,
    adultRate: 60,
    childRate: 60,
    supportsChildren: true,
    pricingType: 'per-person',
    sessionNote: '10 AM, 11 AM, 2 PM or 3 PM · Min 1',
  },
  {
    value: 'single-picnic',
    label: 'Picnic (8 AM – 4 PM)',
    group: 'Single Activities',
    minGuests: 1,
    allowsSolo: true,
    soloRate: 10,
    adultRate: 10,
    childRate: 10,
    supportsChildren: true,
    pricingType: 'per-person',
    sessionNote: 'Between 8 AM and 4 PM · Tea break not included',
  },
  {
    value: 'single-kampung-walk',
    label: 'Kampung Walk (1 hour)',
    group: 'Single Activities',
    minGuests: 1,
    supportsChildren: true,
    pricingType: 'enquiry',
    sessionNote: '10 AM, 11 AM, 2 PM or 3 PM · Price on enquiry',
  },
  {
    value: 'combo-half-farm',
    label: 'Half-Day: Rafting + Farm Visit',
    group: 'Half-Day Combos',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 300,
    adultRate: 215,
    childRate: 205,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: '10 AM or 2 PM · Under 4 hrs · Min 2 (solo RM 300)',
  },
  {
    value: 'combo-half-archery',
    label: 'Half-Day: Rafting + Archery',
    group: 'Half-Day Combos',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 290,
    adultRate: 205,
    childRate: 195,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: '10 AM or 2 PM · Under 4 hrs · Min 2 (solo RM 290)',
  },
  {
    value: 'combo-half-kampung',
    label: 'Half-Day: Rafting + Kampung Walk',
    group: 'Half-Day Combos',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 290,
    adultRate: 205,
    childRate: 195,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: '10 AM or 2 PM · Under 4 hrs · Min 2 (solo RM 290)',
  },
  {
    value: 'combo-half-games',
    label: 'Half-Day: Rafting + Traditional Games',
    group: 'Half-Day Combos',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 290,
    adultRate: 205,
    childRate: 195,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: '10 AM or 2 PM · Under 4 hrs · Min 2 (solo RM 290)',
  },
  {
    value: 'combo-half-tubing',
    label: 'Half-Day: Rafting + Try Tubing',
    group: 'Half-Day Combos',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 290,
    adultRate: 205,
    childRate: 195,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: '10 AM or 2 PM · Under 4 hrs · Min 2 (solo RM 290)',
  },
  {
    value: 'combo-half-kayaking',
    label: 'Half-Day: Rafting + Try Kayaking',
    group: 'Half-Day Combos',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 290,
    adultRate: 205,
    childRate: 195,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: '10 AM or 2 PM · Under 4 hrs · Min 2 (solo RM 290)',
  },
  {
    value: 'combo-half-zipline',
    label: 'Half-Day: Rafting + Zipline',
    group: 'Half-Day Combos',
    minGuests: 2,
    allowsSolo: true,
    soloRate: 310,
    adultRate: 225,
    childRate: 215,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: '10 AM or 2 PM · Under 4 hrs · Min 2 (solo RM 310)',
  },
  {
    value: 'combo-full-mari-mari',
    label: 'Full-Day: Rafting + Mari Mari Cultural Village',
    group: 'Full-Day Combos',
    minGuests: 2,
    groupTwoRate: 465,
    groupThreePlusRate: 395,
    includesTransfer: true,
    supportsChildren: true,
    pricingType: 'group-tier',
    sessionNote: '9:00 AM · Under 8 hrs · Hotel transfer included · Min 2',
  },
  {
    value: 'combo-full-high-ropes',
    label: 'Full-Day: Rafting + High Ropes Course',
    group: 'Full-Day Combos',
    minGuests: 2,
    groupTwoRate: 520,
    groupThreePlusRate: 450,
    includesTransfer: true,
    supportsChildren: true,
    pricingType: 'group-tier',
    sessionNote: '9:00 AM · Under 8 hrs · Hotel transfer included · Min 2',
  },
  {
    value: 'stay-camping',
    label: 'Camping',
    group: 'Camping & Glamping',
    minGuests: 1,
    allowsSolo: true,
    soloRate: 100,
    adultRate: 50,
    childRate: null,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: 'Check-in 2 PM · Check-out 12 PM · Solo RM 100',
  },
  {
    value: 'stay-glamping-breakfast',
    label: 'Glamping with Breakfast',
    group: 'Camping & Glamping',
    minGuests: 1,
    allowsSolo: true,
    soloRate: 250,
    adultRate: 155,
    childRate: 135,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: 'Check-in 2 PM · Check-out 12 PM · Solo RM 250',
  },
  {
    value: 'stay-glamping-full-board',
    label: 'Glamping Full Board (B/L/D)',
    group: 'Camping & Glamping',
    minGuests: 1,
    allowsSolo: false,
    adultRate: 195,
    childRate: 175,
    supportsChildren: true,
    pricingType: 'tiered',
    sessionNote: 'Check-in 2 PM · Check-out 12 PM',
  },
  {
    value: 'stay-campsite-only',
    label: 'Campsite Only',
    group: 'Camping & Glamping',
    minGuests: 1,
    allowsSolo: true,
    soloRate: 35,
    adultRate: 35,
    childRate: 35,
    supportsChildren: true,
    pricingType: 'per-person',
    sessionNote: 'Check-in 2 PM · Check-out 12 PM',
  },
  {
    value: 'multi-3d2n-team-building',
    label: '3D2N Camping & Team Building',
    group: 'Multi-Day & Groups',
    minGuests: 1,
    supportsChildren: true,
    pricingType: 'enquiry',
    sessionNote: 'Price on enquiry',
  },
  {
    value: 'multi-5d4n-river-to-island',
    label: '5D4N River to Island Escape (Schools / Companies)',
    group: 'Multi-Day & Groups',
    minGuests: 1,
    supportsChildren: true,
    pricingType: 'enquiry',
    sessionNote: 'Price on enquiry',
  },
  {
    value: 'multi-6d5n-highlands-to-island',
    label: '6D5N Highlands to Island Adventure (Schools / Companies)',
    group: 'Multi-Day & Groups',
    minGuests: 1,
    supportsChildren: true,
    pricingType: 'enquiry',
    sessionNote: 'Price on enquiry',
  },
];

export const PICKUP_SELECT_OPTIONS = [
  'Own transport to Traverse Adventure Centre / confirmed river start point',
  "McDonald's Api-Api entrance (KK city pickup)",
  'Centre Point Mall, Jollibee entrance (KK city pickup)',
  'Suria Sabah main entrance (KK city pickup)',
  'Imago main entrance, orange convenience store side (KK city pickup)',
  'Hotel outside city centre (pickup to be confirmed by team)',
];

export interface EstimateResult {
  amount: number | null;
  label: string;
  detail: string;
  isSoloApplied?: boolean;
}

export function calculateEstimate(
  pkg: BookingPackageOption,
  adults: number,
  children: number,
  nonRafters: number
): EstimateResult {
  const totalGuests = adults + children + nonRafters;

  if (pkg.pricingType === 'enquiry') {
    return {
      amount: null,
      label: 'Price on enquiry',
      detail: 'Our team will confirm pricing based on your group size and dates via WhatsApp.',
    };
  }

  if (pkg.pricingType === 'group-tier') {
    if (totalGuests < pkg.minGuests) {
      return {
        amount: null,
        label: `Minimum ${pkg.minGuests} guests required`,
        detail: 'Add at least 2 guests to view the estimated group rate.',
      };
    }
    const participantCount = adults + children;
    const rate = totalGuests === 2 ? (pkg.groupTwoRate ?? 0) : (pkg.groupThreePlusRate ?? 0);
    return {
      amount: rate * participantCount,
      label: `RM ${(rate * participantCount).toLocaleString('en-MY')}`,
      detail: `${participantCount} guest${participantCount === 1 ? '' : 's'} × RM ${rate} per person`,
    };
  }

  if (pkg.pricingType === 'per-person') {
    if (totalGuests === 1 && pkg.allowsSolo && pkg.soloRate !== undefined) {
      return {
        amount: pkg.soloRate,
        label: `RM ${pkg.soloRate.toLocaleString('en-MY')}`,
        detail: `Solo guest rate (RM ${pkg.soloRate})`,
        isSoloApplied: true,
      };
    }
    if (totalGuests < pkg.minGuests) {
      return {
        amount: null,
        label: `Minimum ${pkg.minGuests} guests required`,
        detail: 'Adjust guest count to see an estimate.',
      };
    }
    const total = (adults + children) * (pkg.adultRate ?? 0);
    return {
      amount: total,
      label: `RM ${total.toLocaleString('en-MY')}`,
      detail: `${adults + children} guest${adults + children === 1 ? '' : 's'} × RM ${pkg.adultRate}`,
    };
  }

  // tiered
  if (totalGuests === 1 && adults === 1 && children === 0 && nonRafters === 0 && pkg.allowsSolo && pkg.soloRate) {
    return {
      amount: pkg.soloRate,
      label: `RM ${pkg.soloRate.toLocaleString('en-MY')}`,
      detail: `Solo guest rate (RM ${pkg.soloRate})`,
      isSoloApplied: true,
    };
  }

  if (pkg.value === 'stay-camping' && children > 0) {
    const adultSum = adults * (pkg.adultRate ?? 0);
    return {
      amount: null,
      label: 'Child rate on enquiry',
      detail: `Adults estimate: RM ${adultSum.toLocaleString('en-MY')} (${adults} × RM ${pkg.adultRate}). Child camping rate to be confirmed by team.`,
    };
  }

  if (pkg.value === 'stay-glamping-full-board' && totalGuests === 1) {
    return {
      amount: null,
      label: 'Confirm solo availability',
      detail: 'Solo rate is not listed for Glamping Full Board; our team will confirm via WhatsApp.',
    };
  }

  if (totalGuests < pkg.minGuests) {
    return {
      amount: null,
      label: `Minimum ${pkg.minGuests} guests required`,
      detail: pkg.allowsSolo
        ? 'Select 1 adult for solo rate, or meet the minimum group size.'
        : `This package requires at least ${pkg.minGuests} guests.`,
    };
  }

  const adultTotal = adults * (pkg.adultRate ?? 0);
  const childTotal = children * (pkg.childRate ?? 0);
  const nonRafterTotal = pkg.supportsNonRafters ? nonRafters * (pkg.nonRafterRate ?? 0) : 0;
  const total = adultTotal + childTotal + nonRafterTotal;

  const parts: string[] = [];
  if (adults > 0 && pkg.adultRate) parts.push(`${adults} adult${adults > 1 ? 's' : ''} × RM ${pkg.adultRate}`);
  if (children > 0 && pkg.childRate) parts.push(`${children} child${children > 1 ? 'ren' : ''} × RM ${pkg.childRate}`);
  if (nonRafters > 0 && pkg.supportsNonRafters && pkg.nonRafterRate) {
    parts.push(`${nonRafters} non-rafter${nonRafters > 1 ? 's' : ''} × RM ${pkg.nonRafterRate}`);
  }

  return {
    amount: total,
    label: `RM ${total.toLocaleString('en-MY')}`,
    detail: parts.join(' + '),
  };
}
