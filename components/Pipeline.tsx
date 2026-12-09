import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Loader2, Play, RotateCcw } from 'lucide-react';
import { PIPELINE } from '../constants';
import { prefersReducedMotion, useInView } from '../hooks/useInView';

type State = 'idle' | 'running' | 'passed';
const STEP_MS = 1100;

// A simulated run of the real release path: commit → build → publish → tag → deploy → observe
const Pipeline: React.FC = () => {
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const [state, setState] = useState<State>('idle');
  const [step, setStep] = useState(-1);
  const [log, setLog] = useState<string[]>([]);
  const [runId, setRunId] = useState(4821);
  const timers = useRef<number[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const autoRan = useRef(false);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const run = useCallback(() => {
    clear();
    setRunId((n) => n + 1);
    setState('running');
    setStep(0);
    setLog([]);
    const ms = prefersReducedMotion() ? 120 : STEP_MS;
    const now = () => new Date().toTimeString().slice(0, 8);
    PIPELINE.forEach((stage, i) => {
      timers.current.push(window.setTimeout(() => {
        setStep(i);
        setLog((l) => [...l, `[${now()}] ▶ ${stage.label.toLowerCase()} · ${stage.tool}`, ...stage.log.map((x) => `[${now()}]   ${x}`)]);
      }, i * ms));
    });
    timers.current.push(window.setTimeout(() => { setStep(PIPELINE.length); setState('passed'); }, PIPELINE.length * ms));
  }, []);

  useEffect(() => {
    if (inView && !autoRan.current) { autoRan.current = true; run(); }
  }, [inView, run]);
  useEffect(() => clear, []);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [log]);

  return (
    <section id="pipeline" className="section">
      <div className="section-head">
        <p className="tag-stamp">how i ship</p>
        <h2 className="section-title">From commit to calm</h2>
        <p className="section-sub">The path every change takes on the platforms I run. Tagged, promoted, synced by GitOps and watched after release.</p>
      </div>

      <div ref={ref} className="pipe">
        <div className="pipe-bar">
          <span className={`pipe-status is-${state}`}>
            <i aria-hidden="true" /> pipeline #{runId} · {state === 'idle' ? 'waiting' : state}
          </span>
          <button type="button" className="cta-btn pipe-run" onClick={run} disabled={state === 'running'}>
            {state === 'passed' ? <RotateCcw size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {state === 'passed' ? 'Run again' : 'Run pipeline'}
          </button>
        </div>

        <ol className="pipe-stages">
          {PIPELINE.map((s, i) => {
            const st = step > i || state === 'passed' ? 'done' : step === i && state === 'running' ? 'active' : 'todo';
            return (
              <li key={s.id} className={`pipe-stage is-${st}`}>
                <span className="pipe-dot" aria-hidden="true">
                  {st === 'done' ? <Check size={18} /> : st === 'active' ? <Loader2 size={18} className="spin" /> : i + 1}
                </span>
                <strong>{s.label}</strong>
                <small>{s.tool}</small>
              </li>
            );
          })}
        </ol>

        <div ref={logRef} className="pipe-log" role="log" aria-live="polite" aria-label="Pipeline log">
          {log.length === 0 ? <p className="dim">$ waiting for a push…</p> : log.map((l, i) => <p key={i}>{l}</p>)}
          {state === 'passed' && <p className="ok">✓ pipeline passed in {PIPELINE.length * 41}s · deployed to UAT</p>}
        </div>
      </div>
    </section>
  );
};

export default Pipeline;
