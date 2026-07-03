import { useApp } from '../context/AppContext';
import { MENU } from '../data/menu';
import { getProductImage } from '../lib/productImages';
import TopBar from '../components/TopBar';

export default function Orders() {
  const { orders } = useApp();

  if (orders.length === 0) {
    return (
      <div className="pb-24">
        <TopBar title="Orders" />
        <div className="px-6 pt-16 flex flex-col items-center text-center">
          <div className="text-5xl mb-4">🧾</div>
          <h2 className="text-lg font-semibold text-ink">No orders yet</h2>
          <p className="text-charcoal text-sm mt-1">Your past orders will show up here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <TopBar title="Orders" />

      <div className="px-6 mt-5 flex flex-col gap-3">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl p-4 border border-mist">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-steel">
                  {new Date(order.placedAt).toLocaleString('en-ZA', { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
                <p className="font-semibold text-ink text-sm mt-0.5">Code: {order.pickupCode}</p>
              </div>
              <span className="text-xs font-medium bg-fog text-ink rounded-full px-3 py-1 capitalize">
                {order.status}
              </span>
            </div>

            <div className="mt-3 flex flex-col gap-2.5">
              {order.lines.map((line) => {
                const item = MENU.find((m) => m.id === line.itemId);
                if (!item) return null;
                const photo = getProductImage(item.id);
                const unitPrice = line.size === 'large' && item.priceLarge != null ? item.priceLarge : item.priceSmall;
                return (
                  <div key={`${line.itemId}-${line.size}`} className="flex items-center gap-3">
                    <div className="relative w-11 h-11 rounded-lg bg-black/15 overflow-hidden shrink-0">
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
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-ink truncate">
                        {item.name} {item.priceLarge != null && <span className="text-steel">({line.size})</span>}
                      </p>
                      <p className="text-xs text-steel">Qty {line.quantity}</p>
                    </div>
                    <span className="text-xs font-semibold text-ink shrink-0">R{unitPrice * line.quantity}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center mt-3 pt-3 border-t border-mist">
              {order.usedReward && (
                <span className="text-xs text-ink font-medium capitalize">🎁 {order.usedReward} reward used</span>
              )}
              <span className="font-bold text-ink text-sm ml-auto">R{order.total}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
