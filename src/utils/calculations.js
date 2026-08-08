import { isSameDay, isSameMonth, isSameYear, startOfWeek } from './format.js';
import { getCategoryMeta } from '../constants/categories.js';

export function sumByType(transactions, type) {
  return transactions
    .filter((t) => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getTotals(transactions) {
  const income = sumByType(transactions, 'income');
  const expenses = sumByType(transactions, 'expense');
  return {
    income,
    expenses,
    balance: income - expenses,
    savings: income - expenses,
    savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0,
  };
}

export function filterByRange(transactions, range) {
  const now = new Date();
  return transactions.filter((t) => {
    if (range === 'today') return isSameDay(t.date, now);
    if (range === 'week') return new Date(t.date) >= startOfWeek(now);
    if (range === 'month') return isSameMonth(t.date, now);
    if (range === 'year') return isSameYear(t.date, now);
    return true;
  });
}

export function getBudgetHealth(percentUsed) {
  if (percentUsed > 100) return { level: 'over', label: 'Over Budget', emoji: '🔴' };
  if (percentUsed >= 90) return { level: 'near', label: 'Budget Nearly Reached', emoji: '🟠' };
  if (percentUsed >= 70) return { level: 'watch', label: 'Watch Spending', emoji: '🟡' };
  return { level: 'healthy', label: 'Healthy', emoji: '🟢' };
}

export function getCategoryBreakdown(transactions, type = 'expense') {
  const filtered = transactions.filter((t) => t.type === type);
  const totals = new Map();
  for (const t of filtered) {
    totals.set(t.category, (totals.get(t.category) || 0) + t.amount);
  }
  return [...totals.entries()]
    .map(([category, amount]) => ({
      category,
      amount,
      meta: getCategoryMeta(category),
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getMonthlyTrend(transactions, months = 6) {
  const now = new Date();
  const buckets = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({ year: d.getFullYear(), month: d.getMonth(), income: 0, expenses: 0, date: d });
  }
  for (const t of transactions) {
    const d = new Date(t.date);
    const bucket = buckets.find((b) => b.year === d.getFullYear() && b.month === d.getMonth());
    if (!bucket) continue;
    if (t.type === 'income') bucket.income += t.amount;
    else bucket.expenses += t.amount;
  }
  return buckets.map((b) => ({
    ...b,
    label: new Intl.DateTimeFormat('en-US', { month: 'short' }).format(b.date),
    savings: b.income - b.expenses,
  }));
}

function monthKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${d.getMonth()}`;
}

export function getPreviousMonthTransactions(transactions) {
  const now = new Date();
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  return transactions.filter((t) => monthKey(t.date) === monthKey(prev));
}

export function getCurrentMonthTransactions(transactions) {
  return transactions.filter((t) => isSameMonth(t.date, new Date()));
}

// Generates simple, explainable, rule-based insights from real data.
// No AI is involved — every message is derived from an explicit calculation.
export function generateInsights(transactions, budget) {
  const insights = [];
  const currentMonth = getCurrentMonthTransactions(transactions);
  const prevMonth = getPreviousMonthTransactions(transactions);

  if (currentMonth.length === 0) {
    return insights;
  }

  // Top spending category this month
  const breakdown = getCategoryBreakdown(currentMonth, 'expense');
  if (breakdown.length > 0) {
    const top = breakdown[0];
    insights.push({
      id: 'top-category',
      icon: '💡',
      text: `You spent most on ${top.meta.label} this month.`,
    });
  }

  // Month-over-month spending change
  const currExpenses = sumByType(currentMonth, 'expense');
  const prevExpenses = sumByType(prevMonth, 'expense');
  if (prevExpenses > 0) {
    const change = ((currExpenses - prevExpenses) / prevExpenses) * 100;
    if (Math.abs(change) >= 5) {
      insights.push({
        id: 'expense-change',
        icon: change > 0 ? '📈' : '📉',
        text: `Your spending ${change > 0 ? 'increased' : 'decreased'} by ${Math.abs(change).toFixed(0)}% compared with last month.`,
      });
    }
  }

  // Savings comparison
  const currTotals = getTotals(currentMonth);
  const prevTotals = getTotals(prevMonth);
  if (prevMonth.length > 0 && currTotals.savings > prevTotals.savings) {
    insights.push({
      id: 'savings-improved',
      icon: '🎉',
      text: 'You saved more this month than last month.',
    });
  }

  // Budget status
  if (budget?.monthlyLimit > 0) {
    const percentUsed = (currExpenses / budget.monthlyLimit) * 100;
    if (percentUsed <= 100) {
      insights.push({
        id: 'budget-ok',
        icon: '💰',
        text: 'You are within your monthly budget.',
      });
    } else {
      insights.push({
        id: 'budget-exceeded',
        icon: '⚠️',
        text: `You are ${(percentUsed - 100).toFixed(0)}% over your monthly budget.`,
      });
    }
  }

  // Category spike vs. its own historical average
  const historical = transactions.filter(
    (t) => t.type === 'expense' && monthKey(t.date) !== monthKey(new Date())
  );
  for (const { category, amount, meta } of breakdown) {
    const pastForCategory = historical.filter((t) => t.category === category);
    if (pastForCategory.length === 0) continue;
    const monthsSeen = new Set(pastForCategory.map((t) => monthKey(t.date))).size || 1;
    const avg = pastForCategory.reduce((s, t) => s + t.amount, 0) / monthsSeen;
    if (avg > 0 && amount > avg * 1.3) {
      insights.push({
        id: `spike-${category}`,
        icon: '⚠️',
        text: `Your ${meta.label} spending is higher than usual.`,
      });
      break; // one spike callout is enough to avoid noise
    }
  }

  return insights.slice(0, 5);
}

export function calculateStreak(transactions) {
  // Counts consecutive days (ending today or yesterday) that contain at
  // least one transaction where income exceeds expenses for that day.
  const dayTotals = new Map();
  for (const t of transactions) {
    const key = new Date(t.date).toDateString();
    const entry = dayTotals.get(key) || { income: 0, expenses: 0 };
    if (t.type === 'income') entry.income += t.amount;
    else entry.expenses += t.amount;
    dayTotals.set(key, entry);
  }

  let streak = 0;
  const cursor = new Date();
  // Allow the streak to still count as "current" if today has no entry yet.
  if (!dayTotals.has(cursor.toDateString())) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const key = cursor.toDateString();
    const entry = dayTotals.get(key);
    if (entry && entry.income - entry.expenses >= 0 && (entry.income > 0 || entry.expenses > 0)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}
