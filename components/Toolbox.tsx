import React, { useMemo, useState } from 'react';
import { Activity, Boxes, BrainCircuit, LifeBuoy, Cloud, Code2, Database, FileCode2, Network, Search, ShieldCheck, Workflow } from 'lucide-react';
import { TOOLBOX } from '../constants';
import { SkillDepth, ToolboxGroup } from '../types';

const ICONS: Record<ToolboxGroup['icon'], React.ReactNode> = {
  cloud: <Cloud size={18} />,
  k8s: <Boxes size={18} />,
  pipeline: <Workflow size={18} />,
  iac: <FileCode2 size={18} />,
  observe: <Activity size={18} />,
  db: <Database size={18} />,
  security: <ShieldCheck size={18} />,
  network: <Network size={18} />,
  code: <Code2 size={18} />,
  ai: <BrainCircuit size={18} />,
  sre: <LifeBuoy size={18} />,
};

const DEPTHS: { id: SkillDepth; label: string; hint: string }[] = [
  { id: 'daily', label: 'In production', hint: 'I run this every week' },
  { id: 'shipped', label: 'Shipped with', hint: 'Delivered real work with it' },
  { id: 'familiar', label: 'Working knowledge', hint: 'Used it, not my main tool' },
];

const total = TOOLBOX.reduce((n, g) => n + g.skills.length, 0);

// Skills explorer: filter by area, depth and free-text search
const Toolbox: React.FC = () => {
  const [group, setGroup] = useState('all');
  const [depth, setDepth] = useState<SkillDepth | 'all'>('all');
  const [q, setQ] = useState('');

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return TOOLBOX
      .filter((g) => group === 'all' || g.id === group)
      .map((g) => ({
        ...g,
        skills: g.skills.filter((s) =>
          (depth === 'all' || s.depth === depth) &&
          (!needle || `${s.name} ${s.note ?? ''} ${g.label}`.toLowerCase().includes(needle))),
      }))
      .filter((g) => g.skills.length > 0);
  }, [group, depth, q]);

  const shown = groups.reduce((n, g) => n + g.skills.length, 0);

  return (
    <section id="toolbox" className="section">
      <div className="section-head section-head-row">
        <div>
          <p className="tag-stamp">kubectl get skills -A</p>
          <h2 className="section-title">Toolbox</h2>
          <p className="section-sub">{total} tools across {TOOLBOX.length} areas, sorted by how deep I actually go with each one.</p>
        </div>
        <label className="tb-search">
          <Search size={16} aria-hidden="true" />
          <input type="search" placeholder="grep a skill…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search skills" />
        </label>
      </div>

      <div className="tb-filters" role="group" aria-label="Filter by area">
        <button type="button" className={`chip ${group === 'all' ? 'is-on' : ''}`} aria-pressed={group === 'all'} onClick={() => setGroup('all')}>All</button>
        {TOOLBOX.map((g) => (
          <button key={g.id} type="button" className={`chip ${group === g.id ? 'is-on' : ''}`} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
            {g.label}
          </button>
        ))}
      </div>

      <div className="tb-legend" role="group" aria-label="Filter by depth">
        {DEPTHS.map((d) => (
          <button
            key={d.id}
            type="button"
            title={d.hint}
            className={`legend depth-${d.id} ${depth === d.id ? 'is-on' : ''}`}
            aria-pressed={depth === d.id}
            onClick={() => setDepth(depth === d.id ? 'all' : d.id)}
          >
            <i aria-hidden="true" /> {d.label}
          </button>
        ))}
        <span className="tb-count" aria-live="polite">{shown} shown</span>
      </div>

      {groups.length === 0 ? (
        <p className="tb-empty">No match for “{q}”. Ask Mini Christo in the corner, he might know.</p>
      ) : (
        <div className="tb-grid">
          {groups.map((g) => (
            <article key={g.id} className="tb-card">
              <h3><span className="service-icon tb-icon" aria-hidden="true">{ICONS[g.icon]}</span>{g.label}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name} className={`depth-${s.depth}`}>
                    <i aria-hidden="true" />
                    <span className="tb-name">{s.name}</span>
                    {s.note && <span className="tb-note">{s.note}</span>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Toolbox;
