import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENU } from '../data/menu';
import { getProductImage } from '../lib/productImages';
import TopBar from '../components/TopBar';

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart, cartTotal } = useApp();
  const navigate = useNavigate();
  const total = cartTotal(false, false);

  if (cart.length === 0) {
    return (
      <div className="pb-24">
        <TopBar title="Cart" />
        <div className="px-6 pt-16 flex flex-col items-center text-center">
          <div className="text-5xl mb-4">🛍️</div>
          <h2 className="text-lg font-semibold text-ink">Your cart is empty</h2>
          <p className="text-charcoal text-sm mt-1">Add something delicious from the menu</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-40">
      <TopBar title="Cart" />

      <div className="px-6 mt-5 flex flex-col gap-3">
        {cart.map((line) => {
          const item = MENU.find((m) => m.id === line.itemId)!;
          const unitPrice = line.size === 'large' && item.priceLarge != null ? item.priceLarge : item.priceSmall;
          const photo = getProductImage(item.id);
          return (
            <div key={`${line.itemId}-${line.size}`} className="bg-white rounded-2xl p-3 flex gap-4 border border-mist">
              <div className="relative w-24 h-24 rounded-xl bg-black/15 overflow-hidden shrink-0">
                {photo && (
                  <>
                    <img
                      src={photo}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/15" />
                  </>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-ink text-sm truncate">{item.name}</h3>
                    {item.priceLarge != null && (
                      <p className="text-xs text-steel capitalize mt-0.5">{line.size}</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(line.itemId, line.size)}
                    aria-label="Remove from cart"
                    className="text-steel shrink-0"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-ink font-semibold text-sm">R{unitPrice * line.quantity}</span>
                  <div className="flex items-center gap-3 bg-fog rounded-full px-2 py-1">
                    <button
                      onClick={() => updateCartQuantity(line.itemId, line.size, line.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} className="text-ink" />
                    </button>
                    <span className="text-sm font-medium w-4 text-center">{line.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(line.itemId, line.size, line.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} className="text-ink" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-[64px] inset-x-0 max-w-[480px] mx-auto bg-white border-t border-mist px-6 py-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-steel text-sm">Total</span>
          <span className="text-lg font-bold text-ink">R{total}</span>
        </div>
        <button
          onClick={() => navigate('/checkout')}
          className="w-full bg-ink text-white font-semibold rounded-full py-3.5 active:scale-[0.98] transition-transform"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
