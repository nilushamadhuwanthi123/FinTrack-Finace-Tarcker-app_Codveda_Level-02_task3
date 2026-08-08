import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency, formatDate } from './format.js';
import { getTotals, getCategoryBreakdown, getBudgetHealth } from './calculations.js';
import { getCategoryMeta } from '../constants/categories.js';

const EMERALD = [16, 185, 129];
const SLATE = [51, 65, 85];
const MUTED = [100, 116, 139];

export function generatePdfReport({ transactions, goals, budget, rangeLabel }) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 40;
  let y = 50;

  // Branding header
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 90, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('FinTrack', margin, 45);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text('Personal Finance & Financial Growth Report', margin, 62);
  doc.text(`Generated ${formatDate(new Date())} · Range: ${rangeLabel}`, margin, 76);

  y = 120;
  doc.setTextColor(...SLATE);

  const totals = getTotals(transactions);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Summary', margin, y);
  y += 18;

  autoTable(doc, {
    startY: y,
    theme: 'plain',
    margin: { left: margin, right: margin },
    styles: { fontSize: 10, cellPadding: 6 },
    body: [
      ['Total Income', formatCurrency(totals.income)],
      ['Total Expenses', formatCurrency(totals.expenses)],
      ['Total Savings', formatCurrency(totals.savings)],
      ['Savings Rate', `${totals.savingsRate.toFixed(1)}%`],
    ],
    columnStyles: { 0: { fontStyle: 'bold', textColor: MUTED }, 1: { halign: 'right' } },
  });

  y = doc.lastAutoTable.finalY + 24;

  if (budget?.monthlyLimit > 0) {
    const health = getBudgetHealth((totals.expenses / budget.monthlyLimit) * 100);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Budget Status', margin, y);
    y += 18;
    autoTable(doc, {
      startY: y,
      theme: 'plain',
      margin: { left: margin, right: margin },
      styles: { fontSize: 10, cellPadding: 6 },
      body: [
        ['Monthly Budget', formatCurrency(budget.monthlyLimit)],
        ['Spent', formatCurrency(totals.expenses)],
        ['Status', health.label],
      ],
      columnStyles: { 0: { fontStyle: 'bold', textColor: MUTED }, 1: { halign: 'right' } },
    });
    y = doc.lastAutoTable.finalY + 24;
  }

  const breakdown = getCategoryBreakdown(transactions, 'expense');
  if (breakdown.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Category Spending Summary', margin, y);
    y += 10;
    autoTable(doc, {
      startY: y + 8,
      margin: { left: margin, right: margin },
      head: [['Category', 'Amount', '% of Expenses']],
      body: breakdown.map((b) => [
        b.meta.label,
        formatCurrency(b.amount),
        totals.expenses > 0 ? `${((b.amount / totals.expenses) * 100).toFixed(1)}%` : '0%',
      ]),
      headStyles: { fillColor: EMERALD, textColor: 255, fontSize: 10 },
      styles: { fontSize: 10, cellPadding: 6 },
      columnStyles: { 1: { halign: 'right' }, 2: { halign: 'right' } },
    });
    y = doc.lastAutoTable.finalY + 24;
  }

  if (goals?.length > 0) {
    if (y > 650) {
      doc.addPage();
      y = 50;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Financial Goals', margin, y);
    y += 10;
    autoTable(doc, {
      startY: y + 8,
      margin: { left: margin, right: margin },
      head: [['Goal', 'Saved', 'Target', 'Progress']],
      body: goals.map((g) => [
        g.title,
        formatCurrency(g.saved),
        formatCurrency(g.target),
        `${Math.min(100, (g.saved / g.target) * 100).toFixed(0)}%`,
      ]),
      headStyles: { fillColor: [139, 92, 246], textColor: 255, fontSize: 10 },
      styles: { fontSize: 10, cellPadding: 6 },
      columnStyles: { 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' } },
    });
    y = doc.lastAutoTable.finalY + 24;
  }

  if (transactions.length > 0) {
    if (y > 620) {
      doc.addPage();
      y = 50;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Transaction Summary', margin, y);
    y += 10;
    const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 40);
    autoTable(doc, {
      startY: y + 8,
      margin: { left: margin, right: margin },
      head: [['Date', 'Type', 'Category', 'Note', 'Amount']],
      body: sorted.map((t) => [
        formatDate(t.date),
        t.type === 'income' ? 'Income' : 'Expense',
        getCategoryMeta(t.category).label,
        t.note || '—',
        `${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}`,
      ]),
      headStyles: { fillColor: [15, 23, 42], textColor: 255, fontSize: 9 },
      styles: { fontSize: 9, cellPadding: 5 },
      columnStyles: { 4: { halign: 'right' } },
    });
    if (transactions.length > 40) {
      const finalY = doc.lastAutoTable.finalY + 14;
      doc.setFontSize(9);
      doc.setTextColor(...MUTED);
      doc.text(`Showing 40 most recent of ${transactions.length} total transactions.`, margin, finalY);
    }
  }

  doc.save('FinTrack_Report.pdf');
}
