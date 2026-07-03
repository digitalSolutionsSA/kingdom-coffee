import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, PartyPopper } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';

export default function Confirmation() {
  const { orderId } = useParams();
  const { orders } = useApp();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    navigate('/');
    return null;
  }

  return (
    <div className="pb-24">
      <TopBar title="Order Confirmed" />
      <div className="px-6 pt-10 flex flex-col items-center text-center">
        <CheckCircle2 size={64} className="text-ink mb-4" />
        <h1 className="text-2xl font-bold text-ink">Order Confirmed!</h1>
        <p className="text-charcoal text-sm mt-1">We're preparing your order now</p>

        <div className="mt-8 bg-ink rounded-3xl px-8 py-6 w-full">
          <p className="text-white/50 text-xs uppercase tracking-wide">Pickup Code</p>
          <p className="text-white text-5xl font-bold tracking-widest mt-2">{order.pickupCode}</p>
          <p className="text-white/40 text-xs mt-3">Show this code at the counter</p>
        </div>

        {order.earnedFreeCoffee && (
          <div className="mt-4 w-full bg-fog border border-mist rounded-2xl px-4 py-3 flex items-center gap-2 text-sm text-ink font-medium">
            <PartyPopper size={18} className="text-ink" />
            You just earned a free small coffee reward!
          </div>
        )}

        <div className="mt-6 w-full bg-white rounded-2xl border border-mist p-4 text-left">
          <p className="text-sm font-semibold text-ink mb-2">Order Total</p>
          <p className="text-xl font-bold text-ink">R{order.total}</p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="mt-8 w-full bg-ink text-white font-semibold rounded-full py-3.5 active:scale-[0.98] transition-transform"
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
}
