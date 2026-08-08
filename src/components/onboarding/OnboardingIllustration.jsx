import { motion } from 'framer-motion';
import { Target, TrendingUp } from 'lucide-react';

const path = 'M4 46 L20 32 L34 40 L50 20 L64 26 L80 8';

function GrowthLine({ delay = 0, className = '' }) {
  return (
    <svg viewBox="0 0 84 52" className={className} fill="none" aria-hidden="true">
      <motion.path
        d={path}
        stroke="url(#lineGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, delay, ease: 'easeOut' }}
      />
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LogoMark() {
  return (
    <motion.div
      initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 16 }}
      className="w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-500 to-violet-500 flex items-center justify-center shadow-xl shadow-emerald-500/20"
    >
      <GrowthLine className="w-14 h-9" delay={0.3} />
    </motion.div>
  );
}

function TrackVisual() {
  const bars = [40, 65, 30, 80, 55];
  return (
    <div className="flex items-end gap-2 h-28">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: `${h}%`, opacity: 1 }}
          transition={{ delay: i * 0.08, duration: 0.5, ease: 'easeOut' }}
          className={`w-6 rounded-full ${i % 2 === 0 ? 'bg-emerald-500' : 'bg-blue-500'}`}
        />
      ))}
    </div>
  );
}

function BudgetVisual() {
  return (
    <div className="w-56">
      <div className="flex justify-between text-xs font-mono-num text-slate-500 mb-2">
        <span>$750</span>
        <span>$1,000</span>
      </div>
      <div className="h-3 rounded-full surface-2 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-amber-400"
          initial={{ width: '0%' }}
          animate={{ width: '75%' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function GoalVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className="surface rounded-2xl px-5 py-4 shadow-lg w-60 flex items-center gap-4"
    >
      <div className="w-11 h-11 rounded-xl bg-violet-500/15 flex items-center justify-center text-violet-500">
        <Target size={20} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">New Laptop</p>
        <div className="h-1.5 rounded-full surface-2 mt-1.5 overflow-hidden">
          <motion.div
            className="h-full bg-violet-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '60%' }}
            transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function GrowVisual() {
  return (
    <div className="flex flex-col items-center gap-3">
      <GrowthLine className="w-28 h-16" delay={0.15} />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex items-center gap-1.5 text-emerald-500 text-sm font-medium"
      >
        <TrendingUp size={16} /> Savings rate up 12%
      </motion.div>
    </div>
  );
}

function ReadyVisual() {
  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 180, damping: 14 }}
      className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 via-blue-500 to-violet-500 flex items-center justify-center text-4xl shadow-xl"
    >
      🚀
    </motion.div>
  );
}

const MAP = {
  logo: LogoMark,
  track: TrackVisual,
  budget: BudgetVisual,
  goal: GoalVisual,
  grow: GrowVisual,
  ready: ReadyVisual,
};

export default function OnboardingIllustration({ name }) {
  const Comp = MAP[name] || LogoMark;
  return (
    <div className="flex items-center justify-center h-40 sm:h-48">
      <Comp />
    </div>
  );
}
