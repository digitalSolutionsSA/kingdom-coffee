export type CoffeeSize = 'small' | 'large';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'coffee' | 'cold-brew' | 'tea' | 'pastry';
  priceSmall: number;
  priceLarge: number | null; // null for items with one size only (e.g. pastries)
  emoji: string;
}

export interface CartLine {
  itemId: string;
  size: CoffeeSize;
  quantity: number;
  note?: string;
}

export interface Order {
  id: string;
  pickupCode: string;
  lines: CartLine[];
  total: number;
  placedAt: string;
  status: 'placed' | 'preparing' | 'ready' | 'collected';
  earnedFreeCoffee?: boolean;
  usedReward?: 'birthday' | 'punchcard' | null;
}

export interface Profile {
  name: string;
  birthday: string | null; // ISO date string, YYYY-MM-DD
  avatar: string | null; // data URL
  email: string;
  phone: string;
  favoriteDrink: string | null; // MenuItem id
}

export interface LoyaltyState {
  largeCoffeeCount: number; // progress toward next free small (resets at 10)
  birthdayRewardClaimedYear: number | null;
}
