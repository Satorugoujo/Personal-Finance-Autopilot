import ReactMarkdown from 'react-markdown';

export default function MemoView({ memo }) {
  return (
    <div style={{
      border: '0.5px solid var(--color-border-tertiary)',
      borderRadius: 12,
      padding: '1.5rem',
      marginBottom: '2rem',
    }}>
      <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: '1rem' }}>Budget memo</h2>
      <div style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--color-text-primary)' }}>
        <ReactMarkdown
          components={{
            h2: ({ children }) => (
              <h3 style={{ fontSize: 14, fontWeight: 500, margin: '1.25rem 0 0.5rem', color: 'var(--color-text-primary)' }}>
                {children}
              </h3>
            ),
            p: ({ children }) => (
              <p style={{ margin: '0 0 0.75rem', color: 'var(--color-text-secondary)' }}>{children}</p>
            ),
            ol: ({ children }) => (
              <ol style={{ paddingLeft: '1.25rem', margin: '0.5rem 0' }}>{children}</ol>
            ),
            li: ({ children }) => (
              <li style={{ marginBottom: '0.4rem', color: 'var(--color-text-primary)' }}>{children}</li>
            ),
          }}
        >
          {memo}
        </ReactMarkdown>
      </div>
    </div>
  );
}
