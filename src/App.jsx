import { parseCSV } from './utils/csv';
import { useAnalysis } from './hooks/useAnalysis';
import DropZone      from './components/DropZone';
import CategoryChart from './components/CategoryChart';
import AnomalyTable  from './components/AnomalyTable';
import MemoView      from './components/MemoView';

export default function App() {
  const { run, stage, progress, label, results, error } = useAnalysis();

  async function handleFile(file) {
    try {
      const transactions = await parseCSV(file);
      if (!transactions.length) {
        throw new Error('No valid transactions found in CSV. Check column names.');
      }
      await run(transactions);
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ fontSize: 22, fontWeight: 500, marginBottom: '0.5rem' }}>
        Finance autopilot
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', fontSize: 14 }}>
        Upload a bank CSV — get a full analysis in under 60 seconds.
      </p>

      <DropZone onFile={handleFile} stage={stage} progress={progress} label={label} />

      {error && (
        <div style={{ color: 'var(--color-text-danger)', marginTop: '1rem', fontSize: 14 }}>
          {error}
        </div>
      )}

      {results && (
        <>
          <CategoryChart analysis={results.analysis} />
          <AnomalyTable  anomalies={results.analysis.anomalies} />
          <MemoView      memo={results.memo} />
        </>
      )}
    </div>
  );
}
