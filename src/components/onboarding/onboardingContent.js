// Content + transition config for each onboarding step.
// `transition` names a distinct motion treatment applied in Onboarding.jsx.

export const ONBOARDING_STEPS = [
  {
    id: 'welcome',
    eyebrow: 'FinTrack',
    title: 'Welcome to FinTrack 👋',
    body: 'Take control of your money. Build better financial habits, one day at a time.',
    transition: 'fadeScale',
    illustration: 'logo',
  },
  {
    id: 'track',
    eyebrow: 'Step 2',
    title: 'Track every dollar',
    body: 'Log income and expenses in seconds. See your balance update in real time, with a clear picture of where your money goes.',
    transition: 'slideLeft',
    illustration: 'track',
  },
  {
    id: 'budget',
    eyebrow: 'Step 3',
    title: 'Build a budget that sticks',
    body: 'Set a monthly limit and watch your spending progress. FinTrack tells you when to ease off before you go over.',
    transition: 'progressReveal',
    illustration: 'budget',
  },
  {
    id: 'goals',
    eyebrow: 'Step 4',
    title: 'Achieve your goals',
    body: 'Create savings goals, add to them anytime, and track progress toward the things that matter to you.',
    transition: 'cardZoom',
    illustration: 'goal',
  },
  {
    id: 'grow',
    eyebrow: 'Step 5',
    title: 'Grow financially',
    body: 'Get smart, rule-based insights on your spending, savings rate and trends — so every month you get a little sharper.',
    transition: 'fadeUp',
    illustration: 'grow',
  },
  {
    id: 'ready',
    eyebrow: "You're all set",
    title: 'Your financial journey starts today 🚀',
    body: 'Everything you add is saved right on this device — private, persistent, and ready whenever you are.',
    transition: 'finalScale',
    illustration: 'ready',
    isFinal: true,
  },
];
