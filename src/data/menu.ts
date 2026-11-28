/**
 * Menu categories and items for Kakatiya Family Restaurant.
 *
 * Owner guide:
 * - Add a dish: append an object to `MENU_ITEMS` with a unique `id` and matching `categoryId`.
 * - Change or add a dine-in price: set `priceInr` (e.g. `priceInr: 320`). Omit or leave undefined if not published yet.
 * - Hide an unavailable dish: set `available: false`.
 * - Add Telugu dish name or portion info: set `teluguName` or `serves` (e.g. `serves: '2–3'`).
 */

export type DietaryType = 'veg' | 'non-veg';

export interface MenuCategory {
  id: string;
  name: string;
  teluguName?: string;
  description?: string;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  teluguName?: string;
  description?: string;
  /** Optional dine-in price in INR. Leave undefined if unconfirmed (never set 0 or copy delivery prices). */
  priceInr?: number;
  /** Optional portion note, especially helpful for mandi platters (e.g. "2–3", "Half / Full"). */
  serves?: string;
  /** Confirmed dietary classification; displays icon + explicit text label. */
  dietary?: DietaryType;
  /** Set to false to hide a temporarily unavailable item without deleting it. */
  available?: boolean;
  /** Set true to highlight on the homepage "What's on the menu" section. */
  featuredOnHome?: boolean;
}

export const MENU_META = {
  /**
   * Switch to "Menu" once the owner confirms the full dine-in menu and prices.
   */
  pageTitleHeading: 'Menu Highlights',
  /**
   * Lightweight search automatically appears once visible dishes reach this threshold.
   */
  searchThreshold: 20,
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'mandi',
    name: 'Mandi',
  },
  {
    id: 'andhra-chicken',
    name: 'Andhra Chicken Dishes',
  },
  {
    id: 'chicken-starters',
    name: 'Chicken Starters',
  },
  {
    id: 'evening-bites',
    name: 'Evening Bites',
  },
  {
    id: 'rice-dishes',
    name: 'Rice Dishes',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Mandi
  {
    id: 'grill-chicken-mandi',
    categoryId: 'mandi',
    name: 'Grill Chicken Mandi',
    dietary: 'non-veg',
    available: true,
  },
  {
    id: 'tandoori-chicken-mandi',
    categoryId: 'mandi',
    name: 'Tandoori Chicken Mandi',
    dietary: 'non-veg',
    available: true,
    featuredOnHome: true,
  },
  {
    id: 'broasted-chicken-mandi',
    categoryId: 'mandi',
    name: 'Broasted Chicken Mandi',
    dietary: 'non-veg',
    available: true,
  },

  // Andhra chicken dishes
  {
    id: 'guntur-chicken',
    categoryId: 'andhra-chicken',
    name: 'Guntur Chicken',
    dietary: 'non-veg',
    available: true,
    featuredOnHome: true,
  },
  {
    id: 'andhra-chilli-chicken',
    categoryId: 'andhra-chicken',
    name: 'Andhra Chilli Chicken',
    dietary: 'non-veg',
    available: true,
  },
  {
    id: 'natukodi-roast',
    categoryId: 'andhra-chicken',
    name: 'Natukodi Roast',
    dietary: 'non-veg',
    available: true,
    featuredOnHome: true,
  },

  // Chicken starters
  {
    id: 'chicken-65',
    categoryId: 'chicken-starters',
    name: 'Chicken 65',
    dietary: 'non-veg',
    available: true,
  },
  {
    id: 'royal-chicken',
    categoryId: 'chicken-starters',
    name: 'Royal Chicken',
    dietary: 'non-veg',
    available: true,
  },
  {
    id: 'chicken-dilruba',
    categoryId: 'chicken-starters',
    name: 'Chicken Dilruba',
    dietary: 'non-veg',
    available: true,
  },

  // Evening bites
  {
    id: 'aratikaya-bajji',
    categoryId: 'evening-bites',
    name: 'Aratikaya Bajji',
    dietary: 'veg',
    available: true,
    featuredOnHome: true,
  },
  {
    id: 'mirpakaya-bajji',
    categoryId: 'evening-bites',
    name: 'Mirpakaya Bajji',
    dietary: 'veg',
    available: true,
  },

  // Rice dishes
  {
    id: 'tomato-rice',
    categoryId: 'rice-dishes',
    name: 'Tomato Rice',
    available: true,
  },
];

export function getAvailableMenuItems(): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.available !== false);
}

export function getCategoriesWithItems() {
  const availableItems = getAvailableMenuItems();
  return MENU_CATEGORIES.map((category) => ({
    ...category,
    items: availableItems.filter((item) => item.categoryId === category.id),
  })).filter((category) => category.items.length > 0);
}

export function getFeaturedDishes() {
  const availableItems = getAvailableMenuItems();
  const categoryMap = new Map(MENU_CATEGORIES.map((c) => [c.id, c]));
  return availableItems
    .filter((item) => item.featuredOnHome)
    .map((item) => ({
      ...item,
      categoryName: categoryMap.get(item.categoryId)?.name ?? '',
    }));
}

export function formatPriceInr(priceInr?: number): string | null {
  if (typeof priceInr !== 'number' || !Number.isFinite(priceInr) || priceInr <= 0) {
    return null;
  }
  return `₹${priceInr.toLocaleString('en-IN')}`;
}
