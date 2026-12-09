import { EXPERIENCE, OPEN_SOURCE, PROJECTS, RESUME_DATA, TOOLBOX } from './constants';

// Answers come straight from the resume data, so this works on a static host with no API key
const TOPICS: { keys: string[]; answer: () => string }[] = [
  {
    keys: ['sre', 'site reliability', 'reliability', 'incident', 'outage', 'on-call', 'oncall', 'on call', 'pager', 'postmortem', 'post-mortem', 'uptime', 'recovery', 'disaster'],
    answer: () => {
      const sre = TOOLBOX.find((g) => g.id === 'sre')!;
      return "Yes, a lot of my DevOps work is site reliability. My title is DevOps Engineer; the work looks like this:\n" + sre.skills.map((s) => `• ${s.name}${s.note ? `: ${s.note}` : ''}`).join('\n');
    },
  },
  {
    keys: ['ai', 'llm', 'mcp', 'gpt', 'openai', 'gemini', 'agent', 'machine learning', 'ml', 'genai', 'claude'],
    answer: () => {
      const ai = TOOLBOX.find((g) => g.id === 'ai')!;
      return 'I use AI where it saves on-call time:\n' + ai.skills.map((s) => `• ${s.name}${s.note ? `: ${s.note}` : ''}`).join('\n') + '\nTry `diagnose payments-api` in the terminal for a demo.';
    },
  },
  {
    keys: ['hire', 'open', 'available', 'job', 'role', 'looking', 'opportunit'],
    answer: () => `Yes, I'm open to DevOps, SRE and cloud roles. Email ${RESUME_DATA.email} and I'll get back to you within a day.`,
  },
  {
    keys: ['contact', 'email', 'reach', 'phone', 'call', 'linkedin', 'mail'],
    answer: () => `Email ${RESUME_DATA.email}, call ${RESUME_DATA.phone}, or find me at ${RESUME_DATA.linkedin}.`,
  },
  {
    keys: ['stack', 'skill', 'tech', 'azure', 'aws', 'cloud', 'argo', 'helm', 'know', 'aws', 'kubernetes', 'k8s', 'terraform', 'docker'],
    answer: () => TOOLBOX.map((g) => `${g.label}: ${g.skills.map((s) => s.name).join(', ')}`).join('\n'),
  },
  {
    keys: ['github', 'open source', 'side', 'kubepulse', 'repo', 'tool'],
    answer: () => 'On GitHub I build tools I wish existed:\n' + OPEN_SOURCE.map((p) => `• ${p.name}: ${p.tagline}`).join('\n') + '\nAll at github.com/christodwise',
  },
  {
    keys: ['project', 'built', 'ship', 'portfolio', 'work on'],
    answer: () => PROJECTS.map((p) => `${p.emoji} ${p.title}`).join('\n') + '\nPlus open-source tools like KubePulse. Scroll to Projects for details.',
  },
  {
    keys: ['experience', 'work', 'company', 'current', 'dwise', 'lifetrenz', 'healthcare', 'career', 'years'],
    answer: () =>
      `Right now I'm a ${EXPERIENCE[0].role} at ${EXPERIENCE[0].company} (since ${EXPERIENCE[0].period.split(' ')[0]}). Before that: ` +
      EXPERIENCE.slice(1).map((e) => `${e.role} at ${e.company}`).join(', ') + '.',
  },
  {
    keys: ['cert', 'course', 'education', 'degree', 'study', 'college', 'ccna', 'resume', 'cv'],
    answer: () => `${RESUME_DATA.education}. Courses: ${RESUME_DATA.courses.join(', ')}. Full resume: christodwise.github.io/my-devops-portfolio/Christo-Jimmy-DevOps-Resume.pdf`,
  },
  {
    keys: ['where', 'location', 'based', 'live', 'bangalore', 'remote'],
    answer: () => `I'm based in ${RESUME_DATA.location}.`,
  },
  {
    keys: ['hi', 'hello', 'hey', 'yo', 'sup'],
    answer: () => "hey! 👋 ask me about my stack, projects, experience, or whether I'm open to work.",
  },
];



const DEPTH_TEXT = { daily: 'I run it in production every week', shipped: "I've shipped real work with it", familiar: 'I have working knowledge of it' };
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** "do you know kafka?" → answer about that one skill */
const skillReply = (text: string) => {
  for (const g of TOOLBOX) {
    for (const s of g.skills) {
      const words = s.name.toLowerCase().split(/[\s/()&·,+-]+/).filter((w) => w.length > 2 && !['and', 'for', 'call'].includes(w));
      if (words.some((w) => new RegExp(`\\b${esc(w)}\\b`).test(text))) {
        return `Yes, ${s.name}: ${DEPTH_TEXT[s.depth]}${s.note ? ` (${s.note})` : ''}. It sits under ${g.label} in my Toolbox.`;
      }
    }
  }
  return null;
};

export const reply = (q: string) => {
  const text = q.toLowerCase();
  if (!/\b(stack|skills?)\b/.test(text)) { const one = skillReply(text); if (one) return one; }
  const hit = TOPICS.find((t) => t.keys.some((k) => new RegExp(`\\b${k}`).test(text)));
  return hit ? hit.answer() : `I don't know that one yet. Ask the real me at ${RESUME_DATA.email}.`;
};
