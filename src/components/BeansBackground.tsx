import { motion } from 'framer-motion';

// Ambient decorative layer sitting behind every page's content. Mounted
// keyed by route in App.tsx so it replays its animate-in on every navigation.
export default function BeansBackground() {
  return (
    <motion.img
      src="/beans.png"
      alt=""
      aria-hidden="true"
      initial={{ scale: 0.3, opacity: 0 }}
      animate={{ scale: 1.1, opacity: 0.14 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 w-full h-full object-cover grayscale pointer-events-none select-none z-0"
    />
  );
}
