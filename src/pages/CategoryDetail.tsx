import { useNavigate, useParams } from 'react-router-dom';
import { CATEGORIES, MENU } from '../data/menu';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import TopBar from '../components/TopBar';

export default function CategoryDetail() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { openItemSheet } = useApp();

  const category = CATEGORIES.find((c) => c.id === categoryId);
  const items = MENU.filter((m) => m.category === categoryId);

  if (!category) {
    navigate('/');
    return null;
  }

  return (
    <div className="pb-24">
      <TopBar title={category.label} onBack={() => navigate(-1)} />

      <div className="px-6 mt-5 grid grid-cols-2 gap-x-4 gap-y-6">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} onSelect={() => openItemSheet(item)} className="w-full" />
        ))}
      </div>
    </div>
  );
}
