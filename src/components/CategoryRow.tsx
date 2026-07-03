import { Link } from 'react-router-dom';
import type { MenuItem } from '../types';
import ProductCard from './ProductCard';

export default function CategoryRow({
  label,
  categoryId,
  items,
  onSelectItem,
}: {
  label: string;
  categoryId: string;
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
}) {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between px-6">
        <h2 className="text-xs font-semibold tracking-widest text-ink uppercase">{label}</h2>
        <Link to={`/category/${categoryId}`} className="text-xs font-medium text-charcoal underline underline-offset-2">
          View all
        </Link>
      </div>

      <div className="flex gap-3 px-6 mt-3 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-pl-6">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} onSelect={() => onSelectItem(item)} className="w-28 snap-start" />
        ))}
      </div>
    </section>
  );
}
