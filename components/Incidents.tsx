import React, { useState } from 'react';
import { ChevronDown, Siren } from 'lucide-react';
import { INCIDENTS } from '../constants';

// Postmortem-style write-ups. One open at a time keeps the page short.
const Incidents: React.FC = () => {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="incidents" className="section">
      <div className="section-head">
        <p className="tag-stamp">postmortems</p>
        <h2 className="section-title">Incident reports</h2>
        <p className="section-sub">I'm on call and write postmortems for the incidents I handle. Here are a few, in the same format: impact, detection, root cause, fix, lessons.</p>
      </div>

      <div className="inc-list">
        {INCIDENTS.map((x, i) => {
          const isOpen = open === x.id;
          return (
            <article key={x.id} id={`incident-${x.id}`} className={`inc ${isOpen ? 'is-open' : ''}`}>
              <button type="button" className="inc-head" aria-expanded={isOpen} aria-controls={`inc-body-${x.id}`} onClick={() => setOpen(isOpen ? null : x.id)}>
                <span className="inc-num" aria-hidden="true">INC-{String(i + 1).padStart(3, '0')}</span>
                <span className="inc-title">
                  <strong>{x.title}</strong>
                  <span>{x.summary}</span>
                </span>
                <ul className="tech-tags inc-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <ChevronDown className="inc-chev" size={22} aria-hidden="true" />
              </button>
              {isOpen && (
                <div id={`inc-body-${x.id}`} className="inc-body">
                  <dl>
                    <div><dt><Siren size={15} aria-hidden="true" /> Impact</dt><dd>{x.impact}</dd></div>
                    <div><dt>Detection</dt><dd>{x.detection}</dd></div>
                    <div><dt>Root cause</dt><dd>{x.rootCause}</dd></div>
                  </dl>
                  <div className="inc-cols">
                    <div><h4>Fix</h4><ol>{x.fix.map((f) => <li key={f}>{f}</li>)}</ol></div>
                    <div><h4>Lessons</h4><ul>{x.lessons.map((l) => <li key={l}>{l}</li>)}</ul></div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Incidents;
