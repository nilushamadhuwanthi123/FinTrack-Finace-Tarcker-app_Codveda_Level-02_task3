import { useState } from 'react';

export default function GoalForm({ initial, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [target, setTarget] = useState(initial?.target?.toString() || '');
  const [saved, setSaved] = useState(initial?.saved?.toString() ?? '0');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const parsedTarget = parseFloat(target);
    const parsedSaved = parseFloat(saved || '0');
    if (!title.trim()) {
      setError('Give your goal a name.');
      return;
    }
    if (!target || Number.isNaN(parsedTarget) || parsedTarget <= 0) {
      setError('Enter a target amount greater than zero.');
      return;
    }
    if (Number.isNaN(parsedSaved) || parsedSaved < 0) {
      setError('Saved amount can\u2019t be negative.');
      return;
    }
    onSubmit({ title: title.trim(), target: parsedTarget, saved: parsedSaved });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div>
        <label htmlFor="goal-title" className="block text-sm font-medium mb-1.5">Goal name</label>
        <input
          id="goal-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. New Laptop"
          maxLength={40}
          className="w-full px-4 py-2.5 rounded-xl surface-2 text-sm outline-none focus:ring-2 focus:ring-violet-500/50"
        />
      </div>

      <div>
        <label htmlFor="goal-target" className="block text-sm font-medium mb-1.5">Target amount</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono-num">$</span>
          <input
            id="goal-target"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="1500.00"
            className="w-full pl-7 pr-4 py-2.5 rounded-xl surface-2 font-mono-num text-base outline-none focus:ring-2 focus:ring-violet-500/50"
          />
        </div>
      </div>

      <div>
        <label htmlFor="goal-saved" className="block text-sm font-medium mb-1.5">Already saved <span className="text-slate-400 font-normal">(optional)</span></label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono-num">$</span>
          <input
            id="goal-saved"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            value={saved}
            onChange={(e) => setSaved(e.target.value)}
            placeholder="0.00"
            className="w-full pl-7 pr-4 py-2.5 rounded-xl surface-2 font-mono-num text-base outline-none focus:ring-2 focus:ring-violet-500/50"
          />
        </div>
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
          className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-violet-500 to-emerald-500 text-white shadow-md shadow-violet-500/20"
        >
          {initial ? 'Save Changes' : 'Create Goal'}
        </button>
      </div>
    </form>
  );
}
