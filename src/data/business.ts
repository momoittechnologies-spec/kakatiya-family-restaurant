/**
 * Central business configuration, culinary pillars, FAQs, and attribution
 * for Kakatiya Family Restaurant, Kadapa.
 */

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface WhatsAppIntentPreset {
  id: string;
  label: string;
  message: string;
}

export interface CulinaryPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BusinessConfig {
  name: string;
  teluguName: string;
  shortName: string;
  locality: string;
  city: string;
  state: string;
  prominentLocation: string;
  cuisineSummary: string;
  phoneDisplay: string;
  phoneHref: string;
  links: {
    swiggy: string;
    instagram: string;
    googleListing: string;
    googleDirections: string;
  };
  address: {
    listedForOwnerReview: string;
    confirmedVisitorAddress: string;
    nearestLandmark: string;
  };
  hours: {
    dineIn: string;
    weeklyHoliday: string;
  };
  whatsapp: {
    enabled: boolean;
    numberDigits: string;
    prefilledMessage: string;
    presets: WhatsAppIntentPreset[];
  };
  heroPhoto: {
    isIllustrative: boolean;
    caption: string;
    alt: string;
  };
  entrancePhoto: {
    src: string;
    alt: string;
    caption: string;
  } | null;
  gallery: GalleryItem[];
  poweredBy: {
    label: string;
    name: string;
    url: string;
  };
  analytics: {
    gaMeasurementId: string;
  };
}

export const BUSINESS: BusinessConfig = {
  name: 'Kakatiya Family Restaurant',
  teluguName: 'కాకతీయ ఫ్యామిలీ రెస్టారెంట్',
  shortName: 'Kakatiya',
  locality: 'New Bus Stand area',
  city: 'Kadapa',
  state: 'Andhra Pradesh',
  prominentLocation: 'New Bus Stand area, Kadapa',
  cuisineSummary:
    'Hyderabadi and Arabian chicken mandi alongside fiery Andhra chicken roasts, chicken starters, and evening bajji.',
  phoneDisplay: '+91 95505 22214',
  phoneHref: 'tel:+919550522214',
  links: {
    swiggy:
      'https://www.swiggy.com/city/kadapa/kakatiya-family-restaurant-new-busstand-rest1395011',
    instagram: 'https://www.instagram.com/kakatiya_restaurant/',
    googleListing: 'https://share.google/sXCXcRIrXK1PyGD1F',
    googleDirections: '',
  },
  address: {
    listedForOwnerReview:
      '3/337-1-2, Nayak Sab Street, Opp. Andhra Spice, Kadapa, Andhra Pradesh 516001',
    confirmedVisitorAddress:
      '3/337-1-2, Nayak Sab Street, Opp. Andhra Spice, Kadapa, Andhra Pradesh 516001',
    nearestLandmark: 'Opp. Andhra Spice, Nayak Sab Street',
  },
  hours: {
    dineIn: '',
    weeklyHoliday: '',
  },
  whatsapp: {
    enabled: true,
    numberDigits: '919550522214',
    prefilledMessage:
      "Hi Kakatiya Family Restaurant, I'd like to enquire about today's menu.",
    presets: [
      {
        id: 'menu',
        label: "Today's Menu & Prices",
        message:
          "Hi Kakatiya Family Restaurant, I'd like to know today's available menu items and prices.",
      },
      {
        id: 'seating',
        label: 'Family Seating Enquiry',
        message:
          'Hi Kakatiya Family Restaurant, we are planning a family meal near New Bus Stand, Kadapa. Could you share seating availability?',
      },
      {
        id: 'mandi',
        label: 'Chicken Mandi Portions',
        message:
          'Hi Kakatiya Family Restaurant, could you share portion sizes and availability for Chicken Mandi today?',
      },
      {
        id: 'group',
        label: 'Group / Family Bulk Order',
        message:
          "Hi Kakatiya Family Restaurant, I'd like to enquire about a group or family bulk meal order.",
      },
    ],
  },
  heroPhoto: {
    isIllustrative: true,
    caption: 'Illustrative dish photography',
    alt: 'Chicken mandi platter with saffron basmati rice, charred spiced chicken, caramelized onions, cashews, and chutneys on a hammered brass plate',
  },
  entrancePhoto: null,
  gallery: [],
  poweredBy: {
    label: 'Powered by',
    name: 'MOMO IT TECHNOLOGIES',
    url: 'https://www.momoittechnologies.com',
  },
  analytics: {
    gaMeasurementId: import.meta.env.PUBLIC_GA_ID || '',
  },
};

export const CULINARY_PILLARS: CulinaryPillar[] = [
  {
    number: '01',
    title: 'Hyderabadi & Arabian Mandi',
    subtitle: 'Tandoori, Grill & Broasted Chicken Mandi',
    description:
      'Long-grain fragrant basmati rice layered with spiced, roasted, or broasted chicken and accompaniments—crafted for unhurried family sharing around a single platter.',
    href: '/menu/#mandi',
  },
  {
    number: '02',
    title: 'Fiery Andhra Chicken Kitchen',
    subtitle: 'Guntur Chicken, Natukodi Roast & Starters',
    description:
      'Bold regional Andhra flavours—from red-chilli Guntur Chicken and Andhra Chilli Chicken to pepper-crusted Natukodi Roast, Chicken 65, Royal Chicken, and Chicken Dilruba.',
    href: '/menu/#andhra-chicken',
  },
  {
    number: '03',
    title: 'Evening Bites & Comfort Rice',
    subtitle: 'Aratikaya Bajji, Mirpakaya Bajji & Tomato Rice',
    description:
      'Crisp, hot plantain and chilli bajji paired with comforting Tomato Rice—giving families and evening visitors near New Bus Stand, Kadapa plenty of choice across appetites.',
    href: '/menu/#evening-bites',
  },
];

export const RESTAURANT_FAQS: FaqItem[] = [
  {
    question: 'What food does Kakatiya Family Restaurant serve in Kadapa?',
    answer:
      'Kakatiya Family Restaurant serves Hyderabadi and Arabian chicken mandi (Grill, Tandoori, and Broasted Chicken Mandi), Andhra chicken dishes (Guntur Chicken, Andhra Chilli Chicken, Natukodi Roast), chicken starters (Chicken 65, Royal Chicken, Chicken Dilruba), evening bites (Aratikaya Bajji, Mirpakaya Bajji), and Tomato Rice.',
  },
  {
    question: 'Where is Kakatiya Family Restaurant located?',
    answer:
      'Kakatiya Family Restaurant is located at 3/337-1-2, Nayak Sab Street, Opp. Andhra Spice, in the New Bus Stand area, Kadapa, Andhra Pradesh 516001. Visitors can open the Google listing directly from the Home or Visit Us page or call +91 95505 22214.',
  },
  {
    question: 'How can families check today’s menu, seating, or mandi portions?',
    answer:
      'You can call +91 95505 22214 in one tap or message Kakatiya Family Restaurant directly on WhatsApp using our pre-filled Menu, Family Seating, or Chicken Mandi enquiry buttons.',
  },
  {
    question: 'Can we order Kakatiya Family Restaurant food online in Kadapa?',
    answer:
      'Yes. Delivery is available through the official Kakatiya Family Restaurant outlet on Swiggy for New Bus Stand area, Kadapa, where live delivery menu items and prices are listed.',
  },
];

export function getMapAction(business: BusinessConfig = BUSINESS) {
  const hasVerifiedDirections = Boolean(business.links.googleDirections.trim());
  return {
    href: hasVerifiedDirections
      ? business.links.googleDirections.trim()
      : business.links.googleListing,
    label: hasVerifiedDirections ? 'Get directions' : 'View Google listing',
    mobileLabel: hasVerifiedDirections ? 'Directions' : 'Map',
    isDirectionsVerified: hasVerifiedDirections,
  };
}

export function getWhatsAppHref(
  customMessage?: string,
  business: BusinessConfig = BUSINESS
): string | null {
  if (!business.whatsapp.enabled || !business.whatsapp.numberDigits.trim()) {
    return null;
  }
  const msg = customMessage?.trim() || business.whatsapp.prefilledMessage;
  return `https://wa.me/${business.whatsapp.numberDigits.trim()}?text=${encodeURIComponent(msg)}`;
}
