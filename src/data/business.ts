/**
 * Central business configuration for Kakatiya Family Restaurant.
 *
 * Edit this file to publish confirmed dine-in hours, full visitor address,
 * nearest landmark, direct Google Maps directions URL, WhatsApp enquiry support,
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
     * While empty, the site uses googleListing with "View Google listing" / "Map".
     */
    googleDirections: string;
  };
  address: {
    /**
     * Publicly listed address kept here for owner review before publishing on-site.
     */
    listedForOwnerReview: string;
    /**
     * Set to the confirmed visitor address string once verified by the owner.
     * Leave empty to keep unpublished on customer-facing pages and JSON-LD.
     */
    confirmedVisitorAddress: string;
    /**
     * Short arrival landmark for visitors arriving by bike, auto, or car.
     * Leave empty until confirmed by the owner.
     */
    nearestLandmark: string;
  };
  hours: {
    /** Example once confirmed: "12:00 PM – 11:00 PM" */
    dineIn: string;
    /** Example once confirmed: "Open all days" or "Closed Tuesdays" */
    weeklyHoliday: string;
  };
  whatsapp: {
    /** Keep false until owner confirms this number accepts business WhatsApp messages. */
    enabled: boolean;
    /** Digits with country code, e.g. "919550522214" */
    numberDigits: string;
    prefilledMessage: string;
  };
  /**
   * Hero dish photograph metadata.
   * Set `isIllustrative: false` and update `caption` to the actual dish name
   * once an owner-approved photograph replaces hero-mandi-desktop/mobile.jpg.
   */
  heroPhoto: {
    isIllustrative: boolean;
    caption: string;
    alt: string;
  };
  /**
   * Optional entrance photograph path under /images/ once supplied by the owner.
   * Leave empty until a real photograph of the restaurant entrance is available.
   */
  entrancePhoto: {
    src: string;
    alt: string;
    caption: string;
  } | null;
  /**
   * Approved real photographs of food, dining space, and storefront.
   * When empty, the homepage gallery section stays hidden.
   */
  gallery: GalleryItem[];
  /**
   * Optional approved analytics ID (e.g. GA4 Measurement ID) from environment.
   * Click events also dispatch custom browser events safely without external scripts.
   */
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
    'Hyderabadi and Arabian food, including chicken mandi, alongside Andhra dishes and evening bites.',
  phoneDisplay: '+91 95505 22214',
  phoneHref: 'tel:+919550522214',
  links: {
    swiggy:
      'https://www.swiggy.com/city/kadapa/kakatiya-family-restaurant-new-busstand-rest1395011',
    instagram: 'https://www.instagram.com/kakatiya_restaurant/',
    // Checked during build: resolves to Google Search Knowledge Graph listing (kgmid=/g/11zzzf_n2n),
    // not a direct Google Maps turn-by-turn directions URL.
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
    enabled: false,
    numberDigits: '919550522214',
    prefilledMessage:
      "Hi Kakatiya Family Restaurant, I'd like to enquire about today's menu.",
  },
  heroPhoto: {
    isIllustrative: true,
    caption: 'Illustrative photo',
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
    label: hasVerifiedDirections ? 'Get Directions' : 'View Google listing',
    mobileLabel: hasVerifiedDirections ? 'Directions' : 'Map',
    isDirectionsVerified: hasVerifiedDirections,
  };
}

export function getWhatsAppHref(business: BusinessConfig = BUSINESS): string | null {
  if (!business.whatsapp.enabled || !business.whatsapp.numberDigits.trim()) {
    return null;
  }
  const text = encodeURIComponent(business.whatsapp.prefilledMessage);
  return `https://wa.me/${business.whatsapp.numberDigits.trim()}?text=${text}`;
}
