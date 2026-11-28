import type { ImageMetadata } from 'astro';
import heroMandiDesktop from '../assets/images/hero-mandi-desktop.jpg';
import gunturChickenImg from '../assets/images/dish-guntur-chicken.jpg';
import natukodiRoastImg from '../assets/images/dish-natukodi-roast.jpg';

/**
 * Menu categories and items for Kakatiya Family Restaurant.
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
    teluguName: 'చికెన్ మండి',
    description: 'Arabian and Hyderabadi fragrant basmati platters built for family sharing.',
  },
  {
    id: 'andhra-chicken',
    name: 'Andhra Chicken Dishes',
    teluguName: 'ఆంధ్రా చికెన్ వంటకాలు',
    description: 'Fiery regional chicken roasts and dry-spiced Andhra favourites.',
  },
  {
    id: 'chicken-starters',
    name: 'Chicken Starters',
    teluguName: 'చికెన్ స్టార్టర్స్',
    description: 'Crisp, spiced starters suited for the table before main platters.',
  },
  {
    id: 'evening-bites',
    name: 'Evening Bites',
    teluguName: 'సాయంత్రం స్నాక్స్',
    description: 'Freshly fried vegetarian bajji served hot in the evening.',
  },
  {
    id: 'rice-dishes',
    name: 'Rice Dishes',
    teluguName: 'రైస్ వంటకాలు',
    description: 'Comforting rice preparation alongside curries and starters.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Mandi
  {
    id: 'grill-chicken-mandi',
    categoryId: 'mandi',
    name: 'Grill Chicken Mandi',
    teluguName: 'గ్రిల్ చికెన్ మండి',
    description: 'Char-grilled spiced chicken served over seasoned basmati mandi rice.',
    dietary: 'non-veg',
    available: true,
  },
  {
    id: 'tandoori-chicken-mandi',
    categoryId: 'mandi',
    name: 'Tandoori Chicken Mandi',
    teluguName: 'తాండూరి చికెన్ మండి',
    description:
      'Tandoori-spiced roasted chicken layered over aromatic saffron basmati mandi rice with traditional accompaniments.',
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
    teluguName: 'బ్రోస్టెడ్ చికెన్ మండి',
    description: 'Crisp golden broasted chicken paired with spiced mandi rice.',
    dietary: 'non-veg',
    available: true,
  },

  // Andhra chicken dishes
  {
    id: 'guntur-chicken',
    categoryId: 'andhra-chicken',
    name: 'Guntur Chicken',
    teluguName: 'గుంటూరు చికెన్',
    description: 'Signature fiery Guntur chilli and curry-leaf chicken roast.',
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
    teluguName: 'ఆంధ్రా చిల్లీ చికెన్',
    description: 'Bold green and red chilli tossed chicken cooked Andhra style.',
    dietary: 'non-veg',
    available: true,
  },
  {
    id: 'natukodi-roast',
    categoryId: 'andhra-chicken',
    name: 'Natukodi Roast',
    teluguName: 'నాటుకోడి రోస్ట్',
    description: 'Country chicken slow-roasted with crushed black pepper, shallots, and spices.',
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
    teluguName: 'చికెన్ 65',
    description: 'Crisp South Indian spiced boneless chicken tempered with curry leaves.',
    dietary: 'non-veg',
    available: true,
  },
  {
    id: 'royal-chicken',
    categoryId: 'chicken-starters',
    name: 'Royal Chicken',
    teluguName: 'రాయల్ చికెన్',
    dietary: 'non-veg',
    available: true,
  },
  {
    id: 'chicken-dilruba',
    categoryId: 'chicken-starters',
    name: 'Chicken Dilruba',
    teluguName: 'చికెన్ దిల్‌రుబా',
    dietary: 'non-veg',
    available: true,
  },

  // Evening bites
  {
    id: 'aratikaya-bajji',
    categoryId: 'evening-bites',
    name: 'Aratikaya Bajji',
    teluguName: 'అరటికాయ బజ్జీ',
    description: 'Crisp gram-flour battered raw plantain fritters.',
    dietary: 'veg',
    available: true,
    featuredOnHome: true,
  },
  {
    id: 'mirpakaya-bajji',
    categoryId: 'evening-bites',
    name: 'Mirpakaya Bajji',
    teluguName: 'మిరపకాయ బజ్జీ',
    description: 'Classic Andhra crisp stuffed chilli bajji.',
    dietary: 'veg',
    available: true,
  },

  // Rice dishes
  {
    id: 'tomato-rice',
    categoryId: 'rice-dishes',
    name: 'Tomato Rice',
    teluguName: 'టొమాటో రైస్',
    description: 'Spiced South Indian tomato-tempered rice.',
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
