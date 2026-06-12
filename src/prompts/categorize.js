export const CATEGORIES = [
  'income', 'housing', 'food', 'transport',
  'entertainment', 'health', 'subscriptions', 'savings', 'fees', 'other'
];

export const categorizationPrompt = (transactions) => `
You are a financial data analyst. Categorize every transaction below into this exact taxonomy:

CATEGORIES: ${CATEGORIES.join(' | ')}

RULES:
- Output ONLY valid JSON — no preamble, no explanation, no markdown fences
- For each transaction output exactly: { "id": <index>, "category": <string>, "subcategory": <string>, "merchant_clean": <string>, "is_recurring": <boolean>, "confidence": "high"|"medium"|"low" }
- subcategory examples: "rent", "groceries", "fuel", "OTT streaming", "gym", "salary", "bank charges", "insurance", "dining out"
- merchant_clean: normalize merchant name (e.g. "SWIGGY*12345" → "Swiggy", "UPI/HDFC0001" → "UPI Transfer")
- is_recurring = true if same merchant or similar amount appears 2+ times at roughly monthly intervals
- confidence = "low" only when the description is genuinely ambiguous (e.g. "UPI Transfer", "NEFT CR")
- Return a JSON array with exactly ${transactions.length} objects, in the same order as input

TRANSACTIONS (${transactions.length} rows, format: index|date|description|amount):
${transactions.map((t, i) => `${i}|${t.date}|${t.description}|${t.amount}`).join('\n')}
`;
