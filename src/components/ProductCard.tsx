import type { MenuItem } from '../types';
import { getProductImage } from '../lib/productImages';

export default function ProductCard({
  item,
  onSelect,
  className = '',
}: {
  item: MenuItem;
  onSelect: () => void;
  className?: string;
}) {
  const photo = getProductImage(item.id);
  const priceLabel = item.priceLarge != null ? `From R${item.priceSmall}` : `R${item.priceSmall}`;

  return (
    <button onClick={onSelect} className={`text-left shrink-0 ${className}`}>
      <div className="relative aspect-square rounded-2xl bg-black/15 overflow-hidden">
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
      <p className="text-xs font-medium text-ink mt-2 truncate">{item.name}</p>
      <p className="text-xs text-charcoal mt-0.5">{priceLabel}</p>
    </button>
  );
}
