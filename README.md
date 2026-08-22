# FinTrack — Personal Finance & Financial Growth Tracker

A polished, component-based React application for tracking income, expenses, budgets and
financial goals — built for **Level 2, Task 3: Introduction to Front-End Frameworks**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-fintrack-16A34A?style=for-the-badge&logo=vercel&logoColor=white)](https://fintrack-nilusha.vercel.app)

## Tech stack

- **React 19** + **Vite** — front-end framework and build tooling
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — onboarding transitions, count-up numbers, micro-interactions
- **Recharts** — spending and trend charts
- **React Router** — client-side page navigation
- **jsPDF + jspdf-autotable** — client-side PDF report generation
- **lucide-react** — icon set
- **Browser Local Storage** — all persistence (no backend, no database)

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/
│   ├── common/          # Modal, Toast, ThemeToggle, EmptyState, Logo, AnimatedNumber...
│   ├── layout/           # Sidebar, Navbar, AppLayout
│   ├── onboarding/       # Onboarding flow, per-step illustrations, progress bar
│   ├── dashboard/        # SummaryCards, BudgetProgress, SmartInsights, MotivationCard...
│   ├── transactions/     # TransactionForm, TransactionList, TransactionItem, filters
│   ├── goals/            # GoalForm, GoalCard
│   └── charts/           # SpendingChart, SavingsChart
├── pages/                # Dashboard, Transactions, Goals, Reports, Settings
├── context/              # AppContext — global state (transactions, goals, budget, theme...)
├── hooks/                # useLocalStorage
├── constants/             # categories, achievements, motivational messages
├── utils/                 # calculations, formatting, storage, PDF report generation
├── App.jsx
└── main.jsx
```

## Features

- **6-step animated onboarding** (welcome, track, budget, goals, grow, plus a final
  "ready to start" step) with a different transition per step, an animated progress
  indicator, and skip/back/next navigation. Completion is remembered in Local Storage
  and can be replayed from Settings.
- **Transactions** — add, edit, delete, search, filter by type/category, and sort,
  with animated insertion/removal.
- **Dashboard** — animated balance/income/expense figures, budget health status,
  category and trend charts, smart rule-based insights, daily motivation, savings
  streak, and an achievement grid.
- **Goals** — create savings goals, contribute funds, and see a celebration animation
  on completion.
- **Reports** — daily/weekly/monthly/yearly views plus a branded PDF export built
  entirely client-side from the data in Local Storage.
- **Light/dark mode** with a persistent, animated toggle.
- Fully responsive: sidebar navigation on desktop, a slide-out menu and bottom tab
  bar on mobile.

## Notes

- All user data (transactions, goals, budget, theme, achievements, streak) is stored
  in the browser's Local Storage under `fintrack.*` keys. Clearing site data or using
  a different browser/device starts fresh.
- Insights on the dashboard are generated from simple, explainable rules applied to
  your own data — there is no AI involved.

  FinTrack_StaticApp: 
