export const memoPrompt = (analysisJSON) => `
You are writing a personal finance brief. The reader wants plain English, not financial jargon.

Tone rules: Direct. Warm but not sycophantic. No generic savings tips ("make a budget", "track your expenses" — they just did). Write as if you know this person's actual financial situation, because you do. No product recommendations. No disclaimers. No "I noticed" or "it seems".

ANALYSIS DATA:
${JSON.stringify(analysisJSON)}

Write a 350–400 word budget memo in Markdown using this exact structure:

## What's working
2–3 sentences on genuine financial strengths. Be specific — cite actual rupee amounts and percentages from the data.

## Where money is leaking
3 specific spending patterns worth addressing. For each: one sentence naming the pattern with the number, one sentence with a concrete action (direct verb, no "consider" or "think about").

## Next month forecast
Based on the last 3 months' average income and expenses, project the likely net position.
Format: "Base case: ₹X surplus / ₹X deficit" with a ±20% range for optimistic/conservative.
Show the arithmetic inline so the reader can verify it.

## Three actions for this week
Numbered list. Each item under 15 words. Immediately actionable. Start with a verb.
`;
