import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import EmptyState from '../common/EmptyState.jsx';

export default function SmartInsights({ insights }) {
  return (
    <div className="surface rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={16} className="text-violet-500" />
        <h3 className="font-display font-semibold text-sm">Smart Financial Insights</h3>
      </div>
      {insights.length === 0 ? (
        <EmptyState
          title="Not enough data yet"
          message="Add a few transactions this month and insights will appear here."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {insights.map((insight, i) => (
            <motion.li
              key={insight.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-start gap-3 text-sm surface-2 rounded-xl px-3.5 py-3"
            >
              <span aria-hidden="true">{insight.icon}</span>
              <span className="text-slate-600 dark:text-slate-300">{insight.text}</span>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
