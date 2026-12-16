export type LayerId = 'models' | 'agents' | 'compute' | 'data' | 'monitoring';

export interface LayerDef {
  id: LayerId;
  index: string;
  name: string;
  tagline: string;
  explainer: string;
  accentDot: string;
  accentBg: string;
  accentText: string;
  strokeColor: string;
}

export interface ToolSummary {
  id: string;
  name: string;
  layer: LayerId;
  shortRole: string;
  oneLiner: string;
  hasPlayableModel: boolean;
  docsUrl: string;
  lastVerified: string;
  freeTierNote: string;
  whatItIs: string;
  whatItIsNot: string;
  bestWhen: string;
  alternatives: string[];
}

export interface ToolConnection {
  id: string;
  from: string;
  to: string;
  label: string;
  setupId?: string;
}

export interface StackPreset {
  id: string;
  name: string;
  subtitle: string;
  toolIds: string[];
  setupId?: string;
}

export const LAYERS: LayerDef[] = [
  {
    id: 'models',
    index: '01',
    name: 'Models',
    tagline: 'The intelligence engines',
    explainer:
      'Foundation models generate text, code, images, or voice when you send them a prompt. You call them through an API or host open-weight models on your own GPUs.',
    accentDot: 'bg-amber-500',
    accentBg: 'bg-amber-50/70',
    accentText: 'text-amber-800',
    strokeColor: '#d97706',
  },
  {
    id: 'agents',
    index: '02',
    name: 'Agents that do work',
    tagline: 'AI teammates with tools',
    explainer:
      'Agents wrap a model inside a loop with a terminal, editor, and browser so it can plan multi-step work, test its own code, and deliver finished pull requests.',
    accentDot: 'bg-indigo-500',
    accentBg: 'bg-indigo-50/70',
    accentText: 'text-indigo-800',
    strokeColor: '#4f46e5',
  },
  {
    id: 'compute',
    index: '03',
    name: 'Places where code runs',
    tagline: 'GPUs, hosting & repos',
    explainer:
      'Once code is written, it needs a home to store versions, run Python on rented GPUs, or serve a fast website to real users around the world.',
    accentDot: 'bg-emerald-500',
    accentBg: 'bg-emerald-50/70',
    accentText: 'text-emerald-800',
    strokeColor: '#059669',
  },
  {
    id: 'data',
    index: '04',
    name: 'Data and memory',
    tagline: 'Databases & semantic search',
    explainer:
      'Models forget everything between calls. This layer stores user accounts, application records, and vector embeddings so AI can look up your real facts.',
    accentDot: 'bg-sky-500',
    accentBg: 'bg-sky-50/70',
    accentText: 'text-sky-800',
    strokeColor: '#0284c7',
  },
  {
    id: 'monitoring',
    index: '05',
    name: 'Checking and monitoring',
    tagline: 'Traces, evals & alerts',
    explainer:
      'AI outputs are probabilistic—they can drift, slow down, or hallucinate. Observability tools record every prompt, latency, cost, and quality score in production.',
    accentDot: 'bg-rose-500',
    accentBg: 'bg-rose-50/70',
    accentText: 'text-rose-800',
    strokeColor: '#e11d48',
  },
];

export const TOOLS: ToolSummary[] = [
  // Layer 1: Models
  {
    id: 'claude',
    name: 'Claude',
    layer: 'models',
    shortRole: 'Reasoning & coding LLM',
    oneLiner: 'Anthropic’s frontier language model known for careful reasoning, long documents, and clean code generation.',
    hasPlayableModel: true,
    docsUrl: 'https://docs.anthropic.com/',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Pay-per-token API (starts with $5 credit)',
    whatItIs: 'A hosted Large Language Model you call via API to reason, draft, analyze documents, or write code.',
    whatItIsNot: 'Not a database or a hosting server—it has no memory between API calls unless you send context.',
    bestWhen: 'You need reliable instruction-following, structured JSON outputs, or nuanced analysis of long text.',
    alternatives: ['GPT-4o', 'Gemini', 'Llama 3'],
  },
  {
    id: 'gpt',
    name: 'GPT-4o',
    layer: 'models',
    shortRole: 'Multimodal general LLM',
    oneLiner: 'OpenAI’s fast multimodal model handling text, images, and audio in a single API.',
    hasPlayableModel: false,
    docsUrl: 'https://platform.openai.com/docs',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Pay-per-token API',
    whatItIs: 'A general-purpose multimodal model accessible via OpenAI’s REST API and SDKs.',
    whatItIsNot: 'Not an autonomous coding environment on its own—you pair it with an agent or app.',
    bestWhen: 'You want fast multimodal vision/audio/text tasks with wide ecosystem SDK support.',
    alternatives: ['Claude', 'Gemini'],
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    layer: 'models',
    shortRole: 'Lifelike voice & audio AI',
    oneLiner: 'Ultra-realistic text-to-speech, conversational voice agents, and sound effects via API.',
    hasPlayableModel: false,
    docsUrl: 'https://elevenlabs.io/docs',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Free tier with 10k monthly characters',
    whatItIs: 'A specialized audio intelligence API for natural human speech, dubbing, and real-time voice.',
    whatItIsNot: 'Not a general text-reasoning LLM—it pairs with Claude or GPT to speak their answers aloud.',
    bestWhen: 'Your product speaks to users, narrates content, or needs low-latency voice conversations.',
    alternatives: ['OpenAI Realtime Audio', 'Cartesia'],
  },
  {
    id: 'llama',
    name: 'Llama 3',
    layer: 'models',
    shortRole: 'Open-weight model',
    oneLiner: 'Meta’s downloadable open-weight LLM that you can run privately on your own rented GPUs.',
    hasPlayableModel: false,
    docsUrl: 'https://www.llama.com/docs/',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Open weights; pay only for GPU runtime',
    whatItIs: 'Downloadable model weights you can host on serverless GPU platforms like Modal for full data control.',
    whatItIsNot: 'Not a hosted API by itself—you need compute (like Modal) to actually run it.',
    bestWhen: 'You want predictable GPU-second pricing, custom fine-tuning, or strict data privacy.',
    alternatives: ['Claude', 'GPT-4o', 'Mistral'],
  },

  // Layer 2: Agents
  {
    id: 'devin',
    name: 'Devin',
    layer: 'agents',
    shortRole: 'Autonomous AI engineer',
    oneLiner: 'An AI software engineer with its own cloud computer that plans tasks, writes code, tests it, and opens pull requests.',
    hasPlayableModel: true,
    docsUrl: 'https://docs.devin.ai/',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Paid ACU plans (no free tier)',
    whatItIs: 'An autonomous cloud agent with a full sandbox VM (shell, editor, browser) that ships complete GitHub PRs.',
    whatItIsNot: 'Not an autocomplete plugin inside your laptop editor—Devin works asynchronously on its own machine.',
    bestWhen: 'You can describe a clear outcome and acceptance criteria, and want an agent to build and verify it end to end.',
    alternatives: ['Cursor', 'Claude Code'],
  },
  {
    id: 'cursor',
    name: 'Cursor',
    layer: 'agents',
    shortRole: 'AI-native code editor',
    oneLiner: 'A desktop editor where you collaborate side-by-side with AI to edit files and run local commands.',
    hasPlayableModel: false,
    docsUrl: 'https://docs.cursor.com/',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Free Hobby tier; Pro at $20/mo',
    whatItIs: 'An interactive code editor on your computer with built-in AI chat, multi-file edits, and tab completion.',
    whatItIsNot: 'Not a cloud worker—it runs interactively while you sit at your keyboard.',
    bestWhen: 'You want tight human-in-the-loop iteration on code directly on your own laptop.',
    alternatives: ['Devin', 'Claude Code'],
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    layer: 'agents',
    shortRole: 'Terminal coding agent',
    oneLiner: 'Anthropic’s command-line agent that reads your repo, edits files, and runs tests right in your terminal.',
    hasPlayableModel: false,
    docsUrl: 'https://docs.anthropic.com/en/docs/claude-code',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Requires Claude Pro/Max or API billing',
    whatItIs: 'A terminal-based coding agent that operates directly inside your local project directory.',
    whatItIsNot: 'Not a visual web IDE or cloud hosting platform.',
    bestWhen: 'You like working in a terminal and want fast, deep refactoring with Claude.',
    alternatives: ['Devin', 'Cursor'],
  },

  // Layer 3: Compute
  {
    id: 'modal',
    name: 'Modal',
    layer: 'compute',
    shortRole: 'Serverless Python & GPUs',
    oneLiner: 'Run Python functions on cloud CPUs or GPUs in seconds, scaling to zero when nobody is calling.',
    hasPlayableModel: true,
    docsUrl: 'https://modal.com/docs',
    lastVerified: 'Dec 2026',
    freeTierNote: '$30/month free compute credits',
    whatItIs: 'A serverless cloud platform where a single Python decorator turns local code into an autoscaling GPU endpoint.',
    whatItIsNot: 'Not a frontend website host or a traditional always-on virtual server you have to patch manually.',
    bestWhen: 'You need on-demand GPUs, batch Python jobs, or AI model inference without managing Docker or Kubernetes.',
    alternatives: ['Vercel (for JS web apps)', 'AWS Lambda', 'RunPod'],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    layer: 'compute',
    shortRole: 'Instant web app hosting',
    oneLiner: 'Connect a GitHub repo and get automatic live URLs and preview links for every pull request.',
    hasPlayableModel: true,
    docsUrl: 'https://vercel.com/docs',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Generous Hobby free tier',
    whatItIs: 'A frontend and lightweight serverless platform built around Git-triggered deployments and global edge caching.',
    whatItIsNot: 'Not built for heavy Python GPU workloads—pair it with Modal for GPU compute.',
    bestWhen: 'You want to ship a React, Next.js, or Astro web app with zero server configuration.',
    alternatives: ['Netlify', 'Cloudflare Pages'],
  },
  {
    id: 'github',
    name: 'GitHub',
    layer: 'compute',
    shortRole: 'Code home & pull requests',
    oneLiner: 'The shared home for your repositories, change history, pull request reviews, and automated checks.',
    hasPlayableModel: false,
    docsUrl: 'https://docs.github.com/',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Free unlimited public & private repos',
    whatItIs: 'A Git hosting and collaboration platform connecting agents (like Devin) to deployment platforms (like Vercel).',
    whatItIsNot: 'Not an application host for dynamic backends—it stores your code and triggers deploys.',
    bestWhen: 'Always—virtually every modern AI agent and cloud host plugs directly into GitHub.',
    alternatives: ['GitLab', 'Bitbucket'],
  },

  // Layer 4: Data
  {
    id: 'supabase',
    name: 'Supabase',
    layer: 'data',
    shortRole: 'Postgres, Auth & Vectors',
    oneLiner: 'An all-in-one Postgres database with user login, file storage, and built-in vector search for AI memory.',
    hasPlayableModel: true,
    docsUrl: 'https://supabase.com/docs',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Free tier with 2 active projects (500 MB DB)',
    whatItIs: 'A hosted Postgres database with instant APIs, Row Level Security, and pgvector for semantic search.',
    whatItIsNot: 'Not an AI model—it stores the facts and embeddings your AI model queries.',
    bestWhen: 'You need one clean place for app data, user accounts, and RAG document search.',
    alternatives: ['Pinecone (vectors only)', 'Neon', 'Firebase'],
  },
  {
    id: 'pinecone',
    name: 'Pinecone',
    layer: 'data',
    shortRole: 'Dedicated vector database',
    oneLiner: 'A managed vector index built specifically to search millions of embeddings in milliseconds.',
    hasPlayableModel: false,
    docsUrl: 'https://docs.pinecone.io/',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Free Starter tier (up to 2 GB storage)',
    whatItIs: 'A serverless vector-only database optimized for high-scale semantic similarity search.',
    whatItIsNot: 'Not a relational database for users, billing, or general app tables.',
    bestWhen: 'You already have a primary database and need ultra-fast semantic search at massive scale.',
    alternatives: ['Supabase pgvector', 'Qdrant'],
  },

  // Layer 5: Monitoring
  {
    id: 'langfuse',
    name: 'Langfuse',
    layer: 'monitoring',
    shortRole: 'LLM tracing & evals',
    oneLiner: 'See every prompt, token cost, latency span, and quality evaluation inside your live AI application.',
    hasPlayableModel: true,
    docsUrl: 'https://langfuse.com/docs',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Free Hobby tier (50k observations/mo)',
    whatItIs: 'An open-source observability dashboard built specifically for inspecting multi-step LLM chains and agents.',
    whatItIsNot: 'Not a traditional server uptime monitor—it understands prompts, tokens, and hallucination evals.',
    bestWhen: 'Your AI app is live and you need to debug why an answer was slow, expensive, or wrong.',
    alternatives: ['Braintrust', 'LangSmith', 'Helicone'],
  },
  {
    id: 'sentry',
    name: 'Sentry',
    layer: 'monitoring',
    shortRole: 'Crash & error tracking',
    oneLiner: 'Catches runtime exceptions and slow pages in your web app and alerts you with the exact broken line.',
    hasPlayableModel: false,
    docsUrl: 'https://docs.sentry.io/',
    lastVerified: 'Dec 2026',
    freeTierNote: 'Free Developer tier (5k errors/mo)',
    whatItIs: 'Application error and performance monitoring for frontends and backends.',
    whatItIsNot: 'Not an LLM prompt evaluator—pair it with Langfuse so you catch both code crashes and bad AI answers.',
    bestWhen: 'You want instant alerts whenever a real user hits a crash on your deployed site.',
    alternatives: ['Datadog', 'PostHog Error Tracking'],
  },
];

export const TOOL_MAP: Record<string, ToolSummary> = Object.fromEntries(
  TOOLS.map((t) => [t.id, t])
);

export const CONNECTIONS: ToolConnection[] = [
  {
    id: 'devin-modal',
    from: 'devin',
    to: 'modal',
    label: 'Devin writes, tests & deploys GPU Python code on Modal',
    setupId: 'devin-on-modal',
  },
  {
    id: 'devin-github',
    from: 'devin',
    to: 'github',
    label: 'Devin pushes branches & opens pull requests on GitHub',
    setupId: 'devin-on-vercel',
  },
  {
    id: 'github-vercel',
    from: 'github',
    to: 'vercel',
    label: 'GitHub PRs trigger instant Vercel preview URLs',
    setupId: 'devin-on-vercel',
  },
  {
    id: 'claude-devin',
    from: 'claude',
    to: 'devin',
    label: 'Frontier reasoning models power agent planning & coding',
  },
  {
    id: 'claude-claude-code',
    from: 'claude',
    to: 'claude-code',
    label: 'Claude powers Claude Code directly in your terminal',
  },
  {
    id: 'llama-modal',
    from: 'llama',
    to: 'modal',
    label: 'Modal hosts open-weight Llama 3 on serverless GPUs',
  },
  {
    id: 'claude-supabase',
    from: 'claude',
    to: 'supabase',
    label: 'Claude answers using facts retrieved from Supabase vectors',
    setupId: 'claude-supabase-langfuse',
  },
  {
    id: 'supabase-langfuse',
    from: 'supabase',
    to: 'langfuse',
    label: 'Langfuse traces retrieval latency & groundedness scores',
    setupId: 'claude-supabase-langfuse',
  },
  {
    id: 'claude-langfuse',
    from: 'claude',
    to: 'langfuse',
    label: 'Langfuse logs every Claude prompt, token cost & eval',
    setupId: 'claude-supabase-langfuse',
  },
  {
    id: 'vercel-supabase',
    from: 'vercel',
    to: 'supabase',
    label: 'Vercel web apps read/write user data & auth in Supabase',
  },
  {
    id: 'vercel-sentry',
    from: 'vercel',
    to: 'sentry',
    label: 'Sentry captures runtime errors on live Vercel deployments',
  },
  {
    id: 'cursor-github',
    from: 'cursor',
    to: 'github',
    label: 'Cursor commits your local edits straight to GitHub',
  },
  {
    id: 'gpt-pinecone',
    from: 'gpt',
    to: 'pinecone',
    label: 'GPT-4o pairs with Pinecone for large-scale vector search',
  },
  {
    id: 'elevenlabs-vercel',
    from: 'elevenlabs',
    to: 'vercel',
    label: 'Stream ElevenLabs voice audio inside a Vercel web app',
  },
];

export const STACK_PRESETS: StackPreset[] = [
  {
    id: 'all',
    name: 'Full Landscape',
    subtitle: 'All 14 tools across 5 layers',
    toolIds: [],
  },
  {
    id: 'devin-modal',
    name: 'Devin + Modal',
    subtitle: 'AI engineer shipping GPU code',
    toolIds: ['devin', 'github', 'modal', 'llama'],
    setupId: 'devin-on-modal',
  },
  {
    id: 'rag-stack',
    name: 'Claude + Supabase + Langfuse',
    subtitle: 'Trustworthy Q&A over your docs',
    toolIds: ['claude', 'supabase', 'langfuse'],
    setupId: 'claude-supabase-langfuse',
  },
  {
    id: 'ship-web',
    name: 'Devin + GitHub + Vercel',
    subtitle: 'Plain-English spec to live URL',
    toolIds: ['devin', 'github', 'vercel', 'sentry'],
    setupId: 'devin-on-vercel',
  },
];
