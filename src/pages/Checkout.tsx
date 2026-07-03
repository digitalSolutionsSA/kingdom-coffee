import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Gift, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';

export default function Checkout() {
  const { cart, cartTotal, placeOrder, availablePunchRewards, birthdayRewardAvailable } = useApp();
  const navigate = useNavigate();

  const [redeemPunchcard, setRedeemPunchcard] = useState(false);
  const [redeemBirthday, setRedeemBirthday] = useState(false);
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [paying, setPaying] = useState(false);

  const smallLineCount = cart.filter((l) => l.size === 'small').length;
  const total = useMemo(() => cartTotal(redeemPunchcard, redeemBirthday), [cart, redeemPunchcard, redeemBirthday]);
  const rawTotal = useMemo(() => cartTotal(false, false), [cart]);

  if (cart.length === 0) {
    navigate('/');
    return null;
  }

  function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setPaying(true);
    // Simulated payment — no real gateway is wired up yet.
    setTimeout(() => {
      const order = placeOrder({ redeemPunchcard, redeemBirthday });
      navigate(`/confirmation/${order.id}`);
    }, 1400);
  }

  return (
    <div className="pb-24">
      <TopBar title="Checkout" onBack={() => navigate(-1)} />

      <div className="px-6 mt-5 flex flex-col gap-4">
        {(availablePunchRewards > 0 || birthdayRewardAvailable) && smallLineCount > 0 && (
          <div className="bg-white rounded-2xl p-4 border border-ink/20 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-ink font-semibold text-sm">
              <Gift size={16} className="text-ink" /> Apply a reward
            </div>
            {availablePunchRewards > 0 && (
              <label className="flex items-center justify-between text-sm text-steel">
                <span>Free small coffee (punch card reward)</span>
                <input
                  type="checkbox"
                  checked={redeemPunchcard}
                  onChange={(e) => setRedeemPunchcard(e.target.checked)}
                  className="w-5 h-5 accent-ink"
                />
              </label>
            )}
            {birthdayRewardAvailable && (
              <label className="flex items-center justify-between text-sm text-steel">
                <span>🎂 Happy Birthday — free coffee today!</span>
                <input
                  type="checkbox"
                  checked={redeemBirthday}
                  onChange={(e) => setRedeemBirthday(e.target.checked)}
                  className="w-5 h-5 accent-ink"
                />
              </label>
            )}
          </div>
        )}

        <div className="bg-white rounded-2xl p-4 border border-mist">
          <div className="flex justify-between text-sm text-steel mb-1">
            <span>Subtotal</span>
            <span>R{rawTotal}</span>
          </div>
          {rawTotal !== total && (
            <div className="flex justify-between text-sm text-ink mb-1">
              <span>Reward discount</span>
              <span>-R{rawTotal - total}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-ink pt-2 border-t border-mist mt-2">
            <span>Total due</span>
            <span>R{total}</span>
          </div>
        </div>

        <form onSubmit={handlePay} className="bg-white rounded-2xl p-4 border border-mist flex flex-col gap-3">
          <div className="flex items-center gap-2 text-ink font-semibold text-sm mb-1">
            <CreditCard size={16} /> Pay by card
          </div>
          <input
            required
            placeholder="Card number"
            inputMode="numeric"
            maxLength={19}
            value={card.number}
            onChange={(e) => setCard({ ...card, number: e.target.value })}
            className="border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink"
          />
          <input
            required
            placeholder="Cardholder name"
            value={card.name}
            onChange={(e) => setCard({ ...card, name: e.target.value })}
            className="border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink"
          />
          <div className="flex gap-3">
            <input
              required
              placeholder="MM/YY"
              maxLength={5}
              value={card.expiry}
              onChange={(e) => setCard({ ...card, expiry: e.target.value })}
              className="flex-1 border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink"
            />
            <input
              required
              placeholder="CVV"
              maxLength={3}
              inputMode="numeric"
              value={card.cvv}
              onChange={(e) => setCard({ ...card, cvv: e.target.value })}
              className="flex-1 border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink"
            />
          </div>
          <p className="text-[11px] text-steel -mt-1">Demo checkout — no payment is actually processed.</p>
          <button
            type="submit"
            disabled={paying}
            className="mt-1 w-full bg-ink text-white font-semibold rounded-full py-3.5 active:scale-[0.98] transition-transform flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {paying ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Processing...
              </>
            ) : (
              `Pay R${total}`
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
