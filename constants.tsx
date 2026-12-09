import { Experience, Incident, OpenSourceProject, PipelineStage, Project, Service, SkillCategory, ToolboxGroup } from './types';

// Everything below comes from public/Christo-Jimmy-DevOps-Resume.pdf
export const RESUME_DATA = {
  name: "Christo Jimmy",
  title: "DevOps & SRE Engineer",
  email: "christojimmy@gmail.com",
  phone: "9061180837",
  location: "Bangalore, India",
  headline: "I run production Kubernetes, CI/CD and infrastructure as code for a healthcare SaaS platform across Azure, AWS and Alibaba Cloud.",
  summary: "DevOps engineer running production infrastructure for a healthcare SaaS platform across Azure, AWS and Alibaba Cloud, for hospital and clinic clients in the UAE and India. I own Kubernetes, CI/CD and infrastructure as code end to end, with deep hands-on experience in PostgreSQL recovery, observability, secure networking and audit readiness. I build agentic AI tooling, including an MCP server that gives AI agents live access to SigNoz telemetry, and use AI coding agents to automate routine operations.",
  tagline: "Kubernetes · Multi-Cloud (Azure, AWS) · Platform Reliability · Agentic AI",
  linkedin: "linkedin.com/in/christojimmy",
  github: "github.com/christodwise",
  education: "BCA, Bangalore University (2019, 83%)",
  courses: ["AWS Cloud Architect", "CCNA 200-301", "DevOps"],
  languages: ["English", "Hindi", "Malayalam"],
  resume: `${import.meta.env.BASE_URL}Christo-Jimmy-DevOps-Resume.pdf`,
  photo: `${import.meta.env.BASE_URL}me/christo-photo-320.webp`,
  photoSmall: `${import.meta.env.BASE_URL}me/christo-photo-160.webp`,
};

// Highlights shown in the hologram's "Impact" panel
export const STATS = [
  { value: "3 clouds", label: "Azure, AWS, Alibaba" },
  { value: "96 GB", label: "WAL backlog cleared" },
  { value: "18 / 27", label: "servers found without backups in an audit" },
] as const;

export const EXPERIENCE: Experience[] = [
  {
    id: '1',
    version: '3.0',
    company: "dWise Healthcare IT Solutions (Lifetrenz)",
    role: "DevOps Engineer",
    period: "06/2023 – Present",
    location: "Bangalore, India",
    description: [
      "Run production and UAT Kubernetes for multiple hospital and clinic clients on Azure AKS and AWS EKS, including EKS version upgrades and add-on compatibility fixes.",
      "Built end-to-end pipelines with GitLab CI, Jenkins, Helm and ArgoCD, and introduced tag-based releases so every QA-to-UAT promotion is immutable and traceable.",
      "Designed a hub-and-spoke Azure network with Application Gateway host-based routing and internal load balancing for a multi-clinic production go-live in Abu Dhabi.",
      "Recovered broken PostgreSQL streaming replication and cleared a 96 GB write-ahead-log build-up caused by an orphaned replication slot.",
      "Implemented WAL-G point-in-time recovery with documented runbooks on S3 and Azure Blob, extending to Alibaba OSS for production.",
      "Restored service in complex stateful-workload incidents: Kafka cluster ID conflicts, storage zone mismatches across Kafka, Redis, MongoDB and Loki, deprecated images, and AKS identity and quota limits.",
      "Led the migration of on-premise applications and databases to the cloud, improving scalability and disaster recovery.",
      "Automated provisioning with Terraform/Terragrunt and Ansible, and defined a region-based naming standard for new cloud regions.",
      "Shipped and supported Spring Boot, Angular, PHP and Python FastAPI services, resolving database migration and build-dependency conflicts that blocked releases.",
      "Operate monitoring on Prometheus, Grafana, Loki and SigNoz across client environments, and designed log-based alerting to reduce mean time to detect.",
      "Led ISMS/TPRM audit evidence for a client production estate, finding 18 of 27 servers without backup policies plus encryption gaps, and wrote the restoration runbooks; scoped VAPT for the SOC audit.",
      "Migrated the office firewall to OPNsense with dual WAN and segmented networks, and built an IKEv2 site-to-site VPN to a client's Azure FortiGate.",
      "Connected healthcare integration services to the Malaffi HIE over secure VPN, and set up AWS SES email delivery and SMS-gateway routing for client apps.",
      "Wrote a database risk assessment for management, using real incidents to make the case for moving PostgreSQL off Kubernetes.",
      "Built AI agent tooling for operations: an MCP server that exposes logs, traces and metrics as tools AI agents can call, so incidents can be investigated in plain language.",
      "Use AI coding agents (Claude Code) in daily DevOps work to draft and refactor Terraform, Helm, pipeline and Bash changes, with human review before anything reaches production.",
    ]
  },
  {
    id: '2',
    version: '2.0',
    company: "24-7 Intouch",
    role: "Senior Technical Support",
    period: "02/2021 – 12/2022",
    location: "Bangalore, India",
    description: [
      "Resolved complex networking, performance and crash issues for mobile gaming apps, and turned support trends into fixes with development teams.",
      "Mentored junior team members to improve resolution quality and team efficiency.",
    ]
  },
  {
    id: '3',
    version: '1.0',
    company: "24/7.ai",
    role: "Digital Interaction Advisor",
    period: "08/2019 – 02/2021",
    location: "Bangalore, India",
    description: [
      "Resolved real-time technical issues for digital banking customers and contributed to troubleshooting knowledge-base articles.",
    ]
  },
  {
    id: '4',
    version: '0.1',
    company: "SSR College of Science and Management Studies, Bangalore University",
    role: "Bachelor of Computer Applications",
    period: "2019",
    location: "Bangalore, India",
    description: [
      "Graduated with 83%, plus courses in AWS Cloud Architect, CCNA 200-301 and DevOps.",
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  { category: "Cloud", color: "blue", skills: ["Azure AKS", "AWS EKS", "Alibaba Cloud", "GCP"] },
  { category: "Containers & GitOps", color: "pink", skills: ["Kubernetes", "Docker", "Helm", "ArgoCD"] },
  { category: "CI/CD", color: "sun", skills: ["GitLab CI", "Jenkins", "Nexus", "tag-based releases"] },
  { category: "IaC", color: "mint", skills: ["Terraform", "Terragrunt", "Ansible"] },
  { category: "Observability", color: "lilac", skills: ["Prometheus", "Grafana", "Loki", "SigNoz"] },
  { category: "Reliability", color: "blue", skills: ["on-call", "incident response", "postmortems"] },
  { category: "Network & security", color: "pink", skills: ["IPsec VPN", "OPNsense", "FortiGate", "VAPT"] },
  { category: "Code", color: "sun", skills: ["Bash", "Python", "FastAPI", "SQL"] },
  { category: "AI for ops", color: "lilac", skills: ["MCP servers", "LLM root-cause diagnosis", "AI agents"] },
];

// Projects & internal tools from the resume
export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: "AI-assisted observability",
    emoji: "🤖",
    techStack: ["Python", "FastMCP", "MCP", "SigNoz", "LLMs"],
    description: "An MCP server that lets AI assistants and agents query logs, traces and metrics as tools, turning SigNoz data into live context for root-cause analysis. Plus an LLM-powered error-analysis bot that summarizes recurring failures and a natural-language chatbot for service-health questions.",
    subtitle: "MCP server on SigNoz",
    terminal: ["$ mcp call signoz.query_logs", "service: api  level: error", "→ related traces found", "summary ready"]
  },
  {
    id: 'p2',
    title: "Launchpad",
    emoji: "🚀",
    techStack: ["Web UI", "Bash"],
    description: "A self-service web app for running grouped server scripts, such as deployments, straight from the browser.",
    subtitle: "Server scripts in one click",
    terminal: ["$ launchpad run deploy-uat", "▶ group: uat-servers", "✓ deploy.sh finished", "logs streamed to browser"]
  },
  {
    id: 'p3',
    title: "Canary build dashboard",
    emoji: "📱",
    techStack: ["MERN", "Flutter", "Linux"],
    description: "One-click canary APK builds for 7 Flutter mobile apps on a headless build server, with artifact download.",
    subtitle: "7 Flutter apps, one button",
    terminal: ["$ build canary --all", "✓ 7 Flutter APKs built", "artifacts ready", "download ↓"]
  },
  {
    id: 'p4',
    title: "AI service hosting",
    emoji: "☁️",
    techStack: ["Docker", "nginx", "FastAPI", "Qwen GGUF + LoRA", "Whisper", "Azure", "AWS", "Terraform"],
    description: "Containerized a FastAPI AI service with HTTP and WebSocket traffic behind a single ingress, packaging a quantized Qwen LLM (GGUF with a LoRA adapter) and Whisper models. Evaluated Azure Container Apps, and sized and costed an AWS EC2 deployment.",
    subtitle: "FastAPI behind one ingress",
    terminal: ["$ docker compose up -d", "nginx ingress ready", "HTTP ✓  WebSocket ✓", "FastAPI service live"]
  }
];

// In tech since 08/2019, DevOps since 06/2023
export const NUMBERS = [
  { value: 7, suffix: '+', label: 'years in tech' },
  { value: 3, suffix: '+', label: 'years in DevOps' },
  { value: 3, suffix: '', label: 'clouds in production' },
  { value: 15, suffix: '+', label: 'open-source repos' },
];

export const SERVICES: Service[] = [
  {
    icon: 'ai',
    featured: true,
    title: 'AI for operations',
    text: 'I put LLMs where they save on-call time: an MCP server that lets AI assistants query SigNoz logs, traces and metrics, AI root-cause diagnosis and crash-loop analysis in KubePulse, an error-analysis bot, a chatbot that answers service-health questions in plain English, and self-hosted model serving (a quantized Qwen LLM with a LoRA adapter, plus Whisper) on FastAPI and Docker. I also use Claude Code daily for Terraform, Helm and pipeline changes, always human-reviewed. Secrets and personal data are stripped before anything reaches a model, and AI alerts are rate-limited so an outage can\'t run up the bill.',
    tools: ['MCP (FastMCP)', 'Tool-calling agents', 'Claude Code', 'Self-hosted LLMs', 'OpenAI / Gemini APIs'],
  },
  {
    icon: 'k8s',
    title: 'Kubernetes on multi-cloud',
    text: 'Production and UAT clusters on Azure AKS and AWS EKS for hospital and clinic clients, including version upgrades and add-on fixes.',
    tools: ['AKS', 'EKS', 'Helm', 'ingress-nginx'],
  },
  {
    icon: 'pipeline',
    title: 'CI/CD & GitOps',
    text: 'GitLab CI, Jenkins and ArgoCD pipelines with tag-based releases, so every QA-to-UAT promotion is immutable and traceable.',
    tools: ['GitLab CI', 'Jenkins', 'ArgoCD', 'Nexus'],
  },
  {
    icon: 'iac',
    title: 'Infrastructure as code',
    text: 'Terraform, Terragrunt and Ansible for repeatable environments, plus a region-based naming standard for new cloud regions.',
    tools: ['Terraform', 'Terragrunt', 'Ansible'],
  },
  {
    icon: 'observe',
    title: 'Observability',
    text: 'Prometheus, Grafana, Loki and SigNoz across client environments, with log-based alerting and AI-assisted troubleshooting over MCP.',
    tools: ['Prometheus', 'Grafana', 'Loki', 'SigNoz'],
  },
  {
    icon: 'sre',
    title: 'Site reliability',
    text: 'I take on-call, restore service when production breaks, write the postmortem and then remove the cause: broken PostgreSQL replication, a 96 GB WAL build-up, Kafka cluster ID conflicts, storage zone mismatches. Point-in-time recovery with WAL-G, a runbook for every restore, and alerting tuned to catch problems sooner.',
    tools: ['On-call', 'Incident response', 'Postmortems', 'WAL-G PITR', 'Runbooks', 'Alerting'],
  },
  {
    icon: 'security',
    title: 'Networking & compliance',
    text: 'Hub-and-spoke Azure networks, IPsec site-to-site VPNs, OPNsense firewalls, ISMS/TPRM audit evidence and VAPT scoping.',
    tools: ['Azure VNet', 'IPsec', 'OPNsense', 'FortiGate'],
  },
];

export const OPEN_SOURCE: OpenSourceProject[] = [
  {
    name: 'KubePulse',
    repo: 'https://github.com/christodwise/KubePulse',
    tagline: 'Know before it breaks.',
    description: 'A calm, read-only Kubernetes dashboard with a live cluster map, a NOC wallboard, Mattermost alerts and AI root-cause diagnosis. One Python file, about 15 MiB of memory, and it runs on EKS, AKS, GKE or plain Kubernetes.',
    tags: ['Python', 'Kubernetes', 'Docker', 'AI'],
    image: 'projects/kubepulse.webp',
  },
  {
    name: 'PG Analyzer',
    repo: 'https://github.com/christodwise/PG-Slow-Query-Analyzer',
    tagline: 'Find the slow queries.',
    description: 'A real-time dashboard for PostgreSQL slow queries built on pg_stat_statements, with saved connections, auto-refresh and AI optimization hints.',
    tags: ['TypeScript', 'PostgreSQL'],
    image: 'projects/pgslow.webp',
  },
  {
    name: 'PG Shift',
    repo: 'https://github.com/christodwise/PG-Shift',
    tagline: 'Drop. Dump. Restore. Done.',
    description: 'A guided PostgreSQL migration tool with preflight checks, version validation, live table stats and explicit confirmations before anything destructive.',
    tags: ['Python', 'Streamlit', 'Docker'],
    image: 'projects/pgshift.webp',
  },
  {
    name: 'Mongo-Migrate',
    repo: 'https://github.com/christodwise/Mongo-Migrate',
    tagline: 'MongoDB moves in one click.',
    description: 'Moves MongoDB data between instances with mongodump and mongorestore, live Socket.io logs and a two-step safety check before it overwrites anything.',
    tags: ['Python', 'Flask', 'MongoDB'],
    terminal: ['$ mongo-migrate --env prod', 'source → target: connected', 'mongodump ✓  mongorestore ✓', 'migration complete'],
  },
];

// Full skills explorer. depth: daily = production, every week; shipped = delivered real work with it; familiar = working knowledge
export const TOOLBOX: ToolboxGroup[] = [
  { id: 'ai', label: 'AI for ops', icon: 'ai', skills: [
    { name: 'MCP servers', depth: 'shipped', note: 'FastMCP server exposing SigNoz logs, traces, metrics to AI' },
    { name: 'AI root-cause diagnosis', depth: 'shipped', note: 'KubePulse: logs, rollouts, nodes, PG activity → verdict + fix' },
    { name: 'LLM APIs (OpenAI, Gemini)', depth: 'shipped', note: 'OpenAI-compatible chat completions, Gemini query hints' },
    { name: 'Context engineering', depth: 'shipped', note: 'gathering the right cluster evidence for the model' },
    { name: 'PII & secret redaction', depth: 'shipped', note: 'tokens, keys and query values stripped before sending' },
    { name: 'AI cost guardrails', depth: 'shipped', note: 'per-hour caps on AI alerts during outages' },
    { name: 'Ops chatbots', depth: 'shipped', note: 'error-analysis bot, natural-language service health' },
    { name: 'Tool-calling AI agents', depth: 'shipped', note: 'agents that investigate incidents through MCP tools' },
    { name: 'AI coding agents (Claude Code)', depth: 'daily', note: 'Terraform, Helm, pipeline and Bash changes, human-reviewed before prod' },
    { name: 'Self-hosted model serving', depth: 'shipped', note: 'quantized Qwen GGUF + LoRA and Whisper on FastAPI + Docker' },
    { name: 'Prompt engineering', depth: 'shipped' },
  ]},
  { id: 'sre', label: 'Site reliability', icon: 'sre', skills: [
    { name: 'On-call', depth: 'daily', note: 'first responder for production alerts' },
    { name: 'Incident response', depth: 'daily', note: 'stateful workloads: Kafka, Redis, MongoDB, Loki, PostgreSQL' },
    { name: 'Postmortems', depth: 'shipped', note: 'blameless write-ups: impact, root cause, fix, follow-ups' },
    { name: 'Root-cause analysis', depth: 'daily', note: 'from symptom to the change that caused it' },
    { name: 'Disaster recovery', depth: 'shipped', note: 'WAL-G point-in-time recovery on S3, Azure Blob, Alibaba OSS' },
    { name: 'Runbooks', depth: 'shipped', note: 'documented restore and recovery steps' },
    { name: 'Alerting & MTTD', depth: 'daily', note: 'log-based alerts across client environments' },
    { name: 'Backup audits', depth: 'shipped', note: 'found 18 of 27 servers without backup policies' },
    { name: 'Reliability risk assessment', depth: 'shipped', note: 'case for moving PostgreSQL off Kubernetes' },
    { name: 'Retention & storage cost', depth: 'shipped', note: 'S3 lifecycle rules for database backups' },
    { name: 'Cluster upgrades', depth: 'shipped', note: 'EKS version upgrades without breaking add-ons' },
  ]},
  { id: 'cloud', label: 'Cloud', icon: 'cloud', skills: [
    { name: 'Azure AKS', depth: 'daily', note: 'production + UAT clusters for hospital clients' },
    { name: 'AWS EKS', depth: 'daily', note: 'version upgrades and add-on fixes' },
    { name: 'Azure networking', depth: 'shipped', note: 'hub-and-spoke, VNet peering, Application Gateway' },
    { name: 'Azure ACR, Key Vault, Blob', depth: 'daily' },
    { name: 'AWS S3', depth: 'daily', note: 'backups, lifecycle retention' },
    { name: 'AWS EC2, ECR, RDS, VPC, ELB', depth: 'shipped' },
    { name: 'AWS IAM, Route 53, CloudWatch', depth: 'shipped' },
    { name: 'AWS Lambda, Auto Scaling', depth: 'familiar' },
    { name: 'AWS SES', depth: 'shipped', note: 'email delivery for client apps' },
    { name: 'Alibaba Cloud', depth: 'shipped', note: 'ECS, OSS backups, HBR, RAM, ActionTrail' },
    { name: 'Azure Container Apps', depth: 'familiar' },
    { name: 'GCP Compute Engine', depth: 'familiar' },
  ]},
  { id: 'k8s', label: 'Kubernetes & GitOps', icon: 'k8s', skills: [
    { name: 'Kubernetes', depth: 'daily' },
    { name: 'Docker', depth: 'daily' },
    { name: 'Helm', depth: 'daily' },
    { name: 'ArgoCD', depth: 'daily', note: 'GitOps deploys' },
    { name: 'ingress-nginx', depth: 'daily' },
    { name: 'StatefulSets & PVCs', depth: 'shipped', note: 'Kafka, Redis, MongoDB, Loki' },
    { name: 'Docker Compose', depth: 'shipped' },
  ]},
  { id: 'pipeline', label: 'CI/CD', icon: 'pipeline', skills: [
    { name: 'GitLab CI', depth: 'daily' },
    { name: 'Jenkins', depth: 'daily' },
    { name: 'Nexus', depth: 'daily', note: 'artifact + image registry' },
    { name: 'Tag-based releases', depth: 'shipped', note: 'immutable QA → UAT promotion' },
    { name: 'Production release management', depth: 'daily' },
    { name: 'Flutter APK builds', depth: 'shipped', note: '7 apps on a headless build server' },
    { name: 'GitHub Actions', depth: 'familiar' },
  ]},
  { id: 'iac', label: 'Infrastructure as code', icon: 'iac', skills: [
    { name: 'Terraform', depth: 'daily' },
    { name: 'Terragrunt', depth: 'daily' },
    { name: 'Ansible', depth: 'shipped' },
    { name: 'Naming standards', depth: 'shipped', note: 'region-based, for new cloud regions' },
  ]},
  { id: 'observe', label: 'Observability', icon: 'observe', skills: [
    { name: 'Prometheus', depth: 'daily' },
    { name: 'Grafana', depth: 'daily' },
    { name: 'Loki', depth: 'daily' },
    { name: 'SigNoz', depth: 'daily', note: 'logs, traces, metrics' },
    { name: 'Log-based alerting', depth: 'shipped' },
    { name: 'ELK Stack', depth: 'shipped' },
    { name: 'Uptime Kuma, Ntfy, Dozzle', depth: 'shipped', note: 'uptime checks, push alerts, container logs' },
    { name: 'MCP for observability', depth: 'shipped', note: 'AI assistants querying SigNoz' },
  ]},
  { id: 'db', label: 'Data & reliability', icon: 'db', skills: [
    { name: 'PostgreSQL', depth: 'daily', note: 'streaming replication, slots, WAL' },
    { name: 'WAL-G', depth: 'daily', note: 'point-in-time recovery' },
    { name: 'MongoDB', depth: 'shipped' },
    { name: 'Kafka', depth: 'shipped' },
    { name: 'MySQL', depth: 'shipped' },
    { name: 'VerneMQ (MQTT)', depth: 'shipped' },
    { name: 'Flyway, Sqitch', depth: 'shipped', note: 'database migrations' },
    { name: 'Redis', depth: 'shipped' },
    { name: 'HAProxy', depth: 'shipped' },
    { name: 'Backup & restore runbooks', depth: 'shipped' },
  ]},
  { id: 'network', label: 'Network & security', icon: 'network', skills: [
    { name: 'IPsec / IKEv2 VPN', depth: 'shipped', note: 'site-to-site to Azure FortiGate' },
    { name: 'OPNsense / pfSense', depth: 'shipped', note: 'dual WAN, segmented networks' },
    { name: 'DNS, SSL/TLS', depth: 'daily' },
    { name: 'FortiGate', depth: 'shipped' },
    { name: 'ISMS / TPRM audits', depth: 'shipped' },
    { name: 'VAPT scoping', depth: 'shipped' },
    { name: 'UAE HIE integration', depth: 'shipped', note: 'Malaffi, NABIDH' },
    { name: 'CCNA networking', depth: 'familiar' },
  ]},
  { id: 'code', label: 'Code & apps', icon: 'code', skills: [
    { name: 'Bash', depth: 'daily' },
    { name: 'Linux', depth: 'daily' },
    { name: 'Python', depth: 'shipped', note: 'KubePulse, PG Shift, Mongo-Migrate' },
    { name: 'FastAPI', depth: 'shipped' },
    { name: 'SQL', depth: 'shipped' },
    { name: 'Flask / Streamlit', depth: 'shipped' },
    { name: 'TypeScript', depth: 'familiar', note: 'PG Analyzer' },
    { name: 'Spring Boot / Angular / PHP', depth: 'familiar', note: 'deploy and support' },
    { name: 'MERN', depth: 'shipped', note: 'canary build dashboard' },
  ]},
];

// The "How I ship" pipeline: the real path a change takes at work
export const PIPELINE: PipelineStage[] = [
  { id: 'commit', label: 'Commit', tool: 'GitLab', log: ['push to release/2.14 by christo', 'MR approved, pipeline #4821 triggered'] },
  { id: 'build', label: 'Build', tool: 'GitLab CI · Jenkins', log: ['mvn package -DskipTests=false', 'docker build -t patient-api:2.14.0 .'] },
  { id: 'publish', label: 'Publish', tool: 'Nexus', log: ['pushed nexus/patient-api:2.14.0', 'artifact checksum recorded'] },
  { id: 'tag', label: 'Release tag', tool: 'tag-based release', log: ['tagged v2.14.0 (immutable)', 'QA sign-off → promote to UAT'] },
  { id: 'deploy', label: 'Deploy', tool: 'Helm · ArgoCD', log: ['argocd app sync patient-api-uat', 'rollout 3/3 pods ready'] },
  { id: 'observe', label: 'Observe', tool: 'SigNoz · Grafana', log: ['p95 latency 182ms, error rate 0.0%', 'alerts quiet, release healthy ✓'] },
];

// Incident write-ups, postmortem style. Client names and internal hostnames left out on purpose.
export const INCIDENTS: Incident[] = [
  {
    id: 'wal-backlog',
    title: 'The 96 GB WAL build-up',
    summary: 'A forgotten replication slot quietly stopped PostgreSQL from recycling its write-ahead log until the disk was nearly full.',
    tags: ['PostgreSQL', 'Replication', 'Disk'],
    impact: 'Primary database disk filling up fast, with streaming replication to the standby already broken. Left alone, the primary stops accepting writes when the disk is full.',
    detection: 'Disk usage on the primary kept climbing while data size stayed flat. The growth was all in pg_wal: 96 GB of WAL segments that should have been recycled.',
    rootCause: 'An orphaned replication slot. Its standby was gone, but the slot still pinned the oldest WAL position it needed, so PostgreSQL kept every segment from that point on.',
    fix: [
      'Confirmed the slot was inactive and its restart_lsn was far behind in pg_replication_slots',
      'Dropped the orphaned slot so PostgreSQL could recycle the retained WAL',
      'Rebuilt streaming replication to the standby from a fresh base backup',
      'Checked replication lag and disk usage until both were back to normal',
    ],
    lessons: [
      'An inactive replication slot is a disk-full incident waiting to happen; alert on slot status and retained WAL size, not only on disk %',
      'Write the restore and re-sync steps down as a runbook while they are fresh',
    ],
  },
  {
    id: 'stateful-restarts',
    title: 'Stateful pods that would not come back',
    summary: 'Kafka, Redis, MongoDB and Loki stuck after restarts: a Kafka cluster ID conflict and volumes pinned to the wrong availability zone.',
    tags: ['Kubernetes', 'Kafka', 'Storage'],
    impact: 'Core stateful services down or crash-looping after node and pod restarts, taking the applications that depend on them with them.',
    detection: 'Pods stuck in Pending or CrashLoopBackOff. Kafka logs reported an inconsistent cluster ID; other pods could not be scheduled because their volume could not attach.',
    rootCause: 'Two separate problems. Kafka found data on its volume stamped with a different cluster ID than its configuration. And persistent volumes lived in one zone while the pods were being scheduled onto nodes in another, so the disks could never attach.',
    fix: [
      'Lined Kafka’s configured cluster ID up with the data on disk (or reset it where the data was disposable) so the brokers could start',
      'Matched pod scheduling to the zone of each volume so the disks could attach again',
      'Replaced deprecated images that broke on restart',
      'Brought services back one by one and verified each before moving on',
    ],
    lessons: [
      'Stateful workloads need zone-aware storage and scheduling from day one',
      'This is part of why I wrote the case for moving PostgreSQL off Kubernetes',
    ],
  },
  {
    id: 'backup-gaps',
    title: 'Backups that were not there, and backups that never left',
    summary: 'An audit found 18 of 27 servers without backup policies. On another estate, database dumps had piled up to 650 GB with no retention at all.',
    tags: ['Backups', 'Audit', 'S3'],
    impact: 'Two sides of the same problem: production servers that could not be restored, and storage paying to keep months of dumps nobody would ever restore.',
    detection: 'An ISMS / TPRM audit of a client production estate, and a storage review of a backup bucket.',
    rootCause: 'Backups had been set up per server over time, with no single policy for what gets backed up, how it is encrypted, or how long it is kept.',
    fix: [
      'Documented every server without a backup policy, plus the encryption gaps, as audit evidence',
      'Wrote restoration runbooks so a restore is a procedure, not an improvisation',
      'Added per-folder 30-day lifecycle rules for MongoDB and PostgreSQL dumps, plus clean-up of abandoned multipart uploads',
      'Kept WAL-G backups out of age-based expiry, since only WAL-G knows which WAL a base backup still needs',
    ],
    lessons: [
      'About 540 GB freed within a week',
      'The follow-up check caught a backup job that had silently stopped: retention without monitoring can delete your last good backup',
    ],
  },
];

// Visitor stats (GoatCounter, no cookies). Put your GoatCounter code here, e.g. 'christojimmy', to turn it on.
export const ANALYTICS = { goatcounter: '' };
