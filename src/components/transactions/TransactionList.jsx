import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Receipt } from 'lucide-react';
import TransactionItem from './TransactionItem.jsx';
import TransactionFilters from './TransactionFilters.jsx';
import EmptyState from '../common/EmptyState.jsx';
import { getCategoryMeta } from '../../constants/categories.js';

const DEFAULT_FILTERS = { search: '', type: 'all', category: 'all', sort: 'date_desc' };

export default function TransactionList({ transactions, onEdit, onDelete, showFilters = true, limit, compact = false }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    let list = [...transactions];

    if (filters.type !== 'all') list = list.filter((t) => t.type === filters.type);
    if (filters.category !== 'all') list = list.filter((t) => t.category === filters.category);
    if (filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      list = list.filter((t) => {
        const meta = getCategoryMeta(t.category);
        return t.note?.toLowerCase().includes(q) || meta.label.toLowerCase().includes(q);
      });
    }

    switch (filters.sort) {
      case 'date_asc':
        list.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'amount_desc':
        list.sort((a, b) => b.amount - a.amount);
        break;
      case 'amount_asc':
        list.sort((a, b) => a.amount - b.amount);
        break;
      default:
        list.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return limit ? list.slice(0, limit) : list;
  }, [transactions, filters, limit]);

  return (
    <div>
      {showFilters && <TransactionFilters filters={filters} onChange={setFilters} />}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title={transactions.length === 0 ? 'No transactions yet' : 'No matching transactions'}
          message={
            transactions.length === 0
              ? 'Add your first income or expense to start tracking.'
              : 'Try adjusting your search or filters.'
          }
        />
      ) : (
        <div className="divide-y divide-slate-200/70 dark:divide-slate-700/50">
          <AnimatePresence initial={false}>
            {filtered.map((t) => (
              <TransactionItem key={t.id} transaction={t} onEdit={onEdit} onDelete={onDelete} compact={compact} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
