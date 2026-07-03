import type { MenuItem } from '../types';

export const MENU: MenuItem[] = [
  { id: 'americano', name: 'Americano', description: 'Espresso shots topped with hot water', category: 'coffee', priceSmall: 28, priceLarge: 34, emoji: '☕' },
  { id: 'cappuccino', name: 'Cappuccino', description: 'Espresso, steamed milk, deep foam', category: 'coffee', priceSmall: 32, priceLarge: 38, emoji: '☕' },
  { id: 'latte', name: 'Café Latte', description: 'Espresso with silky steamed milk', category: 'coffee', priceSmall: 34, priceLarge: 40, emoji: '☕' },
  { id: 'mocha', name: 'Mocha', description: 'Espresso, chocolate, steamed milk', category: 'coffee', priceSmall: 36, priceLarge: 42, emoji: '☕' },
  { id: 'flatwhite', name: 'Flat White', description: 'Double espresso, velvety micro-foam', category: 'coffee', priceSmall: 34, priceLarge: 40, emoji: '☕' },
  { id: 'espresso', name: 'Espresso', description: 'Rich double shot', category: 'coffee', priceSmall: 22, priceLarge: 28, emoji: '☕' },
  { id: 'icedlatte', name: 'Iced Latte', description: 'Chilled espresso over milk and ice', category: 'cold-brew', priceSmall: 36, priceLarge: 42, emoji: '🧊' },
  { id: 'coldbrew', name: 'Cold Brew', description: 'Slow-steeped, smooth and bold', category: 'cold-brew', priceSmall: 38, priceLarge: 44, emoji: '🧊' },
  { id: 'frappe', name: 'Iced Frappé', description: 'Blended iced coffee, whipped cream', category: 'cold-brew', priceSmall: 42, priceLarge: 48, emoji: '🧊' },
  { id: 'chai', name: 'Chai Latte', description: 'Spiced tea, steamed milk', category: 'tea', priceSmall: 30, priceLarge: 36, emoji: '🍵' },
  { id: 'greentea', name: 'Green Tea', description: 'Light, fresh, delicate', category: 'tea', priceSmall: 24, priceLarge: 28, emoji: '🍵' },
  { id: 'croissant', name: 'Butter Croissant', description: 'Flaky, buttery, baked fresh', category: 'pastry', priceSmall: 32, priceLarge: null, emoji: '🥐' },
  { id: 'muffin', name: 'Blueberry Muffin', description: 'Soft with bursts of blueberry', category: 'pastry', priceSmall: 30, priceLarge: null, emoji: '🧁' },
  { id: 'cookie', name: 'Double Choc Cookie', description: 'Chewy, chocolate through and through', category: 'pastry', priceSmall: 22, priceLarge: null, emoji: '🍪' },
];

export const CATEGORIES: { id: MenuItem['category']; label: string }[] = [
  { id: 'coffee', label: 'Hot Coffee' },
  { id: 'cold-brew', label: 'Iced & Cold Brew' },
  { id: 'tea', label: 'Tea' },
  { id: 'pastry', label: 'Pastries' },
];

export const LARGE_COFFEE_CATEGORIES: MenuItem['category'][] = ['coffee', 'cold-brew'];
