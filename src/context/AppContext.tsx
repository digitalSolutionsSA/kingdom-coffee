import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartLine, CoffeeSize, MenuItem, Order, Profile } from '../types';
import { LARGE_COFFEE_CATEGORIES, MENU } from '../data/menu';

const STORAGE_KEY = 'kingdom-coffee-state';

interface PersistedState {
  profile: Profile;
  cart: CartLine[];
  orders: Order[];
  punchProgress: number; // 0-9 large coffees toward next free small
  availablePunchRewards: number; // unredeemed free-small rewards
  birthdayRewardClaimedYear: number | null;
}

const defaultState: PersistedState = {
  profile: { name: '', birthday: null, avatar: null, email: '', phone: '', favoriteDrink: null },
  cart: [],
  orders: [],
  punchProgress: 0,
  availablePunchRewards: 0,
  birthdayRewardClaimedYear: null,
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed, profile: { ...defaultState.profile, ...parsed.profile } };
  } catch {
    return defaultState;
  }
}

interface AppContextValue {
  profile: Profile;
  cart: CartLine[];
  orders: Order[];
  punchProgress: number;
  availablePunchRewards: number;
  birthdayRewardAvailable: boolean;
  setProfile: (profile: Partial<Profile>) => void;
  addToCart: (itemId: string, size: CoffeeSize) => void;
  updateCartQuantity: (itemId: string, size: CoffeeSize, quantity: number) => void;
  removeFromCart: (itemId: string, size: CoffeeSize) => void;
  clearCart: () => void;
  cartTotal: (redeemPunchcard: boolean, redeemBirthday: boolean) => number;
  placeOrder: (opts: { redeemPunchcard: boolean; redeemBirthday: boolean }) => Order;
  sheetItem: MenuItem | null;
  openItemSheet: (item: MenuItem) => void;
  closeItemSheet: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function isBirthdayToday(birthday: string | null): boolean {
  if (!birthday) return false;
  const b = new Date(birthday);
  const today = new Date();
  return b.getMonth() === today.getMonth() && b.getDate() === today.getDate();
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);
  const [sheetItem, setSheetItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const birthdayRewardAvailable = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return isBirthdayToday(state.profile.birthday) && state.birthdayRewardClaimedYear !== currentYear;
  }, [state.profile.birthday, state.birthdayRewardClaimedYear]);

  function setProfile(patch: Partial<Profile>) {
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }));
  }

  function addToCart(itemId: string, size: CoffeeSize) {
    setState((s) => {
      const existing = s.cart.find((l) => l.itemId === itemId && l.size === size);
      if (existing) {
        return {
          ...s,
          cart: s.cart.map((l) => (l === existing ? { ...l, quantity: l.quantity + 1 } : l)),
        };
      }
      return { ...s, cart: [...s.cart, { itemId, size, quantity: 1 }] };
    });
  }

  function updateCartQuantity(itemId: string, size: CoffeeSize, quantity: number) {
    setState((s) => ({
      ...s,
      cart: quantity <= 0
        ? s.cart.filter((l) => !(l.itemId === itemId && l.size === size))
        : s.cart.map((l) => (l.itemId === itemId && l.size === size ? { ...l, quantity } : l)),
    }));
  }

  function removeFromCart(itemId: string, size: CoffeeSize) {
    setState((s) => ({ ...s, cart: s.cart.filter((l) => !(l.itemId === itemId && l.size === size)) }));
  }

  function clearCart() {
    setState((s) => ({ ...s, cart: [] }));
  }

  function lineTotalPrice(line: CartLine): number {
    const item = MENU.find((m) => m.id === line.itemId);
    if (!item) return 0;
    const unit = line.size === 'large' && item.priceLarge != null ? item.priceLarge : item.priceSmall;
    return unit * line.quantity;
  }

  function rewardDiscount(redeemPunchcard: boolean, redeemBirthday: boolean): number {
    // Each reward discounts one small-size drink line by its small price (cheapest applicable line).
    let discount = 0;
    const smallLines = state.cart
      .filter((l) => l.size === 'small')
      .map((l) => ({ line: l, price: MENU.find((m) => m.id === l.itemId)?.priceSmall ?? 0 }))
      .sort((a, b) => a.price - b.price);

    let idx = 0;
    if (redeemPunchcard && state.availablePunchRewards > 0 && smallLines[idx]) {
      discount += smallLines[idx].price;
      idx++;
    }
    if (redeemBirthday && birthdayRewardAvailable && smallLines[idx]) {
      discount += smallLines[idx].price;
    }
    return discount;
  }

  function cartTotal(redeemPunchcard: boolean, redeemBirthday: boolean): number {
    const subtotal = state.cart.reduce((sum, l) => sum + lineTotalPrice(l), 0);
    const discount = rewardDiscount(redeemPunchcard, redeemBirthday);
    return Math.max(0, subtotal - discount);
  }

  function placeOrder({ redeemPunchcard, redeemBirthday }: { redeemPunchcard: boolean; redeemBirthday: boolean }): Order {
    const total = cartTotal(redeemPunchcard, redeemBirthday);

    const largeCoffeesInOrder = state.cart
      .filter((l) => l.size === 'large' && LARGE_COFFEE_CATEGORIES.includes(MENU.find((m) => m.id === l.itemId)?.category ?? 'pastry'))
      .reduce((sum, l) => sum + l.quantity, 0);

    let newProgress = state.punchProgress;
    let newRewards = state.availablePunchRewards;
    if (redeemPunchcard && state.availablePunchRewards > 0) newRewards -= 1;

    for (let i = 0; i < largeCoffeesInOrder; i++) {
      newProgress += 1;
      if (newProgress >= 10) {
        newProgress = 0;
        newRewards += 1;
      }
    }

    const order: Order = {
      id: crypto.randomUUID(),
      pickupCode: Math.floor(1000 + Math.random() * 9000).toString(),
      lines: state.cart,
      total,
      placedAt: new Date().toISOString(),
      status: 'placed',
      earnedFreeCoffee: newRewards > state.availablePunchRewards,
      usedReward: redeemPunchcard ? 'punchcard' : redeemBirthday ? 'birthday' : null,
    };

    setState((s) => ({
      ...s,
      cart: [],
      orders: [order, ...s.orders],
      punchProgress: newProgress,
      availablePunchRewards: newRewards,
      birthdayRewardClaimedYear: redeemBirthday ? new Date().getFullYear() : s.birthdayRewardClaimedYear,
    }));

    return order;
  }

  const value: AppContextValue = {
    profile: state.profile,
    cart: state.cart,
    orders: state.orders,
    punchProgress: state.punchProgress,
    availablePunchRewards: state.availablePunchRewards,
    birthdayRewardAvailable,
    setProfile,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    placeOrder,
    sheetItem,
    openItemSheet: setSheetItem,
    closeItemSheet: () => setSheetItem(null),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
