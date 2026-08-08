import { motion } from 'framer-motion';
import { ACHIEVEMENT_DEFS } from '../../constants/achievements.js';

export default function AchievementCard({ unlockedIds }) {
  return (
    <div className="surface rounded-2xl p-5 shadow-sm">
      <h3 className="font-display font-semibold text-sm mb-4">Achievements</h3>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {ACHIEVEMENT_DEFS.map((def, i) => {
          const unlocked = unlockedIds.includes(def.id);
          return (
            <motion.div
              key={def.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              title={`${def.title} — ${def.description}`}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-1 text-center px-1 ${
                unlocked ? 'surface-2' : 'surface-2 opacity-35 grayscale'
              }`}
            >
              <span className="text-xl" aria-hidden="true">{def.icon}</span>
              <span className="text-[10px] font-medium leading-tight px-0.5">{def.title}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
