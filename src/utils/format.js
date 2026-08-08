export function formatCurrency(amount, { signed = false } = {}) {
  const value = Number.isFinite(amount) ? amount : 0;
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(Math.abs(value));

  if (!signed) return formatted;
  if (value > 0) return `+${formatted}`;
  if (value < 0) return `-${formatted}`;
  return formatted;
}

export function formatCompact(amount) {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount || 0);
}

export function formatDate(isoDate, opts = {}) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...opts,
  }).format(date);
}

export function formatMonthLabel(isoDate) {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: '2-digit' }).format(date);
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function isSameDay(a, b) {
  return new Date(a).toDateString() === new Date(b).toDateString();
}

export function isSameMonth(a, b) {
  const dA = new Date(a);
  const dB = new Date(b);
  return dA.getFullYear() === dB.getFullYear() && dA.getMonth() === dB.getMonth();
}

export function isSameYear(a, b) {
  return new Date(a).getFullYear() === new Date(b).getFullYear();
}

export function startOfWeek(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday start
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}
