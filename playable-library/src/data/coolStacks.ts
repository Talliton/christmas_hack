import type { LayerId } from './landscape';

export interface LayerSynergy {
  layerId: LayerId;
  roleMetaphor: string;
  whatItBrings: string;
  whatItNeeds: string;
  complementedBy: string;
}

export interface CoolStackToolRole {
  toolId: string;
  layerLabel: string;
  job: string;
  complementsNext: string;
}

export interface CoolStack {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  bestFor: string;
  startCost: string;
  whyItIsStrong: string;
  tools: CoolStackToolRole[];
  synergySummary: string;
}

export const LAYER_SYNERGIES: LayerSynergy[] = [
  {
    layerId: 'models',
    roleMetaphor: 'The Brain',
    whatItBrings: 'Reads, writes, reasons, speaks, and generates images on demand.',
    whatItNeeds: 'Forgets everything after each call and cannot click buttons or save files on its own.',
    complementedBy: 'Data & Memory (for real facts) + Agents (for taking action)',
  },
  {
    layerId: 'agents',
    roleMetaphor: 'The Hands',
    whatItBrings: 'Plans multi-step tasks, writes code, tests in a browser, and automates workflows.',
    whatItNeeds: 'Needs a shared repo for human review and cloud compute to run what it builds.',
    complementedBy: 'Compute (GitHub, Modal, Vercel) to review and ship safely',
  },
  {
    layerId: 'compute',
    roleMetaphor: 'The Engine',
    whatItBrings: 'Hosts websites globally, runs Python on cloud GPUs, and sleeps at $0 when idle.',
    whatItNeeds: 'Just runs code—it needs a database for user state and monitoring to stay healthy.',
    complementedBy: 'Data (Supabase, S3) + Monitoring (Sentry, Langfuse)',
  },
  {
    layerId: 'data',
    roleMetaphor: 'The Memory',
    whatItBrings: 'Stores user logins, app tables, large files, and meaning-based vector search.',
    whatItNeeds: 'Holds facts passively until a Model or App queries it to answer a real user.',
    complementedBy: 'Models (Claude, GPT-4o) to turn raw facts into helpful answers',
  },
  {
    layerId: 'monitoring',
    roleMetaphor: 'The Eyes',
    whatItBrings: 'Records every prompt, flags hallucinations, catches crashes, and tracks API costs.',
    whatItNeeds: 'Sits quietly across all layers so you spot problems before users ever complain.',
    complementedBy: 'Protects every layer—especially Models & Compute in production',
  },
];

export const COOL_STACKS: CoolStack[] = [
  {
    id: 'weekend-saas',
    name: 'The Weekend SaaS Stack',
    badge: 'Best for beginners',
    tagline: 'Go from a plain-English idea to a live, user-ready web app in 48 hours.',
    bestFor: 'Solo founders, product managers, and first-time AI builders',
    startCost: '$0 – $20/mo to start',
    whyItIsStrong:
      'Every piece removes boilerplate: Lovable builds the UI, Supabase handles logins and data in one dashboard, Claude powers smart features, Vercel hosts it globally, and PostHog shows what users actually click.',
    tools: [
      {
        toolId: 'lovable',
        layerLabel: 'Agent · Builder',
        job: 'Generates your working React app from plain-English prompts.',
        complementsNext: 'Saves clean code to GitHub and plugs straight into Supabase.',
      },
      {
        toolId: 'supabase',
        layerLabel: 'Data · Memory',
        job: 'Stores user accounts, app tables, and AI vector search in one place.',
        complementsNext: 'Feeds each user’s real data into Claude safely with Row Level Security.',
      },
      {
        toolId: 'claude',
        layerLabel: 'Model · Brain',
        job: 'Powers smart writing, sorting, and Q&A features inside your app.',
        complementsNext: 'Runs behind Vercel server endpoints so your API secret stays safe.',
      },
      {
        toolId: 'vercel',
        layerLabel: 'Compute · Host',
        job: 'Publishes every update to a live HTTPS domain with instant preview links.',
        complementsNext: 'Serves real visitors while PostHog tracks usage live.',
      },
      {
        toolId: 'posthog',
        layerLabel: 'Monitoring · Eyes',
        job: 'Shows funnels and session replays so you know what to improve next.',
        complementsNext: 'Turns real user behavior into your next prompt for Lovable.',
      },
    ],
    synergySummary:
      'Zero servers to configure. Each tool handles its exact lane and starts free until real customers show up.',
  },
  {
    id: 'autonomous-eng',
    name: 'The Autonomous Engineering Stack',
    badge: 'High-leverage shipping',
    tagline: 'Delegate features and GPU backends to an AI teammate while keeping human review.',
    bestFor: 'Small teams that want to ship like a 10-person engineering org',
    startCost: 'Pay-as-you-go ($0 idle GPUs)',
    whyItIsStrong:
      'Devin does the heavy lifting in its own cloud sandbox, GitHub gives you a clear human review gate, Modal runs heavy Python GPUs at $0 idle cost, Vercel ships the frontend, and Sentry alerts you if anything breaks.',
    tools: [
      {
        toolId: 'devin',
        layerLabel: 'Agent · Teammate',
        job: 'Takes a feature spec, writes code, tests it in a browser, and opens a PR.',
        complementsNext: 'Pushes every change to GitHub for your one-click human review.',
      },
      {
        toolId: 'github',
        layerLabel: 'Compute · Hub',
        job: 'Holds your code history and lets you inspect every diff before merging.',
        complementsNext: 'Merging a PR automatically triggers Vercel deployments.',
      },
      {
        toolId: 'modal',
        layerLabel: 'Compute · GPUs',
        job: 'Runs heavy Python AI models (Whisper, Flux, Llama 3) on demand.',
        complementsNext: 'Exposes a fast web endpoint that your Vercel frontend calls.',
      },
      {
        toolId: 'vercel',
        layerLabel: 'Compute · Web',
        job: 'Hosts your web interface globally with preview URLs on every PR.',
        complementsNext: 'Sends any runtime crash immediately to Sentry.',
      },
      {
        toolId: 'sentry',
        layerLabel: 'Monitoring · Alerts',
        job: 'Catches bugs and broken buttons in real time with exact line numbers.',
        complementsNext: 'You can hand Sentry bug reports right back to Devin to fix.',
      },
    ],
    synergySummary:
      'Closed-loop engineering: Devin builds, GitHub protects quality, Modal handles heavy AI compute, and Sentry feeds bugs back into fixes.',
  },
  {
    id: 'smart-knowledge',
    name: 'The Hallucination-Free Knowledge Stack',
    badge: 'Best for chatbots',
    tagline: 'Turn messy company handbooks into an accurate assistant you can actually trust.',
    bestFor: 'Customer support bots, internal company Q&A, and research assistants',
    startCost: '$0 – $25/mo to start',
    whyItIsStrong:
      'Separating human editing (Notion), meaning search (Supabase), reasoning (Claude), and answer auditing (Langfuse) guarantees your chatbot stays up to date and stops making things up.',
    tools: [
      {
        toolId: 'notion',
        layerLabel: 'Data · Authoring',
        job: 'Non-engineers keep policies and FAQs updated in normal docs.',
        complementsNext: 'Synced automatically into Supabase as searchable embeddings.',
      },
      {
        toolId: 'supabase',
        layerLabel: 'Data · Vector Search',
        job: 'Finds the exact policy paragraph by meaning (even if words differ).',
        complementsNext: 'Hands only the relevant, permission-checked snippets to Claude (RAG).',
      },
      {
        toolId: 'claude',
        layerLabel: 'Model · Reasoning',
        job: 'Reads the retrieved snippets and writes a clear, polite answer.',
        complementsNext: 'Every prompt and answer is logged automatically by Langfuse.',
      },
      {
        toolId: 'langfuse',
        layerLabel: 'Monitoring · Quality',
        job: 'Records traces, tracks token costs, and flags any ungrounded reply.',
        complementsNext: 'Shows which missing docs your team should add back into Notion.',
      },
    ],
    synergySummary:
      'Each layer fixes the weakness of the one before it: Notion keeps facts fresh, Supabase finds them, Claude explains them, and Langfuse verifies them.',
  },
  {
    id: 'voice-media',
    name: 'The Voice & Media Studio Stack',
    badge: 'Audio & images',
    tagline: 'Process podcasts, voice notes, and custom visuals at pennies per file.',
    bestFor: 'Content tools, podcast/video apps, and multilingual voice products',
    startCost: 'Pay-per-second ($0 when idle)',
    whyItIsStrong:
      'Large files stay cheap in S3 / R2, Modal wakes GPUs only for the exact seconds Whisper needs, Claude edits or translates the script, and ElevenLabs renders studio-grade speech.',
    tools: [
      {
        toolId: 's3',
        layerLabel: 'Data · Files',
        job: 'Stores raw user audio, video, and finished media files cheaply.',
        complementsNext: 'Passes a download link straight to Modal without bloating your database.',
      },
      {
        toolId: 'modal',
        layerLabel: 'Compute · GPU Runner',
        job: 'Wakes a cloud GPU for seconds to run open-weight Whisper or Flux.',
        complementsNext: 'Sends clean transcripts straight to Claude, then sleeps at $0.',
      },
      {
        toolId: 'whisper',
        layerLabel: 'Model · Ears',
        job: 'Transcribes raw speech in dozens of languages with high accuracy.',
        complementsNext: 'Turns messy audio into clean text Claude can summarize or translate.',
      },
      {
        toolId: 'claude',
        layerLabel: 'Model · Editor',
        job: 'Cleans up transcripts, translates scripts, or writes show notes.',
        complementsNext: 'Sends polished text to ElevenLabs to narrate aloud.',
      },
      {
        toolId: 'elevenlabs',
        layerLabel: 'Model · Voice',
        job: 'Turns the final script into natural, expressive human speech.',
        complementsNext: 'Saves the finished MP3 back into S3 / R2 for instant playback.',
      },
    ],
    synergySummary:
      'Specialist models beat one-size-fits-all: Whisper listens, Claude edits, ElevenLabs speaks, and Modal + R2 keep costs tiny.',
  },
];

export const STACK_RULES = [
  {
    title: 'Pick one strong tool per layer',
    body: 'You rarely need two databases or two website hosts. A great stack has 4–5 focused tools that each do one job cleanly.',
  },
  {
    title: 'Pair every strength with its counterpart',
    body: 'Models forget → add Supabase. Agents move fast → add GitHub PRs. AI can guess → add Langfuse traces.',
  },
  {
    title: 'Pay $0 while idle at the start',
    body: 'Modern serverless tools (Modal, Vercel, Supabase free tier) let you build and test real apps before spending a dollar on idle servers.',
  },
];
