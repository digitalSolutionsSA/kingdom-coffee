import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

// Plays on every app load while we're still building/testing the intro —
// intentionally not persisted to localStorage yet. Once the app ships,
// gate this with a stored flag so it only plays on a customer's first visit.
export default function VideoIntro() {
  const [visible, setVisible] = useState(true);

  function finish() {
    setVisible(false);
  }

  useEffect(() => {
    if (!visible) return;
    // Some mobile browsers can silently fail to autoplay/fire "ended" —
    // this guarantees the intro never permanently blocks the app.
    const fallback = setTimeout(finish, 12000);
    return () => clearTimeout(fallback);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 bg-ink"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <video
            src="/kingdom-video.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={finish}
            onError={finish}
            className="h-full w-full object-cover"
          />
          <button
            onClick={finish}
            aria-label="Skip intro"
            className="absolute top-[calc(env(safe-area-inset-top)+16px)] right-4 bg-white/15 text-white rounded-full p-2 backdrop-blur-sm"
          >
            <X size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
