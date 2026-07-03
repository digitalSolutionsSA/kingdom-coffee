import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus, X } from 'lucide-react';
import type { CoffeeSize, MenuItem } from '../types';
import { useApp } from '../context/AppContext';
import { getProductImage } from '../lib/productImages';

export default function ItemSheet({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  const { addToCart } = useApp();
  const [added, setAdded] = useState<CoffeeSize | null>(null);
  const photo = item ? getProductImage(item.id) : undefined;

  function handleAdd(size: CoffeeSize) {
    if (!item) return;
    addToCart(item.id, size);
    setAdded(size);
    setTimeout(() => {
      setAdded(null);
      onClose();
    }, 550);
  }

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            className="fixed bottom-0 inset-x-0 max-w-[480px] mx-auto z-50 bg-white rounded-t-3xl p-6 pb-[calc(env(safe-area-inset-bottom)+2rem)]"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 text-steel bg-fog rounded-full p-1.5"
            >
              <X size={16} />
            </button>

            <div className="relative aspect-[16/9] rounded-2xl bg-black/15 overflow-hidden mb-4">
              {photo && (
                <>
                  <img
                    src={photo}
                    alt={item.name}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/15" />
                </>
              )}
            </div>

            <h2 className="text-lg font-bold text-ink">{item.name}</h2>
            <p className="text-sm text-steel mt-1">{item.description}</p>

            <div className="flex gap-3 mt-5">
              <SizeOption
                label={item.priceLarge != null ? 'Small' : ''}
                price={item.priceSmall}
                added={added === 'small'}
                onClick={() => handleAdd('small')}
              />
              {item.priceLarge != null && (
                <SizeOption
                  label="Large"
                  price={item.priceLarge}
                  added={added === 'large'}
                  onClick={() => handleAdd('large')}
                />
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function SizeOption({
  label,
  price,
  added,
  onClick,
}: {
  label: string;
  price: number;
  added: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-between rounded-2xl border px-4 py-3 transition-all ${
        added ? 'bg-ink border-ink text-white' : 'bg-fog border-mist text-ink'
      }`}
    >
      <span className="text-sm font-medium">{label || 'Add'}</span>
      <span className="flex items-center gap-1.5 text-sm font-semibold">
        R{price}
        {added ? <Check size={15} /> : <Plus size={15} />}
      </span>
    </button>
  );
}
