import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight, Target } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import Modal from '../components/common/Modal.jsx';
import SummaryCards from '../components/dashboard/SummaryCards.jsx';
import BudgetProgress from '../components/dashboard/BudgetProgress.jsx';
import MotivationCard from '../components/dashboard/MotivationCard.jsx';
import SmartInsights from '../components/dashboard/SmartInsights.jsx';
import AchievementCard from '../components/dashboard/AchievementCard.jsx';
import SpendingChart from '../components/charts/SpendingChart.jsx';
import SavingsChart from '../components/charts/SavingsChart.jsx';
import TransactionForm from '../components/transactions/TransactionForm.jsx';
import TransactionList from '../components/transactions/TransactionList.jsx';
import GoalCard from '../components/goals/GoalCard.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import {
  getTotals,
  getCategoryBreakdown,
  getMonthlyTrend,
  generateInsights,
  getCurrentMonthTransactions,
  sumByType,
} from '../utils/calculations.js';

export default function Dashboard() {
  const { transactions, addTransaction, goals, budget, unlockedAchievements, streak } = useApp();
  const [formOpen, setFormOpen] = useState(false);

  const totals = useMemo(() => getTotals(transactions), [transactions]);
  const currentMonthTx = useMemo(() => getCurrentMonthTransactions(transactions), [transactions]);
  const monthlySpent = useMemo(() => sumByType(currentMonthTx, 'expense'), [currentMonthTx]);
  const breakdown = useMemo(() => getCategoryBreakdown(currentMonthTx, 'expense'), [currentMonthTx]);
  const trend = useMemo(() => getMonthlyTrend(transactions, 6), [transactions]);
  const insights = useMemo(() => generateInsights(transactions, budget), [transactions, budget]);

  function handleAdd(data) {
    addTransaction(data);
    setFormOpen(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        subtitle="Here's where your money stands today."
        action={
          <button
            onClick={() => setFormOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-violet-500 text-white text-sm font-medium shadow-md shadow-emerald-500/20 hover:shadow-lg transition-shadow"
          >
            <Plus size={16} /> <span className="hidden sm:inline">Add Transaction</span>
          </button>
        }
      />

      <SummaryCards totals={totals} />

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 flex flex-col gap-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <MotivationCard streak={streak} />
            <BudgetProgress spent={monthlySpent} limit={budget.monthlyLimit} />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <SpendingChart breakdown={breakdown} />
            <SavingsChart trend={trend} />
          </div>
          <AchievementCard unlockedIds={unlockedAchievements} />
        </div>

        <div className="flex flex-col gap-5">
          <SmartInsights insights={insights} />

          <div className="surface rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold text-sm">Financial Goals</h3>
              <Link to="/goals" className="text-xs text-emerald-500 font-medium flex items-center gap-0.5 hover:underline">
                View all <ArrowRight size={12} />
              </Link>
            </div>
            {goals.length === 0 ? (
              <EmptyState icon={Target} title="No goals yet" message="Set a savings goal to stay motivated." />
            ) : (
              <div className="flex flex-col gap-4">
                {goals.slice(0, 2).map((g, i) => (
                  <GoalCard key={g.id} goal={g} index={i} compact />
                ))}
              </div>
            )}
          </div>

          <div className="surface rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-display font-semibold text-sm">Recent Transactions</h3>
              <Link to="/transactions" className="text-xs text-emerald-500 font-medium flex items-center gap-0.5 hover:underline">
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <TransactionList transactions={transactions} showFilters={false} limit={5} compact />
          </div>
        </div>
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Add Transaction">
        <TransactionForm onSubmit={handleAdd} onCancel={() => setFormOpen(false)} />
      </Modal>
    </div>
  );
}
