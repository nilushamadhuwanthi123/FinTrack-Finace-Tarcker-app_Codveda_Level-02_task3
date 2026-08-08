import { Search, ArrowUpDown } from 'lucide-react';
import { ALL_CATEGORIES } from '../../constants/categories.js';

export default function TransactionFilters({ filters, onChange }) {
  function update(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-5">
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
          placeholder="Search transactions..."
          aria-label="Search transactions"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl surface-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/50"
        />
      </div>

      <select
        value={filters.type}
        onChange={(e) => update('type', e.target.value)}
        aria-label="Filter by type"
        className="px-3.5 py-2.5 rounded-xl surface-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/50"
      >
        <option value="all">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        value={filters.category}
        onChange={(e) => update('category', e.target.value)}
        aria-label="Filter by category"
        className="px-3.5 py-2.5 rounded-xl surface-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/50"
      >
        <option value="all">All categories</option>
        {ALL_CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>{c.label}</option>
        ))}
      </select>

      <div className="relative">
        <ArrowUpDown size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <select
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value)}
          aria-label="Sort transactions"
          className="pl-9 pr-3.5 py-2.5 rounded-xl surface-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/50 appearance-none"
        >
          <option value="date_desc">Newest first</option>
          <option value="date_asc">Oldest first</option>
          <option value="amount_desc">Amount: high to low</option>
          <option value="amount_asc">Amount: low to high</option>
        </select>
      </div>
    </div>
  );
}
