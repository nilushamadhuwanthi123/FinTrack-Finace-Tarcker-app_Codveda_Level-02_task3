import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { STORAGE_KEYS } from '../utils/storage.js';
import { ACHIEVEMENT_DEFS } from '../constants/achievements.js';
import {
  getTotals,
  calculateStreak,
  getCurrentMonthTransactions,
  getPreviousMonthTransactions,
} from '../utils/calculations.js';

const AppContext = createContext(null);

let idCounter = 0;
function makeId() {
  idCounter += 1;
  return `${Date.now()}-${idCounter}-${Math.random().toString(36).slice(2, 7)}`;
}

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useLocalStorage(STORAGE_KEYS.TRANSACTIONS, []);
  const [goals, setGoals] = useLocalStorage(STORAGE_KEYS.GOALS, []);
  const [budget, setBudgetState] = useLocalStorage(STORAGE_KEYS.BUDGET, { monthlyLimit: 1500 });
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, 'light');
  const [unlockedAchievements, setUnlockedAchievements] = useLocalStorage(STORAGE_KEYS.ACHIEVEMENTS, []);
  const [toasts, setToasts] = useState([]);
  const [celebrateGoalId, setCelebrateGoalId] = useState(null);

  // ---- Theme ----
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  // ---- Toasts ----
  const showToast = useCallback((message, variant = 'default') => {
    const id = makeId();
    setToasts((prev) => [...prev, { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ---- Transactions ----
  const addTransaction = useCallback((data) => {
    const tx = { id: makeId(), createdAt: new Date().toISOString(), ...data };
    setTransactions((prev) => [tx, ...prev]);
    showToast(`${data.type === 'income' ? 'Income' : 'Expense'} added`, 'success');
    return tx;
  }, [setTransactions, showToast]);

  const updateTransaction = useCallback((id, data) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
    showToast('Transaction updated', 'success');
  }, [setTransactions, showToast]);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast('Transaction deleted', 'default');
  }, [setTransactions, showToast]);

  // ---- Goals ----
  const addGoal = useCallback((data) => {
    const goal = { id: makeId(), saved: 0, createdAt: new Date().toISOString(), ...data };
    setGoals((prev) => [goal, ...prev]);
    showToast('Goal created', 'success');
  }, [setGoals, showToast]);

  const updateGoal = useCallback((id, data) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...data } : g)));
  }, [setGoals]);

  const deleteGoal = useCallback((id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    showToast('Goal deleted', 'default');
  }, [setGoals, showToast]);

  const contributeToGoal = useCallback((id, amount) => {
    setGoals((prev) => prev.map((g) => {
      if (g.id !== id) return g;
      const wasComplete = g.saved >= g.target;
      const nextSaved = Math.max(0, g.saved + amount);
      const nowComplete = nextSaved >= g.target;
      if (!wasComplete && nowComplete) {
        setCelebrateGoalId(id);
        showToast(`Goal "${g.title}" completed! 🏆`, 'success');
      }
      return { ...g, saved: nextSaved };
    }));
  }, [setGoals, showToast]);

  const clearCelebration = useCallback(() => setCelebrateGoalId(null), []);

  // ---- Budget ----
  const setBudget = useCallback((monthlyLimit) => {
    setBudgetState({ monthlyLimit });
    showToast('Budget updated', 'success');
  }, [setBudgetState, showToast]);

  // ---- Derived stats ----
  const totals = useMemo(() => getTotals(transactions), [transactions]);
  const streak = useMemo(() => calculateStreak(transactions), [transactions]);

  const savingsImprovedThisMonth = useMemo(() => {
    const curr = getTotals(getCurrentMonthTransactions(transactions));
    const prevTx = getPreviousMonthTransactions(transactions);
    if (prevTx.length === 0) return false;
    const prev = getTotals(prevTx);
    return curr.savings > prev.savings;
  }, [transactions]);

  const hasPositiveSavingsMonth = useMemo(() => {
    const months = new Map();
    for (const t of transactions) {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      const entry = months.get(key) || { income: 0, expenses: 0 };
      if (t.type === 'income') entry.income += t.amount; else entry.expenses += t.amount;
      months.set(key, entry);
    }
    return [...months.values()].some((m) => m.income > m.expenses);
  }, [transactions]);

  const completedGoalCount = useMemo(
    () => goals.filter((g) => g.saved >= g.target).length,
    [goals]
  );

  // ---- Achievement unlocking ----
  useEffect(() => {
    const stats = {
      transactionCount: transactions.length,
      goalCount: goals.length,
      completedGoalCount,
      streak,
      hasPositiveSavingsMonth,
      savingsImprovedThisMonth,
    };
    const newlyUnlocked = ACHIEVEMENT_DEFS.filter(
      (def) => !unlockedAchievements.includes(def.id) && def.check(stats)
    );
    if (newlyUnlocked.length > 0) {
      setUnlockedAchievements((prev) => [...prev, ...newlyUnlocked.map((d) => d.id)]);
      newlyUnlocked.forEach((def) => showToast(`Achievement unlocked: ${def.icon} ${def.title}`, 'achievement'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transactions.length, goals.length, completedGoalCount, streak, hasPositiveSavingsMonth, savingsImprovedThisMonth]);

  const value = {
    transactions, addTransaction, updateTransaction, deleteTransaction,
    goals, addGoal, updateGoal, deleteGoal, contributeToGoal, completedGoalCount,
    celebrateGoalId, clearCelebration,
    budget, setBudget,
    theme, toggleTheme,
    unlockedAchievements,
    streak,
    totals,
    toasts, showToast, dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
