export default function AnomalyTable({ anomalies }) {
  if (!anomalies?.length) return null;

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: '1rem' }}>
        Flagged transactions ({anomalies.length})
      </h2>
      <div style={{
        border: '0.5px solid var(--color-border-tertiary)',
        borderRadius: 12,
        overflow: 'hidden',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--color-background-secondary)' }}>
              {['Date', 'Description', 'Amount', 'Reason'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {anomalies.map((row, i) => (
              <tr
                key={`${row.date}-${row.description}-${i}`}
                style={{
                  borderTop: '0.5px solid var(--color-border-tertiary)',
                  borderLeft: '3px solid var(--color-border-danger)',
                }}
              >
                <td style={{ padding: '10px 14px', color: 'var(--color-text-secondary)' }}>{row.date}</td>
                <td style={{ padding: '10px 14px' }}>{row.description}</td>
                <td style={{ padding: '10px 14px', fontVariantNumeric: 'tabular-nums' }}>
                  ₹{Math.abs(row.amount).toLocaleString('en-IN')}
                </td>
                <td style={{ padding: '10px 14px', color: 'var(--color-text-danger)', fontSize: 12 }}>
                  {row.reason}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
