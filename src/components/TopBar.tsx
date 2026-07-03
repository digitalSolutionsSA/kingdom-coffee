import { ChevronLeft } from 'lucide-react';
import Logo from './Logo';

export default function TopBar({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <header className="bg-ink text-white px-6 pt-10 pb-5 rounded-b-3xl flex items-center gap-3">
      {onBack && (
        <button onClick={onBack} aria-label="Back" className="text-white -ml-1 shrink-0">
          <ChevronLeft size={22} />
        </button>
      )}
      <Logo className="h-8 w-auto shrink-0" />
      <div className="h-6 w-px bg-white/20 shrink-0" />
      <h1 className="text-base font-semibold tracking-wide truncate">{title}</h1>
    </header>
  );
}
