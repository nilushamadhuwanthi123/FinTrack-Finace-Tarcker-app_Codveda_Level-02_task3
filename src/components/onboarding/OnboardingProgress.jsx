import { motion } from 'framer-motion';

export default function OnboardingProgress({ step, total }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <div key={i} className="w-6 h-1 rounded-full surface-2 overflow-hidden">
              {i <= step && (
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-500 to-violet-500"
                  initial={{ width: i === step ? '0%' : '100%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              )}
            </div>
          ))}
        </div>
        <span className="font-mono-num text-xs text-slate-400" aria-live="polite">
          {String(step + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
