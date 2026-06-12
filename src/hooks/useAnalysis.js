import { useState, useEffect, useRef } from 'react';
import { callOpusJSON, callOpus } from '../api/claude';
import { categorizationPrompt } from '../prompts/categorize';
import { analysisPrompt } from '../prompts/analyze';
import { memoPrompt } from '../prompts/memo';

const STAGES = {
  idle:          { label: 'Ready',              pct: 0   },
  categorizing:  { label: 'Categorizing...',    pct: 15  },
  cat_done:      { label: 'Categorized',        pct: 40  },
  analyzing:     { label: 'Analyzing...',       pct: 50  },
  analysis_done: { label: 'Analysis complete',  pct: 75  },
  writing:       { label: 'Writing memo...',    pct: 80  },
  done:          { label: 'Done',               pct: 100 },
};

export function useAnalysis() {
  const [stage, setStage] = useState('idle');
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const mounted = useRef(true);
  const controllerRef = useRef(null);

  useEffect(() => () => {
    mounted.current = false;
    controllerRef.current?.abort();
  }, []);

  const safeSet = (fn, val) => { if (mounted.current) fn(val); };

  async function run(transactions) {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const { signal } = controller;

    safeSet(setError, null);
    safeSet(setResults, null);

    try {
      // ── Call 1: Categorize ──────────────────────────────
      safeSet(setStage, 'categorizing');
      const categorized = await callOpusJSON(
        categorizationPrompt(transactions),
        4000,
        1,
        signal
      );
      safeSet(setStage, 'cat_done');

      // ── Call 2: Analyze ─────────────────────────────────
      safeSet(setStage, 'analyzing');
      const analysis = await callOpusJSON(
        analysisPrompt(categorized),
        2000,
        1,
        signal
      );
      safeSet(setStage, 'analysis_done');

      // ── Call 3: Write memo ───────────────────────────────
      safeSet(setStage, 'writing');
      const memo = await callOpus(memoPrompt(analysis), 800, signal);
      safeSet(setStage, 'done');

      safeSet(setResults, { categorized, analysis, memo });
    } catch (e) {
      if (e.name === 'AbortError') return;
      safeSet(setError, e.message);
      safeSet(setStage, 'idle');
    }
  }

  return {
    run,
    stage,
    progress: STAGES[stage]?.pct ?? 0,
    label:    STAGES[stage]?.label ?? '',
    results,
    error
  };
}
