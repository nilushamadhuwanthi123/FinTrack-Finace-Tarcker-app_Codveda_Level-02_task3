// Achievement catalog. `check` receives the app's derived stats object
// and returns true once the achievement should unlock.

export const ACHIEVEMENT_DEFS = [
  {
    id: 'first_transaction',
    icon: '🌱',
    title: 'First Transaction',
    description: 'Logged your very first transaction.',
    check: (stats) => stats.transactionCount >= 1,
  },
  {
    id: 'first_saving',
    icon: '💰',
    title: 'First Saving',
    description: 'Ended a month with more income than expenses.',
    check: (stats) => stats.hasPositiveSavingsMonth,
  },
  {
    id: 'first_goal',
    icon: '🎯',
    title: 'First Goal',
    description: 'Created your first financial goal.',
    check: (stats) => stats.goalCount >= 1,
  },
  {
    id: 'streak_7',
    icon: '🔥',
    title: '7 Day Saving Streak',
    description: 'Recorded a positive financial action 7 days in a row.',
    check: (stats) => stats.streak >= 7,
  },
  {
    id: 'goal_completed',
    icon: '🏆',
    title: 'Goal Completed',
    description: 'Reached 100% of a savings goal.',
    check: (stats) => stats.completedGoalCount >= 1,
  },
  {
    id: 'monthly_improved',
    icon: '📈',
    title: 'Monthly Savings Improved',
    description: 'Saved more this month than last month.',
    check: (stats) => stats.savingsImprovedThisMonth,
  },
];
