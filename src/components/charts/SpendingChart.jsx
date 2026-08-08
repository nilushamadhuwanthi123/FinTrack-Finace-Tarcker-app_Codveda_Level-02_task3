import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import EmptyState from '../common/EmptyState.jsx';
import { PieChart as PieIcon } from 'lucide-react';
import { formatCurrency } from '../../utils/format.js';

export default function SpendingChart({ breakdown }) {
  if (breakdown.length === 0) {
    return (
      <div className="surface rounded-2xl p-5 shadow-sm h-full">
        <h3 className="font-display font-semibold text-sm mb-2">Spending by Category</h3>
        <EmptyState icon={PieIcon} title="No expenses yet" message="Add an expense to see your category breakdown." />
      </div>
    );
  }

  const data = breakdown.map((b) => ({ name: b.meta.label, value: b.amount, color: b.meta.color }));

  return (
    <div className="surface rounded-2xl p-5 shadow-sm h-full">
      <h3 className="font-display font-semibold text-sm mb-2">Spending by Category</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)', fontSize: 13 }}
            />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              iconType="circle"
              wrapperStyle={{ fontSize: 12, lineHeight: '20px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
