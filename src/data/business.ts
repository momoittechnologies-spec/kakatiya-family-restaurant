/**
 * Central business configuration for Kakatiya Family Restaurant.
 *
 * Edit this file to publish confirmed dine-in hours, full visitor address,
 * nearest landmark, direct Google Maps directions URL, WhatsApp presets,
 * or verified entrance & gallery photographs.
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

export interface BusinessConfig {
  name: string;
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
    /** Supplied Google Business / Search listing link */
    googleListing: string;
    /**
     * Direct Google Maps directions URL.
     * Leave empty until verified to open directions to the exact Kadapa outlet.
     */
    googleDirections: string;
  };
  address: {
    /** Publicly listed address kept here for owner review before publishing on-site. */
    listedForOwnerReview: string;
    /** Confirmed visitor address string once verified by the owner. */
    confirmedVisitorAddress: string;
    /** Short arrival landmark for visitors arriving by bike, auto, or car. */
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
  /**
   * Hero dish photograph metadata.
   * Update `isIllustrative` and `caption` once an owner-supplied photo is placed.
   */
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
  analytics: {
    gaMeasurementId: string;
  };
}

export const BUSINESS: BusinessConfig = {
  name: 'Kakatiya Family Restaurant',
  shortName: 'Kakatiya',
  locality: 'New Bus Stand area',
  city: 'Kadapa',
  state: 'Andhra Pradesh',
  prominentLocation: 'New Bus Stand area, Kadapa',
  cuisineSummary:
    'Hyderabadi and Arabian chicken mandi alongside fiery Andhra chicken roasts and evening bajji.',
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
      '3/337-1-2, Nayak Sab Street, Revenue Ward No. 3, Kadapa, Andhra Pradesh 516001',
    confirmedVisitorAddress: '',
    nearestLandmark: '',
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
  analytics: {
    gaMeasurementId: import.meta.env.PUBLIC_GA_ID || '',
  },
};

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
