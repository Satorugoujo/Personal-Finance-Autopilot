import { useRef } from 'react';

const STAGE_COLORS = {
  idle:          'var(--color-border-tertiary)',
  categorizing:  'var(--color-border-info)',
  cat_done:      'var(--color-border-info)',
  analyzing:     'var(--color-border-warning)',
  analysis_done: 'var(--color-border-warning)',
  writing:       'var(--color-border-success)',
  done:          'var(--color-border-success)',
};

function isCsv(file) {
  return !!file && file.name.toLowerCase().endsWith('.csv');
}

export default function DropZone({ onFile, stage, progress, label }) {
  const inputRef = useRef();
  const busy = stage !== 'idle' && stage !== 'done';

  function handleDrop(e) {
    e.preventDefault();
    if (busy) return;
    const file = e.dataTransfer.files[0];
    if (isCsv(file)) onFile(file);
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={e => e.preventDefault()}
      onClick={() => !busy && inputRef.current.click()}
      style={{
        border: `1px solid ${STAGE_COLORS[stage]}`,
        borderRadius: 12,
        padding: '2rem',
        textAlign: 'center',
        cursor: busy ? 'default' : 'pointer',
        marginBottom: '2rem',
        transition: 'border-color 0.3s',
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        style={{ display: 'none' }}
        onChange={e => isCsv(e.target.files[0]) && onFile(e.target.files[0])}
      />

      {stage === 'idle' || stage === 'done' ? (
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, margin: 0 }}>
          {stage === 'done' ? 'Drop another CSV to re-analyse' : 'Drop your bank CSV here, or click to browse'}
        </p>
      ) : (
        <div>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', margin: '0 0 0.75rem' }}>
            {label}
          </p>
          <div style={{ background: 'var(--color-background-secondary)', borderRadius: 4, height: 4, overflow: 'hidden' }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              background: 'var(--color-text-info)',
              transition: 'width 0.4s ease',
            }} />
          </div>
        </div>
      )}
    </div>
  );
}
