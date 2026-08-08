import { useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import ThemeToggle from '../components/common/ThemeToggle.jsx';
import Modal from '../components/common/Modal.jsx';
import { writeStorage, STORAGE_KEYS } from '../utils/storage.js';

export default function Settings({ onReplayOnboarding }) {
  const { budget, setBudget, theme, transactions, goals } = useApp();
  const [limitInput, setLimitInput] = useState(budget.monthlyLimit?.toString() || '');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  function handleBudgetSubmit(e) {
    e.preventDefault();
    const parsed = parseFloat(limitInput);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      setBudget(parsed);
    }
  }

  function handleReset() {
    Object.values(STORAGE_KEYS).forEach((key) => {
      if (key === STORAGE_KEYS.ONBOARDING_DONE) return;
      window.localStorage.removeItem(key);
    });
    setConfirmResetOpen(false);
    window.location.reload();
  }

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <PageHeader title="Settings" subtitle="Manage your budget, appearance and data." />

      <section className="surface rounded-2xl p-5 shadow-sm">
        <h3 className="font-display font-semibold text-sm mb-4">Monthly Budget</h3>
        <form onSubmit={handleBudgetSubmit} className="flex gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono-num">$</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={limitInput}
              onChange={(e) => setLimitInput(e.target.value)}
              placeholder="1500.00"
              aria-label="Monthly budget limit"
              className="w-full pl-7 pr-4 py-2.5 rounded-xl surface-2 font-mono-num text-base outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-emerald-500 to-violet-500 text-white shadow-md shadow-emerald-500/20"
          >
            Save
          </button>
        </form>
      </section>

      <section className="surface rounded-2xl p-5 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="font-display font-semibold text-sm mb-1">Appearance</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Currently using {theme} mode.</p>
        </div>
        <ThemeToggle />
      </section>

      <section className="surface rounded-2xl p-5 shadow-sm">
        <h3 className="font-display font-semibold text-sm mb-1">Onboarding</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Replay the welcome tour anytime.</p>
        <button
          onClick={() => {
            writeStorage(STORAGE_KEYS.ONBOARDING_DONE, false);
            onReplayOnboarding?.();
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl surface-2 text-sm font-medium hover:opacity-80 transition-opacity"
        >
          <RotateCcw size={15} /> Replay Onboarding
        </button>
      </section>

      <section className="surface rounded-2xl p-5 shadow-sm">
        <h3 className="font-display font-semibold text-sm mb-1">Your Data</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          {transactions.length} transactions and {goals.length} goals are stored locally on this device.
        </p>
        <button
          onClick={() => setConfirmResetOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-500 text-sm font-medium hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors"
        >
          <Trash2 size={15} /> Reset All Data
        </button>
      </section>

      <Modal open={confirmResetOpen} onClose={() => setConfirmResetOpen(false)} title="Reset all data?" maxWidth="max-w-sm">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          This permanently deletes every transaction, goal, achievement and budget setting stored on this device. This can’t be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={() => setConfirmResetOpen(false)} className="flex-1 py-2.5 rounded-xl text-sm font-medium surface-2">
            Cancel
          </button>
          <button onClick={handleReset} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-red-500 text-white">
            Reset Everything
          </button>
        </div>
      </Modal>
    </div>
  );
}
