import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Command, Download, Github, Hash, Mail, Search } from 'lucide-react';
import { OPEN_SOURCE, RESUME_DATA } from '../constants';

interface Item { id: string; label: string; hint: string; icon: React.ReactNode; run: () => void }

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const open = (url: string) => window.open(url, '_blank', 'noopener');

const SECTIONS: [string, string][] = [
  ['home', 'Home'], ['about', 'About'], ['services', 'What I do'], ['toolbox', 'Toolbox: all skills'],
  ['pipeline', 'How I ship'], ['terminal', 'Terminal: try commands'], ['experience', 'Experience'], ['incidents', 'Incident reports (postmortems)'], ['projects', 'Projects'], ['contact', 'Contact'],
];

// ⌘K / Ctrl+K quick jump to any section, repo or action
const CommandPalette: React.FC<{ open: boolean; onClose: () => void }> = ({ open: isOpen, onClose }) => {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const items = useMemo<Item[]>(() => [
    ...SECTIONS.map(([id, label]) => ({ id: `s-${id}`, label, hint: 'section', icon: <Hash size={16} />, run: () => go(id) })),
    ...OPEN_SOURCE.map((p) => ({ id: `r-${p.name}`, label: p.name, hint: 'open repo', icon: <Github size={16} />, run: () => open(p.repo) })),
    { id: 'a-resume', label: 'Download resume (PDF)', hint: 'action', icon: <Download size={16} />, run: () => { const a = document.createElement('a'); a.href = RESUME_DATA.resume; a.download = ''; a.click(); } },
    { id: 'a-email', label: `Email ${RESUME_DATA.email}`, hint: 'action', icon: <Mail size={16} />, run: () => { window.location.href = `mailto:${RESUME_DATA.email}`; } },
    { id: 'a-github', label: 'All repos on GitHub', hint: 'link', icon: <Github size={16} />, run: () => open(`https://${RESUME_DATA.github}`) },
  ], []);

  const results = useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? items.filter((i) => `${i.label} ${i.hint} ${i.id}`.toLowerCase().includes(n)) : items;
  }, [q, items]);

  useEffect(() => { if (isOpen) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 0); } }, [isOpen]);
  useEffect(() => setSel(0), [q]);

  if (!isOpen) return null;

  const choose = (i: Item | undefined) => { if (!i) return; onClose(); i.run(); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(results[sel]); }
    else if (e.key === 'Escape') onClose();
  };

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Jump to" onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}>
        <label className="palette-input">
          <Search size={18} aria-hidden="true" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to a section, repo or action…" aria-label="Search" />
          <kbd>esc</kbd>
        </label>
        <ul className="palette-list" role="listbox">
          {results.length === 0 && <li className="palette-empty">Nothing found</li>}
          {results.map((r, i) => (
            <li key={r.id} role="option" aria-selected={i === sel}>
              <button type="button" className={i === sel ? 'is-sel' : ''} onMouseEnter={() => setSel(i)} onClick={() => choose(r)}>
                <span className="palette-icon" aria-hidden="true">{r.icon}</span>
                <span className="palette-label">{r.label}</span>
                <span className="palette-hint">{r.hint}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <p className="palette-foot"><Command size={12} aria-hidden="true" /> K anywhere to open · ↑↓ to move · ↵ to go</p>
      </div>
    </div>
  );
};

export default CommandPalette;
