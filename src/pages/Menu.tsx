import { CATEGORIES, MENU } from '../data/menu';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import CategoryRow from '../components/CategoryRow';

export default function Menu() {
  const { openItemSheet } = useApp();

  return (
    <div className="pb-24">
      <TopBar title="Menu" />

      {CATEGORIES.map((cat) => (
        <CategoryRow
          key={cat.id}
          label={cat.label}
          categoryId={cat.id}
          items={MENU.filter((m) => m.category === cat.id)}
          onSelectItem={openItemSheet}
        />
      ))}
    </div>
  );
}
