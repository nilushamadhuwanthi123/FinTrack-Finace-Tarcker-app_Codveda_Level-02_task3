import { useState } from 'react';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../../constants/categories.js';
import { todayIso } from '../../utils/format.js';

export default function TransactionForm({ initial, onSubmit, onCancel }) {
  const [type, setType] = useState(initial?.type || 'expense');
  const [amount, setAmount] = useState(initial?.amount?.toString() || '');
  const [category, setCategory] = useState(initial?.category || EXPENSE_CATEGORIES[0].id);
  const [note, setNote] = useState(initial?.note || '');
  const [date, setDate] = useState(initial?.date || todayIso());
  const [error, setError] = useState('');

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function handleTypeChange(nextType) {
    setType(nextType);
    const list = nextType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setCategory(list[0].id);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (!amount || Number.isNaN(parsed) || parsed <= 0) {
      setError('Enter an amount greater than zero.');
      return;
    }
    if (!date) {
      setError('Choose a date.');
      return;
    }
    onSubmit({ type, amount: parsed, category, note: note.trim(), date });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-2 gap-2 p-1 rounded-xl surface-2">
        {['expense', 'income'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => handleTypeChange(t)}
            aria-pressed={type === t}
            className={`py-2.5 rounded-lg text-sm font-medium capitalize transition-colors ${
              type === t
                ? t === 'income'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-red-500 text-white'
                : 'text-slate-500'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="tx-amount" className="block text-sm font-medium mb-1.5">Amount</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono-num">$</span>
          <input
            id="tx-amount"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full pl-7 pr-4 py-2.5 rounded-xl surface-2 font-mono-num text-base outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      </div>

      <div>
        <label htmlFor="tx-category" className="block text-sm font-medium mb-1.5">Category</label>
        <select
          id="tx-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl surface-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/50"
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="tx-date" className="block text-sm font-medium mb-1.5">Date</label>
        <input
          id="tx-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={todayIso()}
          className="w-full px-4 py-2.5 rounded-xl surface-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/50"
        />
      </div>

      <div>
        <label htmlFor="tx-note" className="block text-sm font-medium mb-1.5">Note <span className="text-slate-400 font-normal">(optional)</span></label>
        <input
          id="tx-note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What was this for?"
          maxLength={80}
          className="w-full px-4 py-2.5 rounded-xl surface-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/50"
        />
      </div>

      {error && <p className="text-sm text-red-500" role="alert">{error}</p>}

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2.5 rounded-xl text-sm font-medium surface-2 hover:opacity-80 transition-opacity"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-emerald-500 to-violet-500 text-white shadow-md shadow-emerald-500/20"
        >
          {initial ? 'Save Changes' : 'Add Transaction'}
        </button>
      </div>
    </form>
  );
}
