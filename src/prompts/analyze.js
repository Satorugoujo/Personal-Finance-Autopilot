export const analysisPrompt = (categorizedJSON) => `
You are a personal CFO reviewing a full year of transactions.

CATEGORIZED DATA (each item already includes id matching the original transaction index, plus category, subcategory, merchant_clean, is_recurring, confidence — amounts are referenced by id in the original list above):
${JSON.stringify(categorizedJSON)}

Respond ONLY with valid JSON matching this exact shape — no preamble, no fences:
{
  "monthly_totals": {
    "YYYY-MM": { "income": 0, "expenses": 0, "net": 0 }
  },
  "category_totals": {
    "<category>": { "total": 0, "pct_of_spend": 0, "month_avg": 0, "transaction_count": 0 }
  },
  "positive_trends": ["string", "string", "string"],
  "risk_patterns": ["string", "string", "string"],
  "anomalies": [
    { "date": "", "description": "", "amount": 0, "category": "", "reason": "" }
  ],
  "recurring_subscriptions": [
    { "merchant": "", "monthly_amount": 0, "category": "" }
  ],
  "recurring_total_monthly": 0,
  "largest_single_expense": { "date": "", "description": "", "amount": 0, "category": "" },
  "savings_rate_pct": 0,
  "avg_monthly_income": 0,
  "avg_monthly_spend": 0
}

ANOMALY DETECTION RULES — flag a transaction if ANY of these apply:
1. Amount is more than 3× the category's monthly average
2. Same merchant charged within 7 days of a previous charge (possible duplicate)
3. Charge in an uncommon category (healthcare, legal, emergency repairs) above ₹5000
4. Large round-number transfer (multiple of ₹10000) with no clear counterpart income

For positive_trends and risk_patterns: be specific and cite actual numbers. No generic observations.
`;
