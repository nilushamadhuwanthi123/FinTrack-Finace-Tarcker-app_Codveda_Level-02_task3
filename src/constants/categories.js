// Category definitions shared across the form, filters and charts.
// `icon` maps to a lucide-react icon name resolved in CategoryIcon.jsx.

export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Food & Dining', icon: 'UtensilsCrossed', color: '#F59E0B' },
  { id: 'transport', label: 'Transport', icon: 'Car', color: '#3B82F6' },
  { id: 'housing', label: 'Housing', icon: 'Home', color: '#8B5CF6' },
  { id: 'utilities', label: 'Utilities', icon: 'Zap', color: '#06B6D4' },
  { id: 'entertainment', label: 'Entertainment', icon: 'Popcorn', color: '#EC4899' },
  { id: 'health', label: 'Health', icon: 'HeartPulse', color: '#EF4444' },
  { id: 'shopping', label: 'Shopping', icon: 'ShoppingBag', color: '#F97316' },
  { id: 'education', label: 'Education', icon: 'GraduationCap', color: '#14B8A6' },
  { id: 'other', label: 'Other', icon: 'MoreHorizontal', color: '#64748B' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Salary', icon: 'Briefcase', color: '#10B981' },
  { id: 'freelance', label: 'Freelance', icon: 'Laptop', color: '#3B82F6' },
  { id: 'investment', label: 'Investment', icon: 'TrendingUp', color: '#8B5CF6' },
  { id: 'gift', label: 'Gift', icon: 'Gift', color: '#EC4899' },
  { id: 'other_income', label: 'Other', icon: 'MoreHorizontal', color: '#64748B' },
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

export function getCategoryMeta(categoryId) {
  return ALL_CATEGORIES.find((c) => c.id === categoryId) || EXPENSE_CATEGORIES.at(-1);
}
