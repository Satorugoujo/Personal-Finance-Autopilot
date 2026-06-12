import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CATEGORY_COLORS = {
  income:        '#1D9E75',
  housing:       '#378ADD',
  food:          '#BA7517',
  transport:     '#7F77DD',
  entertainment: '#D85A30',
  health:        '#5DCAA5',
  subscriptions: '#D4537E',
  savings:       '#639922',
  fees:          '#E24B4A',
  other:         '#888780',
};

export default function CategoryChart({ analysis }) {
  const totals = analysis?.category_totals ?? {};
  const data = Object.entries(totals)
    .filter(([cat]) => cat !== 'income')
    .map(([category, vals]) => ({ category, total: Math.round(vals?.total ?? 0) }))
    .sort((a, b) => b.total - a.total);

  if (!data.length) return null;

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: '1rem' }}>Spending by category</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical" margin={{ left: 100, right: 40, top: 0, bottom: 0 }}>
          <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
          <YAxis type="category" dataKey="category" tick={{ fontSize: 13 }} width={95} />
          <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Total']} />
          <Bar dataKey="total" radius={[0, 4, 4, 0]}>
            {data.map(entry => (
              <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category] || '#888780'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10, marginTop: '1rem' }}>
        {[
          { label: 'Avg monthly income',    value: `₹${Math.round(analysis?.avg_monthly_income ?? 0).toLocaleString('en-IN')}` },
          { label: 'Avg monthly spend',     value: `₹${Math.round(analysis?.avg_monthly_spend ?? 0).toLocaleString('en-IN')}` },
          { label: 'Savings rate',          value: `${Math.round(analysis?.savings_rate_pct ?? 0)}%` },
          { label: 'Monthly subscriptions', value: `₹${Math.round(analysis?.recurring_total_monthly ?? 0).toLocaleString('en-IN')}` },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: 'var(--color-background-secondary)', borderRadius: 8, padding: '0.75rem 1rem' }}>
            <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', margin: '0 0 4px' }}>{label}</p>
            <p style={{ fontSize: 20, fontWeight: 500, margin: 0 }}>{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
