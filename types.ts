export interface Experience {
  id: string;
  version: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
}

export interface Project {
  id: string;
  title: string;
  emoji: string;
  techStack: string[];
  description: string;
  subtitle: string;
  terminal: string[];
}

export interface SkillCategory {
  category: string;
  color: 'pink' | 'blue' | 'sun' | 'mint' | 'lilac';
  skills: string[];
}

export interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
}

export interface OpenSourceProject {
  name: string;
  repo: string;
  tagline: string;
  description: string;
  tags: string[];
  image?: string;
  /** Shown instead of an image */
  terminal?: string[];
}

export interface Service {
  icon: 'pipeline' | 'k8s' | 'iac' | 'observe' | 'db' | 'security' | 'ai' | 'sre';
  /** Highlighted full-width card */
  featured?: boolean;
  title: string;
  text: string;
  tools: string[];
}

/** How deep the experience goes: daily = run it in production every week */
export type SkillDepth = 'daily' | 'shipped' | 'familiar';

export interface ToolboxGroup {
  id: string;
  label: string;
  icon: Service['icon'] | 'cloud' | 'code' | 'network';
  skills: { name: string; depth: SkillDepth; note?: string }[];
}

export interface PipelineStage {
  id: string;
  label: string;
  tool: string;
  log: string[];
}

/** A short postmortem-style write-up */
export interface Incident {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  impact: string;
  detection: string;
  rootCause: string;
  fix: string[];
  lessons: string[];
}
