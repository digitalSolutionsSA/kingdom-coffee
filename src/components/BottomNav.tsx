import { NavLink } from 'react-router-dom';
import { Coffee, ShoppingBag, Gift, Receipt, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

const tabs = [
  { to: '/', label: 'Menu', icon: Coffee, end: true },
  { to: '/cart', label: 'Cart', icon: ShoppingBag },
  { to: '/loyalty', label: 'Rewards', icon: Gift },
  { to: '/orders', label: 'Orders', icon: Receipt },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const { cart, availablePunchRewards, birthdayRewardAvailable } = useApp();
  const cartCount = cart.reduce((sum, l) => sum + l.quantity, 0);
  const hasReward = availablePunchRewards > 0 || birthdayRewardAvailable;

  return (
    <nav className="fixed bottom-0 inset-x-0 max-w-[480px] mx-auto bg-white border-t border-mist flex items-stretch pb-[env(safe-area-inset-bottom)] z-30">
      {tabs.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium relative ${
              isActive ? 'text-ink' : 'text-steel'
            }`
          }
        >
          <div className="relative">
            <Icon size={22} />
            {label === 'Cart' && cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-ink text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
            {label === 'Rewards' && hasReward && (
              <span className="absolute -top-0.5 -right-0.5 bg-ink rounded-full w-2.5 h-2.5 border-2 border-white" />
            )}
          </div>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
