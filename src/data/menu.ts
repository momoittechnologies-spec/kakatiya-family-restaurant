import type { ImageMetadata } from 'astro';
import heroMandiDesktop from '../assets/images/hero-mandi-desktop.jpg';
import gunturChickenImg from '../assets/images/dish-guntur-chicken.jpg';
import natukodiRoastImg from '../assets/images/dish-natukodi-roast.jpg';

/**
 * Menu categories and items for Kakatiya Family Restaurant.
 *
 * Owner guide:
 * - Add a dish: append an object to `MENU_ITEMS` with a unique `id` and matching `categoryId`.
 * - Add or change a dine-in price: set `priceInr` (e.g. `priceInr: 320`). Leave undefined if unpublished.
 * - Hide an unavailable dish: set `available: false`.
 * - Swap dish photography: replace the imported image in `src/assets/images/` and set `isIllustrative: false`.
 */

export type DietaryType = 'veg' | 'non-veg';

export interface DishPhoto {
  src: ImageMetadata;
  alt: string;
  isIllustrative?: boolean;
}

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
  priceInr?: number;
  serves?: string;
  dietary?: DietaryType;
  available?: boolean;
  featuredOnHome?: boolean;
  photo?: DishPhoto;
}

export const MENU_META = {
  pageTitleHeading: 'Menu Highlights',
  searchThreshold: 20,
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'mandi',
    name: 'Mandi',
    description: 'Arabian and Hyderabadi fragrant basmati platters built for sharing.',
  },
  {
    id: 'andhra-chicken',
    name: 'Andhra Chicken Dishes',
    description: 'Fiery regional chicken roasts and dry-spiced favourites.',
  },
  {
    id: 'chicken-starters',
    name: 'Chicken Starters',
    description: 'Crisp, spiced starters suited for the table before mains.',
  },
  {
    id: 'evening-bites',
    name: 'Evening Bites',
    description: 'Hot crisp plantain and chilli bajji.',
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
    photo: {
      src: heroMandiDesktop,
      alt: 'Tandoori chicken mandi platter with saffron basmati rice, cashews, fried onions, and chutneys',
      isIllustrative: true,
    },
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
    photo: {
      src: gunturChickenImg,
      alt: 'Andhra Guntur chicken roasted in dark crimson chilli masala with curry leaves and whole red chillies',
      isIllustrative: true,
    },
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
    photo: {
      src: natukodiRoastImg,
      alt: 'Country chicken Natukodi pepper roast with caramelized shallots, crushed pepper, and curry leaves',
      isIllustrative: true,
    },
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
