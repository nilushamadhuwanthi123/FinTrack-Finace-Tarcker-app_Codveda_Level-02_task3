import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileBarChart } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import SpendingChart from '../components/charts/SpendingChart.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { formatCurrency } from '../utils/format.js';
import { filterByRange, getTotals, getCategoryBreakdown } from '../utils/calculations.js';
import { generatePdfReport } from '../utils/generateReport.js';

const RANGES = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This Week' },
  { id: 'month', label: 'This Month' },
  { id: 'year', label: 'This Year' },
];

export default function Reports() {
  const { transactions, goals, budget } = useApp();
  const [range, setRange] = useState('month');

  const rangeTransactions = useMemo(() => filterByRange(transactions, range), [transactions, range]);
  const totals = useMemo(() => getTotals(rangeTransactions), [rangeTransactions]);
  const breakdown = useMemo(() => getCategoryBreakdown(rangeTransactions, 'expense'), [rangeTransactions]);
  const rangeLabel = RANGES.find((r) => r.id === range)?.label ?? 'All Time';

  function handleDownload() {
    generatePdfReport({ transactions: rangeTransactions, goals, budget, rangeLabel });
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reports"
        subtitle="Your financial progress, broken down by period."
        action={
          <button
            onClick={handleDownload}
            disabled={transactions.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-violet-500 text-white text-sm font-medium shadow-md shadow-emerald-500/20 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg transition-shadow"
          >
            <Download size={16} /> <span className="hidden sm:inline">Download PDF</span>
          </button>
        }
      />

      <div className="flex gap-2 overflow-x-auto pb-1">
        {RANGES.map((r) => (
          <button
            key={r.id}
            onClick={() => setRange(r.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              range === r.id ? 'bg-emerald-500 text-white' : 'surface-2 text-slate-500'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {transactions.length === 0 ? (
        <div className="surface rounded-2xl shadow-sm">
          <EmptyState
            icon={FileBarChart}
            title="No data to report yet"
            message="Add some transactions and your reports will appear here."
          />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Income', value: totals.income, color: 'text-emerald-500' },
              { label: 'Expenses', value: totals.expenses, color: 'text-red-500' },
              { label: 'Savings', value: totals.savings, color: 'text-blue-500' },
              { label: 'Savings Rate', value: `${totals.savingsRate.toFixed(1)}%`, color: 'text-violet-500', raw: true },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="surface rounded-2xl p-5 shadow-sm"
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{stat.label}</p>
                <p className={`font-mono-num text-xl font-semibold ${stat.color}`}>
                  {stat.raw ? stat.value : formatCurrency(stat.value)}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <SpendingChart breakdown={breakdown} />
            <div className="surface rounded-2xl p-5 shadow-sm">
              <h3 className="font-display font-semibold text-sm mb-4">Category Spending Summary</h3>
              {breakdown.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">No expenses in this period.</p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {breakdown.map((b) => (
                    <li key={b.category} className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: b.meta.color }} />
                        {b.meta.label}
                      </span>
                      <span className="font-mono-num font-medium">{formatCurrency(b.amount)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
