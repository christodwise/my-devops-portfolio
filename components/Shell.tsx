import React, { useEffect, useRef, useState } from 'react';
import { EXPERIENCE, INCIDENTS, OPEN_SOURCE, PROJECTS, RESUME_DATA, SERVICES, TOOLBOX } from '../constants';
import { reply } from '../brain';
import { burstConfetti } from '../hooks/confetti';
import { prefersReducedMotion } from '../hooks/useInView';

type Kind = 'cmd' | 'out' | 'dim' | 'ok' | 'warn' | 'err' | 'accent' | 'head';
interface Line { text: string; kind?: Kind }
type Out = Line[] | { stream: Line[]; delay?: number };

const L = (text: string, kind: Kind = 'out'): Line => ({ text, kind });
const pad = (s: string, n: number) => (s.length >= n ? s.slice(0, n - 1) + ' ' : s + ' '.repeat(n - s.length));
const DEPTH = { daily: '●', shipped: '◐', familiar: '○' } as const;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const FILES: Record<string, () => Line[]> = {
  'about.md': () => [L(`# ${RESUME_DATA.name}`, 'head'), L(RESUME_DATA.summary), L(''), L(`Education: ${RESUME_DATA.education}`, 'dim'), L(`Speaks: ${RESUME_DATA.languages.join(', ')}`, 'dim')],
  'contact.txt': () => [L(`email     ${RESUME_DATA.email}`), L(`phone     ${RESUME_DATA.phone}`), L(`linkedin  ${RESUME_DATA.linkedin}`), L(`github    ${RESUME_DATA.github}`), L(`location  ${RESUME_DATA.location}`)],
  'ai.md': () => [L('# AI for operations', 'head'), ...SERVICES.filter((s) => s.icon === 'ai').map((s) => L(s.text)), L(''), L('try: diagnose payments-api', 'accent')],
};
const DIRS: Record<string, string[]> = {
  '~': ['about.md', 'ai.md', 'contact.txt', 'resume.pdf', 'skills/', 'projects/', 'incidents/'],
  incidents: INCIDENTS.map((x) => `${x.id}.md`),
  skills: TOOLBOX.map((g) => `${g.id}.yaml`),
  projects: [...OPEN_SOURCE.map((p) => slug(p.name)), ...PROJECTS.map((p) => slug(p.title))],
};

const PODS = [
  ['christo-devops-0', 'Running', '0', '7y'],
  ['kubernetes-operator-7f9c', 'Running', '0', '3y'],
  ['gitops-argocd-5d2b', 'Running', '0', '3y'],
  ['terraform-runner-9a1e', 'Completed', '0', '3y'],
  ['observability-signoz-2c4f', 'Running', '0', '3y'],
  ['sre-incident-response-4e1a', 'Running', '0', '3y'],
  ['ai-diagnose-mcp-6b8d', 'Running', '0', '1y'],
  ['coffee-dispenser-1x', 'CrashLoopBackOff', '42', '7y'],
];

// The scripted KubePulse-style AI diagnosis. Read-only, like the real thing.
const diagnose = (pod: string): Out => {
  const p = pod || 'payments-api-7d9f';
  return {
    delay: 380,
    stream: [
      L(`🤖 diagnosing ${p} (read-only)…`, 'accent'),
      L('  ✓ read last 300 log lines', 'dim'),
      L('  ✓ checked Deployment + last 3 rollouts', 'dim'),
      L('  ✓ compared with 2 healthy sibling pods', 'dim'),
      L('  ✓ node pressure: none · endpoints: 2/3 ready', 'dim'),
      L('  ✓ PostgreSQL: 0 blocking sessions', 'dim'),
      L('  ✓ redacted 3 secrets + 12 query values before sending to the model', 'dim'),
      L(''),
      L('VERDICT   OOMKilled: heap limit below what the new release needs', 'warn'),
      L('EVIDENCE  rollout v2.14.0 → 3 restarts in 9m · "java.lang.OutOfMemoryError: Java heap space"'),
      L('IMPACT    1 of 3 replicas flapping, p95 latency +40%'),
      L('FIX       raise memory limit 512Mi → 768Mi, or set -XX:MaxRAMPercentage=75', 'ok'),
      L(''),
      L('This is a demo of KubePulse’s AI diagnosis → github.com/christodwise/KubePulse', 'dim'),
    ],
  };
};

const incidentLines = (id: string): Line[] => {
  const x = INCIDENTS.find((i) => i.id === id)!;
  return [
    L(`# ${x.title}`, 'head'), L(x.summary, 'dim'), L(''),
    L('IMPACT', 'warn'), L(x.impact), L('DETECTION', 'accent'), L(x.detection), L('ROOT CAUSE', 'err'), L(x.rootCause),
    L('FIX', 'ok'), ...x.fix.map((f, i) => L(`  ${i + 1}. ${f}`)), L('LESSONS', 'head'), ...x.lessons.map((l) => L(`  • ${l}`)),
  ];
};

const COMMANDS: Record<string, { help: string; run: (args: string[], ctx: Ctx) => Out }> = {
  help: { help: 'list commands', run: () => [
    L('profile    whoami · neofetch · cat about.md · git log · skills [area] · projects · open <name>', 'out'),
    L('infra      kubectl get pods|nodes · kubectl logs christo · helm list · terraform plan · docker ps', 'out'),
    L('ai         diagnose <pod> · ask <question> · cat ai.md', 'accent'),
    L('sre        incidents · cat incidents/<name>.md · skills sre', 'out'),
    L('shell      ls · cd · pwd · history · clear · date · echo · sudo hire christo', 'out'),
    L('tips       Tab completes · ↑↓ history · Ctrl+L clears · Ctrl+C cancels', 'dim'),
  ] },
  whoami: { help: 'who is this', run: () => [L(`${RESUME_DATA.name}, ${RESUME_DATA.title} · ${RESUME_DATA.location}`, 'head'), L(RESUME_DATA.tagline, 'accent'), L(RESUME_DATA.headline)] },
  neofetch: { help: 'system info', run: () => [
    L(`guest@${slug(RESUME_DATA.name)}`, 'head'),
    L('──────────────────────────'),
    L(`OS        ${RESUME_DATA.title} v3.0 (latest)`),
    L('SRE       on-call · incident response · postmortems · PITR · runbooks'),
    L('Uptime    7+ years in tech, 3+ in DevOps'),
    L('Clouds    Azure AKS · AWS EKS · Alibaba Cloud'),
    L('GitOps    GitLab CI · Jenkins · Helm · ArgoCD'),
    L('IaC       Terraform · Terragrunt · Ansible'),
    L('Observe   Prometheus · Grafana · Loki · SigNoz'),
    L('AI        MCP servers · LLM root-cause diagnosis', 'accent'),
    L(`Skills    ${TOOLBOX.reduce((n, g) => n + g.skills.length, 0)} across ${TOOLBOX.length} areas`),
    L('Status    open to DevOps / SRE roles ✓', 'ok'),
  ] },
  ls: { help: 'list files', run: (a, ctx) => {
    const dir = (a[0] ?? ctx.cwd).replace(/\/$/, '').replace(/^~\//, '') || '~';
    const items = DIRS[dir === '.' ? ctx.cwd : dir];
    return items ? [L(items.join('   '))] : [L(`ls: ${a[0]}: No such file or directory`, 'err')];
  } },
  cd: { help: 'change dir', run: (a, ctx) => {
    const t = (a[0] ?? '~').replace(/\/$/, '');
    if (t === '~' || t === '..' || t === '/') { ctx.setCwd('~'); return []; }
    if (DIRS[t]) { ctx.setCwd(t); return []; }
    return [L(`cd: no such directory: ${t}`, 'err')];
  } },
  pwd: { help: 'print dir', run: (_a, ctx) => [L(ctx.cwd === '~' ? '/home/guest' : `/home/guest/${ctx.cwd}`)] },
  cat: { help: 'read a file', run: (a, ctx) => {
    const f = (a[0] ?? '').replace(/^~\//, '');
    if (!f) return [L('usage: cat <file>  (try: cat about.md)', 'dim')];
    if (f === 'resume.pdf') { ctx.download(); return [L('binary file → downloading resume.pdf instead ↓', 'ok')]; }
    const yaml = f.replace(/^skills\//, '').replace(/\.yaml$/, '');
    if ((ctx.cwd === 'skills' || f.startsWith('skills/')) && TOOLBOX.some((g) => g.id === yaml)) return COMMANDS.skills.run([yaml], ctx);
    if (ctx.cwd === 'projects' || f.startsWith('projects/')) return COMMANDS.open.run([f.replace(/^projects\//, '')], ctx);
    const inc = INCIDENTS.find((x) => `${x.id}.md` === f.replace(/^incidents\//, ''));
    if (inc && (ctx.cwd === 'incidents' || f.startsWith('incidents/'))) return incidentLines(inc.id);
    return FILES[f] ? FILES[f]() : [L(`cat: ${f}: No such file or directory`, 'err')];
  } },
  skills: { help: 'skills by area', run: (a) => {
    const q = (a.join(' ') || '').toLowerCase();
    const exact = TOOLBOX.filter((g) => g.id === q || g.label.toLowerCase() === q);
    const groups = !q ? TOOLBOX : exact.length ? exact : TOOLBOX.filter((g) => g.label.toLowerCase().includes(q) || g.skills.some((s) => s.name.toLowerCase().includes(q)));
    if (!groups.length) return [L(`no skills match "${q}". areas: ${TOOLBOX.map((g) => g.id).join(', ')}`, 'err')];
    return [
      ...groups.flatMap((g) => [L(`${g.label}`, g.id === 'ai' ? 'accent' : 'head'), L('  ' + g.skills.map((s) => `${DEPTH[s.depth]} ${s.name}`).join('   '))]),
      L('● in production   ◐ shipped with   ○ working knowledge', 'dim'),
    ];
  } },
  projects: { help: 'list projects', run: () => [
    L('open source', 'head'), ...OPEN_SOURCE.map((p, i) => L(`  ${i + 1}. ${pad(p.name, 16)}${p.tagline}`)),
    L('at work', 'head'), ...PROJECTS.map((p, i) => L(`  ${OPEN_SOURCE.length + i + 1}. ${pad(p.title, 26)}${p.subtitle}`)),
    L('tip: open 1  or  open kubepulse', 'dim'),
  ] },
  open: { help: 'open a project', run: (a) => {
    const q = a.join(' ').toLowerCase();
    if (!q) return [L('usage: open <number|name>', 'dim')];
    const all = [...OPEN_SOURCE.map((p) => ({ name: p.name, desc: p.description, url: p.repo as string | undefined })), ...PROJECTS.map((p) => ({ name: p.title, desc: p.description, url: undefined }))];
    const n = Number(q);
    const hit = n ? all[n - 1] : all.find((p) => slug(p.name).includes(slug(q)));
    if (!hit) return [L(`open: no project "${q}". try: projects`, 'err')];
    if (hit.url) window.open(hit.url, '_blank', 'noopener');
    return [L(hit.name, 'head'), L(hit.desc), L(hit.url ? `→ opened ${hit.url}` : '(internal tool, no public repo)', 'dim')];
  } },
  git: { help: 'career log', run: (a) => (a[0] === 'log'
    ? EXPERIENCE.map((e, i) => L(`${i === 0 ? '* ' : '  '}v${pad(e.version, 5)} ${pad(e.period, 22)}${e.role} @ ${e.company}`, i === 0 ? 'ok' : 'out'))
    : [L('usage: git log', 'dim')]) },
  kubectl: { help: 'cluster', run: (a) => {
    const sub = a.join(' ');
    if (/^get (po|pods?)/.test(sub)) return [L(`${pad('NAME', 30)}${pad('STATUS', 18)}${pad('RESTARTS', 10)}AGE`, 'dim'), ...PODS.map(([n, s, r, age]) => L(`${pad(n, 30)}${pad(s, 18)}${pad(r, 10)}${age}`, s === 'CrashLoopBackOff' ? 'warn' : 'out')), L('tip: diagnose coffee-dispenser-1x', 'dim')];
    if (/^get (no|nodes?)/.test(sub)) return [L(`${pad('NAME', 22)}${pad('STATUS', 10)}${pad('CLOUD', 16)}ROLE`, 'dim'), L(`${pad('aks-prod-uae', 22)}${pad('Ready', 10)}${pad('Azure AKS', 16)}hospital + clinic prod`), L(`${pad('eks-uat-01', 22)}${pad('Ready', 10)}${pad('AWS EKS', 16)}UAT`), L(`${pad('ack-prod-02', 22)}${pad('Ready', 10)}${pad('Alibaba Cloud', 16)}prod + OSS backups`)];
    if (/^logs/.test(sub)) return { delay: 160, stream: ['booting christo v3.0…', 'mounted volume: 7y-of-tech', 'connected: azure, aws, alibaba', 'argocd: all apps Synced/Healthy', 'wal-g: last base backup OK', 'signoz: 0 firing alerts', 'ready to join your team ✓'].map((t, i, arr) => L(`${new Date().toISOString().slice(11, 19)} ${t}`, i === arr.length - 1 ? 'ok' : 'out')) };
    if (/^describe/.test(sub)) return [L('Name:       christo-devops-0', 'head'), L(`Location:   ${RESUME_DATA.location}`), L('Image:      devops-engineer:3.0'), L('Limits:     coffee: 4/day'), L('Events:     Normal  Promoted  QA → UAT, every release, tag-based')];
    return [L('try: kubectl get pods · kubectl get nodes · kubectl logs christo · kubectl describe pod christo', 'dim')];
  } },
  helm: { help: 'releases', run: () => [L(`${pad('NAME', 20)}${pad('NAMESPACE', 14)}${pad('REVISION', 10)}STATUS`, 'dim'), ...['kubepulse', 'signoz', 'argocd', 'ingress-nginx', 'patient-api'].map((n, i) => L(`${pad(n, 20)}${pad(i === 4 ? 'uat' : 'platform', 14)}${pad(String(12 + i * 7), 10)}deployed`))] },
  terraform: { help: 'plan', run: (a) => (a[0] === 'plan' ? { delay: 220, stream: [L('Refreshing state… (3 clouds)', 'dim'), L('  + resource "team_member" "christo" {', 'ok'), L('      role     = "DevOps Engineer"'), L('      clouds   = ["azure", "aws", "alibaba"]'), L('      oncall   = true'), L('    }', 'ok'), L('Plan: 1 to add, 0 to change, 0 to destroy.', 'head'), L('run: sudo hire christo to apply', 'dim')] } : [L('try: terraform plan', 'dim')]) },
  docker: { help: 'containers', run: () => [L(`${pad('CONTAINER', 14)}${pad('IMAGE', 26)}STATUS`, 'dim'), L(`${pad('a1b2c3', 14)}${pad('kubepulse:latest', 26)}Up 15 MiB`), L(`${pad('d4e5f6', 14)}${pad('pg-shift:latest', 26)}Up`), L(`${pad('0f9e8d', 14)}${pad('mongo-migrate:latest', 26)}Up`)] },
  diagnose: { help: 'AI root-cause demo', run: (a) => diagnose(a[0]) },
  incidents: { help: 'postmortems', run: () => [...INCIDENTS.map((x, i) => L(`INC-${String(i + 1).padStart(3, '0')}  ${pad(x.id, 20)}${x.title}`)), L('read one: cat incidents/wal-backlog.md', 'dim')] },
  ask: { help: 'ask anything', run: (a) => (a.length ? reply(a.join(' ')).split('\n').map((t) => L(t)) : [L('usage: ask <question>   e.g. ask are you open to work?', 'dim')]) },
  history: { help: 'past commands', run: (_a, ctx) => ctx.history.map((h, i) => L(`${String(i + 1).padStart(4)}  ${h}`)) },
  date: { help: 'date', run: () => [L(new Date().toString())] },
  echo: { help: 'echo', run: (a) => [L(a.join(' '))] },
  uptime: { help: 'uptime', run: () => [L('up 7 years, 3 clouds, load average: calm, calm, calm')] },
  sudo: { help: 'superuser', run: (a, ctx) => {
    if (a.join(' ').startsWith('hire')) { ctx.celebrate(); return [L('[sudo] password for guest: ********', 'dim'), L('✓ applied: christo joins your team', 'ok'), L(`→ say hi at ${RESUME_DATA.email}`, 'accent')]; }
    return [L('guest is not in the sudoers file. This incident will be reported. 🙂', 'err')];
  } },
  rm: { help: '', run: () => [L('rm: read-only file system. nice try 🙂', 'err')] },
  exit: { help: '', run: () => [L('logout… just kidding, stay a while.', 'dim')] },
  clear: { help: 'clear', run: () => [] },
};
const NAMES = Object.keys(COMMANDS).filter((n) => COMMANDS[n].help);

const lev = (a: string, b: string) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};

const ARGS: Record<string, string[]> = {
  cat: ['about.md', 'ai.md', 'contact.txt', 'resume.pdf', ...INCIDENTS.map((x) => `incidents/${x.id}.md`)],
  cd: ['skills', 'projects', 'incidents', '~'],
  ls: ['skills', 'projects'],
  skills: TOOLBOX.map((g) => g.id),
  open: DIRS.projects,
  kubectl: ['get pods', 'get nodes', 'logs christo', 'describe pod christo'],
  git: ['log'], terraform: ['plan'], sudo: ['hire christo'], diagnose: ['payments-api', 'coffee-dispenser-1x'],
};

interface Ctx { cwd: string; setCwd: (c: string) => void; history: string[]; download: () => void; celebrate: () => void }

const CHIPS = ['neofetch', 'skills ai', 'diagnose payments-api', 'kubectl get pods', 'terraform plan', 'sudo hire christo'];

const Shell: React.FC = () => {
  const [lines, setLines] = useState<Line[]>([L(`Last login: ${new Date().toDateString()} from your browser`, 'dim'), L('Welcome! Type help, or tap a command below. Tab completes.')]);
  const [input, setInput] = useState('');
  const [cwd, setCwd] = useState('~');
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const [busy, setBusy] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const inp = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight }); }, [lines]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const prompt = `guest@christo:${cwd === '~' ? '~' : `~/${cwd}`}$`;

  const run = (raw: string, focus = true) => {
    const cmd = raw.trim();
    if (busy) return;
    const echo = L(`${prompt} ${cmd}`, 'cmd');
    setInput(''); setHIdx(-1);
    if (focus) inp.current?.focus({ preventScroll: true });
    if (!cmd) { setLines((l) => [...l, echo]); return; }
    const nextHistory = [...history, cmd];
    setHistory(nextHistory);
    const [name, ...args] = cmd.split(/\s+/);
    const key = name.toLowerCase();
    if (key === 'clear') { setLines([]); return; }
    const c = COMMANDS[key];
    if (!c) {
      const best = NAMES.map((n) => [n, lev(key, n)] as const).sort((a, b) => a[1] - b[1])[0];
      setLines((l) => [...l, echo, L(`zsh: command not found: ${name}${best[1] <= 2 ? `. did you mean ${best[0]}?` : '. type help'}`, 'err')]);
      return;
    }
    const ctx: Ctx = {
      cwd, setCwd, history: nextHistory,
      download: () => { const a = document.createElement('a'); a.href = RESUME_DATA.resume; a.download = ''; a.click(); },
      celebrate: () => { const r = body.current!.getBoundingClientRect(); burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 120); },
    };
    const out = c.run(args, ctx);
    if (Array.isArray(out)) { setLines((l) => [...l, echo, ...out]); return; }
    setLines((l) => [...l, echo]);
    if (prefersReducedMotion()) { setLines((l) => [...l, ...out.stream]); return; }
    setBusy(true);
    out.stream.forEach((line, i) => timers.current.push(window.setTimeout(() => setLines((l) => [...l, line]), (i + 1) * (out.delay ?? 200))));
    timers.current.push(window.setTimeout(() => setBusy(false), (out.stream.length + 1) * (out.delay ?? 200)));
  };

  const complete = () => {
    const parts = input.split(' ');
    if (parts.length === 1) {
      const m = NAMES.filter((n) => n.startsWith(parts[0].toLowerCase()));
      if (m.length === 1) setInput(m[0] + ' ');
      else if (m.length > 1) setLines((l) => [...l, L(`${prompt} ${input}`, 'cmd'), L(m.join('   '), 'dim')]);
      return;
    }
    const rest = parts.slice(1).join(' ');
    const m = (ARGS[parts[0]] ?? []).filter((x) => x.startsWith(rest));
    if (m.length === 1) setInput(`${parts[0]} ${m[0]}`);
    else if (m.length > 1) setLines((l) => [...l, L(`${prompt} ${input}`, 'cmd'), L(m.join('   '), 'dim')]);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') { e.preventDefault(); complete(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (!history.length) return; const i = hIdx < 0 ? history.length - 1 : Math.max(0, hIdx - 1); setHIdx(i); setInput(history[i]); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (hIdx < 0) return; const i = hIdx + 1; if (i >= history.length) { setHIdx(-1); setInput(''); } else { setHIdx(i); setInput(history[i]); } }
    else if (e.ctrlKey && e.key.toLowerCase() === 'l') { e.preventDefault(); setLines([]); }
    else if (e.ctrlKey && e.key.toLowerCase() === 'c') { e.preventDefault(); setLines((l) => [...l, L(`${prompt} ${input}^C`, 'cmd')]); setInput(''); }
  };

  return (
    <section id="terminal" className="section">
      <div className="section-head">
        <p className="tag-stamp">ssh guest@christo</p>
        <h2 className="section-title">Try the terminal</h2>
        <p className="section-sub">Prefer a shell to scrolling? Explore my profile, poke a fake cluster, or watch the AI diagnose a broken pod.</p>
      </div>

      <div className="shell" onClick={() => { if (!window.getSelection()?.toString()) inp.current?.focus({ preventScroll: true }); }}>
        <div className="shell-bar"><i /><i /><i /><span>{prompt.replace(/\$$/, '')} — zsh</span></div>
        <div ref={body} className="shell-body" role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((l, i) => <p key={i} className={`sh-${l.kind ?? 'out'}`}>{l.text || ' '}</p>)}
          <form className="shell-input" onSubmit={(e) => { e.preventDefault(); run(input); }}>
            <label htmlFor="shell-in" className="sh-prompt">{prompt}</label>
            <input id="shell-in" ref={inp} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey} disabled={busy}
              autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Terminal command" placeholder={busy ? 'running…' : ''} />
          </form>
        </div>
      </div>

      <div className="shell-chips">
        {CHIPS.map((c) => <button key={c} type="button" onClick={() => run(c, false)} disabled={busy}>$ {c}</button>)}
      </div>
    </section>
  );
};

export default Shell;
