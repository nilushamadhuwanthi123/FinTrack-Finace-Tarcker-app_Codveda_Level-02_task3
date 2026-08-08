import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { pickDailyMessage } from '../../constants/motivation.js';

export default function MotivationCard({ streak }) {
  const message = pickDailyMessage();
  return (
    <div className="rounded-2xl p-5 shadow-sm bg-gradient-to-br from-emerald-500 via-emerald-500 to-violet-500 text-white relative overflow-hidden">
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10" aria-hidden="true" />
      <div className="absolute -right-2 bottom-0 w-16 h-16 rounded-full bg-white/10" aria-hidden="true" />
      <p className="text-sm font-medium relative">{message}</p>
      {streak > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-1.5 mt-4 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5 text-sm font-semibold relative"
        >
          <Flame size={15} />
          {streak} Day Saving Streak
        </motion.div>
      )}
    </div>
  );
}
