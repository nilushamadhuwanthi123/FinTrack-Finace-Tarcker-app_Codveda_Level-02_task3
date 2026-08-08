// Centralized Local Storage keys + safe read/write helpers.
// Keeping keys in one place avoids typos across the app.

export const STORAGE_KEYS = {
  TRANSACTIONS: 'fintrack.transactions',
  GOALS: 'fintrack.goals',
  BUDGET: 'fintrack.budget',
  THEME: 'fintrack.theme',
  ACHIEVEMENTS: 'fintrack.achievements',
  STREAK: 'fintrack.streak',
  ONBOARDING_DONE: 'fintrack.onboardingComplete',
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`FinTrack: failed to read "${key}" from Local Storage`, err);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`FinTrack: failed to write "${key}" to Local Storage`, err);
    return false;
  }
}
