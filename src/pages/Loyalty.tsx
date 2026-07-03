import { motion } from 'framer-motion';
import { Cake, Gift } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';

const RING_RADIUS = 70;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function Loyalty() {
  const { punchProgress, availablePunchRewards, birthdayRewardAvailable, profile } = useApp();
  const progressRatio = punchProgress / 10;

  return (
    <div className="pb-24">
      <TopBar title="Rewards" />
      <p className="text-charcoal text-sm text-center mt-4 px-6">Every cup gets you closer to a free one</p>

      <div className="px-6 mt-4 flex flex-col gap-4">
        {availablePunchRewards > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-ink rounded-2xl p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Gift className="text-white" size={18} />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">
                {availablePunchRewards} free small coffee{availablePunchRewards > 1 ? 's' : ''} ready
              </p>
              <p className="text-xs text-white/50">Apply it at checkout on your next order.</p>
            </div>
          </motion.div>
        )}

        {birthdayRewardAvailable && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-ink rounded-2xl p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Cake className="text-white" size={18} />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">Happy Birthday! 🎉</p>
              <p className="text-xs text-white/50">Your free coffee is ready — redeem it today.</p>
            </div>
          </motion.div>
        )}

        <div className="bg-white rounded-3xl p-6 flex flex-col items-center">
          <p className="text-xs font-semibold tracking-widest text-charcoal uppercase mb-5">Punch Card</p>

          <div className="relative w-44 h-44">
            <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
              <circle cx="80" cy="80" r={RING_RADIUS} fill="none" stroke="var(--color-mist)" strokeWidth="12" />
              <motion.circle
                cx="80"
                cy="80"
                r={RING_RADIUS}
                fill="none"
                stroke="var(--color-ink)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                animate={{ strokeDashoffset: RING_CIRCUMFERENCE * (1 - progressRatio) }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-ink">{punchProgress}</span>
              <span className="text-xs text-steel -mt-1">of 10 large</span>
            </div>
          </div>

          <p className="text-sm text-charcoal mt-5 font-medium">
            {punchProgress === 0 ? 'Buy a large coffee to start' : `${10 - punchProgress} more to your next free small`}
          </p>

          <div className="flex gap-1.5 mt-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${i < punchProgress ? 'bg-ink' : 'bg-mist'}`}
              />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-fog flex items-center justify-center shrink-0">
            <Cake size={20} className="text-ink" />
          </div>
          <div>
            <h2 className="font-semibold text-ink text-sm">Birthday Reward</h2>
            {profile.birthday ? (
              <p className="text-sm text-charcoal mt-0.5">
                Free coffee every{' '}
                <span className="font-semibold text-ink">
                  {new Date(profile.birthday).toLocaleDateString('en-ZA', { month: 'long', day: 'numeric' })}
                </span>
              </p>
            ) : (
              <p className="text-sm text-charcoal mt-0.5">Add your birthday in your profile to unlock it</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
