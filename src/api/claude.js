const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
const MODEL = 'claude-opus-4-5';

if (!API_KEY) {
  console.warn('VITE_ANTHROPIC_API_KEY is not set. Set it in .env.local before running.');
}

export async function callOpus(userPrompt, maxTokens = 1500, signal) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [{ role: 'user', content: userPrompt }]
    }),
    signal
  });

  if (!res.ok) {
    const text = await res.text();
    let msg = `API error ${res.status}`;
    try {
      const parsed = JSON.parse(text);
      msg = parsed.error?.message || msg;
    } catch {
      msg = `${msg}: ${text.slice(0, 200)}`;
    }
    throw new Error(msg);
  }

  const data = await res.json();
  return data.content[0].text;
}

export async function callOpusJSON(userPrompt, maxTokens = 1500, retries = 1, signal) {
  const raw = await callOpus(userPrompt, maxTokens, signal);
  try {
    // Strip any accidental markdown fences Opus might add
    const cleaned = raw
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();
    return JSON.parse(cleaned);
  } catch (e) {
    if (retries > 0) {
      // Ask Opus to fix its own JSON
      const fixPrompt = `The following is invalid JSON. Fix it so it parses correctly. Return ONLY the corrected JSON, nothing else.\n\n${raw}`;
      return callOpusJSON(fixPrompt, maxTokens, retries - 1, signal);
    }
    throw new Error(`JSON parse failed after retries: ${e.message}`);
  }
}
