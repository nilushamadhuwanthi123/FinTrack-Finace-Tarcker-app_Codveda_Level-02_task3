import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/format.js';
import { getBudgetHealth } from '../../utils/calculations.js';

const HEALTH_COLORS = {
  healthy: 'from-emerald-500 to-emerald-400',
  watch: 'from-amber-400 to-amber-500',
  near: 'from-orange-400 to-orange-500',
  over: 'from-red-500 to-red-600',
};

export default function BudgetProgress({ spent, limit }) {
  const percentUsed = limit > 0 ? (spent / limit) * 100 : 0;
  const health = getBudgetHealth(percentUsed);
  const clampedPercent = Math.min(100, percentUsed);
  const remaining = Math.max(0, limit - spent);

  return (
    <div className="surface rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-display font-semibold text-sm">Monthly Budget</h3>
        <span className="text-xs px-2.5 py-1 rounded-full surface-2 font-medium">
          {health.emoji} {health.label}
        </span>
      </div>
      {limit > 0 ? (
        <>
          <div className="flex items-baseline gap-1.5 mt-3 mb-2">
            <span className="font-mono-num text-lg font-semibold">{formatCurrency(spent)}</span>
            <span className="text-sm text-slate-400">/ {formatCurrency(limit)}</span>
          </div>
          <div className="h-3 rounded-full surface-2 overflow-hidden">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${HEALTH_COLORS[health.level]}`}
              initial={{ width: 0 }}
              animate={{ width: `${clampedPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {percentUsed > 100
              ? `${formatCurrency(spent - limit)} over budget`
              : `${formatCurrency(remaining)} remaining this month`}
          </p>
        </>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
          No monthly budget set yet.{' '}
          <Link to="/settings" className="text-emerald-500 font-medium hover:underline">
            Set one in Settings
          </Link>
          .
        </p>
      )}
    </div>
  );
}
