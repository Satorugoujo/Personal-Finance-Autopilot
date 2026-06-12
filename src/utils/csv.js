import Papa from 'papaparse';

export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: ({ data }) => resolve(cleanTransactions(data)),
      error: reject
    });
  });
}

function pickAmount(row) {
  // Prefer Amount; otherwise Debit (negative) then Credit (positive).
  const rawAmount = row.Amount ?? row['Withdrawal Amt'];
  if (rawAmount !== undefined && rawAmount !== null && String(rawAmount).trim() !== '') {
    return parseFloat(String(rawAmount).replace(/[^0-9.-]/g, ''));
  }
  const debit = parseFloat(String(row.Debit ?? '').replace(/[^0-9.-]/g, ''));
  if (!isNaN(debit) && debit !== 0) return -Math.abs(debit);
  const credit = parseFloat(String(row.Credit ?? '').replace(/[^0-9.-]/g, ''));
  if (!isNaN(credit) && credit !== 0) return Math.abs(credit);
  return NaN;
}

function cleanTransactions(rows) {
  return rows
    .map(row => ({
      date:        row.Date        || row.date        || row['Transaction Date'] || row['Txn Date'],
      description: row.Description || row.Narration   || row.Merchant           || row['Transaction Details'],
      amount:      pickAmount(row),
      type:        row.Type || (pickAmount(row) < 0 ? 'debit' : 'credit')
    }))
    .filter(t => t.date && !isNaN(t.amount) && t.description && t.amount !== 0)
    .slice(0, 1500); // cost guard: 1500 rows covers ~12 months comfortably
}
