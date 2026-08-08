import { motion } from 'framer-motion';
import { Wallet, ArrowDownCircle, ArrowUpCircle, PiggyBank } from 'lucide-react';
import AnimatedNumber from '../common/AnimatedNumber.jsx';

const CARD_CONFIG = {
  balance: { icon: Wallet, label: 'Total Balance', accent: 'from-emerald-500 to-blue-500', text: 'text-emerald-500' },
  income: { icon: ArrowUpCircle, label: 'Total Income', accent: 'from-emerald-400 to-emerald-600', text: 'text-emerald-500' },
  expense: { icon: ArrowDownCircle, label: 'Total Expenses', accent: 'from-red-400 to-red-600', text: 'text-red-500' },
  savings: { icon: PiggyBank, label: 'Savings Rate', accent: 'from-violet-400 to-violet-600', text: 'text-violet-500' },
};

export function SummaryCard({ type, value, index = 0, suffix }) {
  const { icon: Icon, label, accent, text } = CARD_CONFIG[type];
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileHover={{ y: -3 }}
      className="surface rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-white`}>
          <Icon size={18} />
        </div>
      </div>
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</p>
      {type === 'savings' ? (
        <p className={`font-mono-num text-2xl font-semibold ${text}`}>{value.toFixed(1)}%</p>
      ) : (
        <AnimatedNumber value={value} className={`text-2xl font-semibold ${type === 'expense' ? 'text-red-500' : text}`} />
      )}
      {suffix && <p className="text-xs text-slate-400 mt-1">{suffix}</p>}
    </motion.div>
  );
}

export default function SummaryCards({ totals }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <SummaryCard type="balance" value={totals.balance} index={0} />
      <SummaryCard type="income" value={totals.income} index={1} />
      <SummaryCard type="expense" value={totals.expenses} index={2} />
      <SummaryCard type="savings" value={totals.savingsRate} index={3} />
    </div>
  );
}
