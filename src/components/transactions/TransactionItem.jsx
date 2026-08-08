import { motion } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';
import CategoryIcon from '../common/CategoryIcon.jsx';
import { getCategoryMeta } from '../../constants/categories.js';
import { formatCurrency, formatDate } from '../../utils/format.js';

export default function TransactionItem({ transaction, onEdit, onDelete, compact = false }) {
  const meta = getCategoryMeta(transaction.category);
  const isIncome = transaction.type === 'income';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
      transition={{ duration: 0.25 }}
      className="flex items-center gap-3 py-3 group"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${meta.color}1f`, color: meta.color }}
      >
        <CategoryIcon name={meta.icon} size={17} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium truncate">{transaction.note || meta.label}</p>
        <p className="text-xs text-slate-400">
          {meta.label} · {formatDate(transaction.date)}
        </p>
      </div>
      <span className={`font-mono-num text-sm font-semibold shrink-0 ${isIncome ? 'text-emerald-500' : 'text-red-500'}`}>
        {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
      </span>
      {!compact && (
        <div className="flex items-center gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(transaction)}
            aria-label="Edit transaction"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/60"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(transaction.id)}
            aria-label="Delete transaction"
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </motion.div>
  );
}
