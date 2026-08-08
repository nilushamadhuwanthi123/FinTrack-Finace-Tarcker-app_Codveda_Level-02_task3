export const MOTIVATION_MESSAGES = [
  'Small savings today create bigger possibilities tomorrow. 🌱',
  'Your financial future starts with today\u2019s decisions. 💚',
  'Track it. Save it. Grow it. 🚀',
  'Every smart financial decision moves you forward.',
  'Discipline today, freedom tomorrow. 🔑',
  'A budget is telling your money where to go, on purpose. 🧭',
  'Consistency beats intensity — keep showing up. 📊',
];

export function pickDailyMessage() {
  const dayIndex = Math.floor(Date.now() / 86400000);
  return MOTIVATION_MESSAGES[dayIndex % MOTIVATION_MESSAGES.length];
}
