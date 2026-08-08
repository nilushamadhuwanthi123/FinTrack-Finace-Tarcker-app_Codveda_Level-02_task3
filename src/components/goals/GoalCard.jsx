import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pencil, Trash2, Plus, Target } from 'lucide-react';
import { formatCurrency } from '../../utils/format.js';
import { useApp } from '../../context/AppContext.jsx';

const CONFETTI = ['🎉', '✨', '🎊', '💚', '⭐'];

export default function GoalCard({ goal, index = 0, onEdit, onDelete, compact = false }) {
  const { contributeToGoal, celebrateGoalId, clearCelebration } = useApp();
  const [quickAmount, setQuickAmount] = useState('');
  const isComplete = goal.saved >= goal.target;
  const percent = Math.min(100, (goal.saved / goal.target) * 100);
  const celebrating = celebrateGoalId === goal.id;

  useEffect(() => {
    if (celebrating) {
      const timer = setTimeout(clearCelebration, 2200);
      return () => clearTimeout(timer);
    }
  }, [celebrating, clearCelebration]);

  function handleQuickAdd(e) {
    e.preventDefault();
    const value = parseFloat(quickAmount);
    if (!value || value <= 0) return;
    contributeToGoal(goal.id, value);
    setQuickAmount('');
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="surface rounded-2xl p-5 shadow-sm relative overflow-hidden"
    >
      <AnimatePresence>
        {celebrating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-emerald-500/95 to-violet-500/95 text-white text-center px-4"
          >
            <div>
              <div className="flex justify-center gap-1 text-2xl mb-2" aria-hidden="true">
                {CONFETTI.map((emoji, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: 0, opacity: 0 }}
                    animate={{ y: [-4, -14, -4], opacity: 1 }}
                    transition={{ duration: 1.2, delay: i * 0.08, repeat: Infinity }}
                  >
                    {emoji}
                  </motion.span>
                ))}
              </div>
              <p className="font-display font-bold">Goal Complete!</p>
              <p className="text-xs opacity-90 mt-0.5">{goal.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-violet-500/15 text-violet-500 flex items-center justify-center shrink-0">
            <Target size={19} />
          </div>
          <div className="min-w-0">
            <p className="font-medium text-sm truncate">🎯 {goal.title}</p>
            <p className="text-xs text-slate-400 font-mono-num">
              {formatCurrency(goal.saved)} / {formatCurrency(goal.target)}
            </p>
          </div>
        </div>
        {!compact && (
          <div className="flex items-center gap-1 shrink-0">
            <button onClick={() => onEdit(goal)} aria-label="Edit goal" className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/60">
              <Pencil size={14} />
            </button>
            <button onClick={() => onDelete(goal.id)} aria-label="Delete goal" className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500">
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="h-2.5 rounded-full surface-2 overflow-hidden mb-1.5">
        <motion.div
          className={`h-full rounded-full ${isComplete ? 'bg-emerald-500' : 'bg-gradient-to-r from-violet-500 to-blue-500'}`}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{percent.toFixed(0)}% Complete</p>

      {!isComplete && (
        <form onSubmit={handleQuickAdd} className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-mono-num">$</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={quickAmount}
              onChange={(e) => setQuickAmount(e.target.value)}
              placeholder="Add funds"
              aria-label={`Add savings to ${goal.title}`}
              className="w-full pl-6 pr-2 py-2 rounded-lg surface-2 text-sm outline-none focus:ring-2 focus:ring-violet-500/50"
            />
          </div>
          <button
            type="submit"
            aria-label="Add to goal"
            className="w-9 h-9 shrink-0 rounded-lg bg-violet-500 text-white flex items-center justify-center hover:bg-violet-600 transition-colors"
          >
            <Plus size={16} />
          </button>
        </form>
      )}
    </motion.div>
  );
}
