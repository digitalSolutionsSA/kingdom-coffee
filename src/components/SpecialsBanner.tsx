import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { getActiveSpecial } from '../data/specials';

function sessionKey(specialId: string) {
  const today = new Date().toISOString().slice(0, 10);
  return `kingdom-coffee-special-seen-${specialId}-${today}`;
}

export default function SpecialsBanner() {
  const [special] = useState(() => getActiveSpecial());
  const [dismissed, setDismissed] = useState(() => {
    if (!special) return true;
    return sessionStorage.getItem(sessionKey(special.id)) === '1';
  });

  function dismiss() {
    if (special) sessionStorage.setItem(sessionKey(special.id), '1');
    setDismissed(true);
  }

  return (
    <AnimatePresence>
      {!dismissed && special && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
          />
          <motion.div
            className="fixed inset-x-6 top-1/2 max-w-[400px] mx-auto z-50 bg-white rounded-3xl p-6 text-center"
            initial={{ opacity: 0, scale: 0.9, y: '-40%' }}
            animate={{ opacity: 1, scale: 1, y: '-50%' }}
            exit={{ opacity: 0, scale: 0.9, y: '-40%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={dismiss}
              aria-label="Close"
              className="absolute top-4 right-4 text-steel bg-fog rounded-full p-1.5"
            >
              <X size={16} />
            </button>

            <div className="text-5xl mb-3">{special.emoji}</div>
            <h2 className="text-lg font-bold text-ink">{special.title}</h2>
            <p className="text-sm text-charcoal mt-2">{special.message}</p>

            <button
              onClick={dismiss}
              className="mt-5 w-full bg-ink text-white font-semibold rounded-full py-3 active:scale-[0.98] transition-transform"
            >
              Got it
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
