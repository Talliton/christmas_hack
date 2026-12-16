export interface TutorialStep {
  title: string;
  body: string;
  termIds?: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RealBuild {
  title: string;
  duration: string;
  costUpfront: string;
  prerequisites: string[];
  steps: Array<{
    title: string;
    detail: string;
    command?: string;
    code?: string;
  }>;
  verifyCheck: string;
}

export interface ToolGuide {
  toolId: string;
  tutorialSteps: TutorialStep[];
  quiz: QuizQuestion[];
  inYourStack: {
    howToConnect: string;
    costSummary: string;
    whereItBreaks: string[];
    dayToDay: string;
    chooseElsewhere: string;
  };
  realBuild: RealBuild;
}

export const TOOL_GUIDES: Record<string, ToolGuide> = {
  modal: {
    toolId: 'modal',
    tutorialSteps: [
      {
        title: 'Write normal Python with one decorator',
        body: 'You do not configure servers or write Dockerfiles by hand. You add @app.function() above a Python function and declare the libraries and GPU it needs.',
        termIds: ['container', 'gpu'],
      },
      {
        title: 'Modal builds and caches your container image',
        body: 'The first time you run or deploy, Modal packages your dependencies into a fast-booting container image and stores it in the cloud.',
        termIds: ['container', 'deployment'],
      },
      {
        title: 'Scale up on demand, scale to zero when idle',
        body: 'When a request arrives, Modal starts a container (or 50 in parallel). Once traffic stops for your scaledown_window, containers shut off so billing drops to $0.',
        termIds: ['serverless', 'cold-start', 'autoscaling'],
      },
    ],
    quiz: [
      {
        id: 'modal-q1',
        question: 'Your first API call takes 3.5 seconds, while the second call takes 0.4 seconds. Which setting eliminates that first-call wait?',
        options: [
          'Increase scaledown_window to 10 seconds',
          'Set min_containers=1 on @app.function()',
          'Remove the gpu parameter',
        ],
        correctIndex: 1,
        explanation: 'Setting min_containers=1 keeps one warm container booted and waiting in memory so the first request skips the cold start.',
      },
      {
        id: 'modal-q2',
        question: 'With min_containers=0, what do you pay overnight when nobody calls your Modal GPU function?',
        options: [
          'Full hourly GPU rent until you manually stop it',
          'Half price for standby compute',
          '$0.00 — Modal scales all the way down to zero',
        ],
        correctIndex: 2,
        explanation: 'Modal is serverless and bills per active second. When scaled to zero, compute billing stops completely.',
      },
    ],
    inYourStack: {
      howToConnect: 'Expose any function as an HTTPS URL with @modal.fastapi_endpoint(), or call it from another Python service via modal.Function.from_name().',
      costSummary: 'Free Starter plan includes $30/month in compute credits. Beyond that, you pay strictly per active CPU/GPU second (e.g., T4 GPU is fractions of a cent per second).',
      whereItBreaks: [
        'Forgetting to bake large model weights into the image or a Modal Volume causes slow cold starts on every wake-up.',
        'Leaving min_containers=1 on an expensive A100 GPU for a side project quietly burns credits 24/7.',
        'Forgetting to add API keys via Modal Secrets instead of hardcoding them in Python.',
      ],
      dayToDay: 'Test changes live with `modal run app.py`, ship permanent endpoints with `modal deploy app.py`, and inspect container logs in the Modal dashboard.',
      chooseElsewhere: 'If you are hosting a React/Next.js frontend or simple JavaScript API without GPUs, Vercel is simpler and faster to set up.',
    },
    realBuild: {
      title: 'Deploy your first serverless Python endpoint on Modal',
      duration: '~12 minutes',
      costUpfront: '$0 (well within Modal’s $30/month free tier)',
      prerequisites: [
        'Python 3.10+ installed on your computer',
        'A free Modal account (no credit card required to start)',
      ],
      steps: [
        {
          title: 'Install Modal and authenticate',
          detail: 'Install the Python CLI and open the one-click browser login.',
          command: 'pip install modal && modal setup',
        },
        {
          title: 'Create hello_modal.py',
          detail: 'Save this 12-line file that runs in the cloud and exposes a live web endpoint.',
          code: `import modal

app = modal.App("my-first-modal-app")

@app.function()
@modal.fastapi_endpoint(method="GET")
def greet(name: str = "world"):
    return {"message": f"Hello {name}, running serverless on Modal!"}`,
        },
        {
          title: 'Deploy to a live HTTPS URL',
          detail: 'Modal builds the container and prints your live endpoint URL.',
          command: 'modal deploy hello_modal.py',
        },
      ],
      verifyCheck: 'Open the printed `https://...modal.run/?name=Alina` URL in your browser and confirm you see the JSON greeting.',
    },
  },

  devin: {
    toolId: 'devin',
    tutorialSteps: [
      {
        title: 'Write a crisp brief with acceptance criteria',
        body: 'Tell Devin the goal, which files or pages matter, and how it can verify the result. Good specs save more time than any other step.',
        termIds: ['prompt', 'ai-agent'],
      },
      {
        title: 'Devin works inside its own cloud sandbox',
        body: 'Devin clones your repository onto its own isolated Linux computer with a code editor, terminal, and browser—your personal laptop is never touched.',
        termIds: ['sandbox', 'repository'],
      },
      {
        title: 'Review the Pull Request like a teammate’s work',
        body: 'Devin runs tests, verifies the UI, and opens a GitHub Pull Request. You read the diff, test the preview, and decide when to merge.',
        termIds: ['pull-request'],
      },
    ],
    quiz: [
      {
        id: 'devin-q1',
        question: 'A task you gave Devin came back with a PR that missed an important edge case. What usually fixes this fastest?',
        options: [
          'Ask Devin to rewrite the entire codebase from scratch',
          'Include explicit acceptance criteria and a test case in your brief',
          'Turn off automated tests so the PR opens faster',
        ],
        correctIndex: 1,
        explanation: 'Clear acceptance criteria and concrete test cases give Devin an objective finish line it can verify before opening the PR.',
      },
      {
        id: 'devin-q2',
        question: 'Where does Devin run commands and edit files while working on your task?',
        options: [
          'Directly on your personal laptop',
          'Inside its own isolated cloud sandbox VM',
          'Directly on your live production server',
        ],
        correctIndex: 1,
        explanation: 'Devin runs inside an isolated cloud sandbox and proposes changes back to you via GitHub Pull Requests.',
      },
    ],
    inYourStack: {
      howToConnect: 'Connect your GitHub repositories in Devin Settings (and optionally Slack or Linear) so you can kick off sessions from anywhere.',
      costSummary: 'Paid subscription billed in ACUs (Agent Compute Units). Best value on well-scoped tasks that save an hour or more of engineering work.',
      whereItBreaks: [
        'Vague one-line prompts ("make the dashboard better") force the agent to guess your taste and architecture.',
        'Missing environment secrets or broken local test scripts slow Devin down when verifying its work.',
        'Asking for 10 unrelated features in a single giant PR makes human review painful.',
      ],
      dayToDay: 'Break work into small PR-sized tasks, paste acceptance criteria, let Devin iterate until CI is green, then review and merge.',
      chooseElsewhere: 'When you want instant keystroke-by-keystroke pairing while staring at code on your own laptop, use Cursor or Claude Code.',
    },
    realBuild: {
      title: 'Ship your first verified Pull Request with Devin',
      duration: '~15 minutes',
      costUpfront: 'Requires a Devin account (~0.5–1 ACU for a small feature)',
      prerequisites: [
        'A GitHub repository connected to Devin',
        'A clear 3-bullet feature or bug fix you want shipped',
      ],
      steps: [
        {
          title: 'Write a 3-part task brief',
          detail: 'Copy this template and fill in your repo’s specifics:',
          code: `Goal: Add a search bar to the /glossary page.
Requirements:
- Filter terms in real time by title or description
- Show "No matching terms" when empty
Done when: pnpm build passes and searching "GPU" narrows the list.`,
        },
        {
          title: 'Start the session and watch the plan',
          detail: 'Review Devin’s initial plan in the first 60 seconds; steer early if it misunderstood a file path.',
        },
        {
          title: 'Inspect the PR diff and merge',
          detail: 'Check that CI checks are green, test the change, and merge.',
        },
      ],
      verifyCheck: 'Confirm the GitHub Pull Request shows green checks, clean minimal diffs, and matches every bullet in your "Done when" list.',
    },
  },

  claude: {
    toolId: 'claude',
    tutorialSteps: [
      {
        title: 'Every API call is stateless',
        body: 'Unlike the chat app, the API remembers nothing from earlier calls. Your app sends the system prompt plus whatever context belongs on the desk right now.',
        termIds: ['llm', 'context-window', 'api'],
      },
      {
        title: 'System prompts set the rules of the road',
        body: 'Putting role instructions and an exact JSON format in the system prompt makes Claude behave like a reliable software function.',
        termIds: ['prompt', 'temperature'],
      },
      {
        title: 'Tokens determine both speed and price',
        body: 'You pay per million input and output tokens. Shorter, cleaner context windows are both faster and cheaper.',
        termIds: ['tokens'],
      },
    ],
    quiz: [
      {
        id: 'claude-q1',
        question: 'You want Claude to classify support tickets into strict JSON every single time. Which settings help most?',
        options: [
          'Temperature 0.9 and no system prompt',
          'Temperature 0.0 and a system prompt defining the exact JSON schema',
          'Sending the request twice and averaging the text',
        ],
        correctIndex: 1,
        explanation: 'Low temperature reduces randomness, and an explicit system schema tells Claude the exact keys your code expects.',
      },
    ],
    inYourStack: {
      howToConnect: 'Install the official `@anthropic-ai/sdk` (TypeScript) or `anthropic` (Python) package and store `ANTHROPIC_API_KEY` as an environment variable.',
      costSummary: 'Pay-per-token via Anthropic Console. Testing a prototype typically costs pennies (under $1 for hundreds of calls).',
      whereItBreaks: [
        'Expecting the API to remember previous users without storing conversation history in your own database (like Supabase).',
        'Calling the API directly from frontend browser code—which exposes your secret API key to everyone.',
      ],
      dayToDay: 'Iterate on prompts in the Anthropic Workbench, freeze them in code, and trace live calls with Langfuse.',
      chooseElsewhere: 'If you need ultra-realistic human speech, pair with ElevenLabs; if you need private self-hosted weights, run Llama 3 on Modal.',
    },
    realBuild: {
      title: 'Build a 15-line JSON ticket classifier with Claude',
      duration: '~10 minutes',
      costUpfront: '< $0.05 (Anthropic Console requires $5 minimum credit purchase)',
      prerequisites: ['Node.js 18+ installed', 'An Anthropic API key from console.anthropic.com'],
      steps: [
        {
          title: 'Install the Anthropic SDK',
          detail: 'Run in a fresh folder:',
          command: 'npm init -y && npm install @anthropic-ai/sdk',
        },
        {
          title: 'Create classify.mjs',
          detail: 'Save this script and export ANTHROPIC_API_KEY in your terminal:',
          code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const msg = await client.messages.create({
  model: "claude-sonnet-4-20250514",
  max_tokens: 150,
  temperature: 0,
  system: "Return ONLY JSON: {urgency: 'high'|'low', team: 'billing'|'support'}",
  messages: [{ role: "user", content: "My card was billed twice today." }],
});
console.log(msg.content[0].text);`,
        },
        {
          title: 'Run it',
          detail: 'Verify valid JSON prints to your terminal:',
          command: 'ANTHROPIC_API_KEY=your_key node classify.mjs',
        },
      ],
      verifyCheck: 'Confirm the output parses cleanly as JSON with `"urgency": "high"` and `"team": "billing"`.',
    },
  },

  supabase: {
    toolId: 'supabase',
    tutorialSteps: [
      {
        title: 'One Postgres database for both app data and AI memory',
        body: 'Instead of juggling two separate databases, Supabase stores your regular tables alongside vector embeddings using the pgvector extension.',
        termIds: ['vector-db', 'embedding'],
      },
      {
        title: 'Row Level Security enforces privacy in the database',
        body: 'RLS rules run automatically on every query so a user can only read rows belonging to their own account or organization.',
        termIds: ['api'],
      },
      {
        title: 'Power RAG in three lines of SQL',
        body: 'Convert the user’s question to an embedding, find the top 3 closest rows in Supabase, and hand those facts to Claude or GPT.',
        termIds: ['rag', 'embedding'],
      },
    ],
    quiz: [
      {
        id: 'supa-q1',
        question: 'Why does vector similarity search outperform keyword search for a help-center AI assistant?',
        options: [
          'It matches by meaning even when the user phrases the question differently from the doc',
          'It does not require storing any documents',
          'It replaces the need for an LLM completely',
        ],
        correctIndex: 0,
        explanation: 'Embeddings capture semantic meaning, so "stop my monthly bill" matches "Cancellation policy" even with zero overlapping keywords.',
      },
    ],
    inYourStack: {
      howToConnect: 'Install `@supabase/supabase-js`, add `SUPABASE_URL` and `SUPABASE_ANON_KEY` to your environment variables, and query directly from your backend or frontend.',
      costSummary: 'Generous Free tier (2 active projects, 500 MB Postgres, 50k monthly active users). Pro starts at $25/month.',
      whereItBreaks: [
        'Turning off Row Level Security on a public table lets anyone with your anon key read every row.',
        'Free-tier projects pause after 7 days of inactivity—great for learning, upgrade to Pro for live production apps.',
      ],
      dayToDay: 'Browse tables in Supabase Studio, write migrations for schema changes, and test RLS policies directly in the SQL editor.',
      chooseElsewhere: 'If you have hundreds of millions of embeddings and already run another primary database, a dedicated vector index like Pinecone may fit better.',
    },
    realBuild: {
      title: 'Create a pgvector knowledge table in Supabase',
      duration: '~15 minutes',
      costUpfront: '$0 on Supabase Free tier',
      prerequisites: ['A free Supabase account at supabase.com'],
      steps: [
        {
          title: 'Create a new project in Supabase Studio',
          detail: 'Choose the closest region and wait ~60 seconds for Postgres to provision.',
        },
        {
          title: 'Enable pgvector and create a docs table',
          detail: 'Paste this into the SQL Editor and click Run:',
          code: `create extension if not exists vector;

create table docs (
  id bigserial primary key,
  org_id text not null,
  content text not null,
  embedding vector(1536)
);

alter table docs enable row level security;`,
        },
      ],
      verifyCheck: 'Open Table Editor -> `docs` and verify the green "RLS enabled" shield appears next to the table name.',
    },
  },

  langfuse: {
    toolId: 'langfuse',
    tutorialSteps: [
      {
        title: 'Wrap every AI call in a trace',
        body: 'Each user request gets one trace ID containing nested spans—retrieval, prompt formatting, LLM call, and tool execution—with exact latency and cost.',
        termIds: ['trace', 'tokens'],
      },
      {
        title: 'Debug bad answers with exact inputs',
        body: 'When a user reports a strange answer, open that trace to see the exact retrieved documents and prompt sent to the model.',
        termIds: ['trace', 'rag'],
      },
      {
        title: 'Score quality automatically with evals',
        body: 'Run lightweight automated checks on live traces to flag hallucinations, tone drift, or latency spikes before users complain.',
        termIds: ['eval'],
      },
    ],
    quiz: [
      {
        id: 'lf-q1',
        question: 'Users say your AI assistant occasionally invents refund policies. What is the first thing Langfuse helps you see?',
        options: [
          'The exact retrieved docs and prompt for that failing request, so you know if retrieval or the prompt broke',
          'Your users’ browser history',
          'How to train a new foundation model from scratch',
        ],
        correctIndex: 0,
        explanation: 'Inspecting the trace span tree immediately separates retrieval bugs (wrong docs fetched) from prompt bugs (model ignored the docs).',
      },
    ],
    inYourStack: {
      howToConnect: 'Add `LANGFUSE_PUBLIC_KEY` and `LANGFUSE_SECRET_KEY` as env vars and wrap your OpenAI/Anthropic client in 2 lines of code.',
      costSummary: 'Free Hobby plan includes 50,000 observations per month; also open-source if you want to self-host.',
      whereItBreaks: [
        'Logging sensitive customer PII without redacting fields first.',
        'Forgetting to flush traces (`await langfuse.flushAsync()`) inside short-lived serverless functions.',
      ],
      dayToDay: 'Review low-scoring traces each week, turn real failure examples into test datasets, and compare prompt versions side by side.',
      chooseElsewhere: 'For regular JavaScript/Python exceptions and crashes (not AI prompt quality), use Sentry alongside Langfuse.',
    },
    realBuild: {
      title: 'Send your first traced LLM call to Langfuse',
      duration: '~10 minutes',
      costUpfront: '$0 on Langfuse Hobby tier',
      prerequisites: ['Free account at cloud.langfuse.com', 'Node.js 18+'],
      steps: [
        {
          title: 'Install the Langfuse SDK',
          detail: 'Add Langfuse to any Node or Python project:',
          command: 'npm install langfuse',
        },
        {
          title: 'Record a trace with one span',
          detail: 'Run a quick test script with your project keys:',
          code: `import { Langfuse } from "langfuse";

const langfuse = new Langfuse();
const trace = langfuse.trace({ name: "hello-trace" });
trace.generation({
  name: "welcome-reply",
  model: "claude-sonnet-4",
  input: "Explain traces in one sentence.",
  output: "A trace records every step, latency, and cost of one AI request.",
});
await langfuse.flushAsync();`,
        },
      ],
      verifyCheck: 'Open the Traces tab in Langfuse Cloud and confirm `hello-trace` appears with input, output, and latency.',
    },
  },

  vercel: {
    toolId: 'vercel',
    tutorialSteps: [
      {
        title: 'Connect your GitHub repository once',
        body: 'Vercel watches your repository. Every push to a feature branch automatically builds and publishes an isolated Preview URL.',
        termIds: ['repository', 'deployment'],
      },
      {
        title: 'Store secrets in Environment Variables',
        body: 'API keys for Claude, Supabase, or Modal live encrypted inside Vercel Project Settings—never committed into your Git repo.',
        termIds: ['env-var', 'secret'],
      },
      {
        title: 'Merge to main to ship globally',
        body: 'The moment you merge a pull request into main, Vercel promotes the exact verified build to your live domain with automatic HTTPS.',
        termIds: ['pull-request', 'endpoint'],
      },
    ],
    quiz: [
      {
        id: 'vercel-q1',
        question: 'Where should you put your `ANTHROPIC_API_KEY` when deploying a web app on Vercel?',
        options: [
          'Hardcoded inside App.tsx so it ships in the bundle',
          'Committed in a public .env file on GitHub',
          'Inside Vercel Project Settings -> Environment Variables',
        ],
        correctIndex: 2,
        explanation: 'Vercel Environment Variables keep secrets encrypted and inject them only on the server side at build/runtime.',
      },
    ],
    inYourStack: {
      howToConnect: 'Import any GitHub repo in the Vercel dashboard—zero config needed for Vite, React, Next.js, or Astro.',
      costSummary: 'Free Hobby plan for personal projects; Pro is $20/seat/month for teams and commercial production sites.',
      whereItBreaks: [
        'Prefixing a private secret with `VITE_` or `NEXT_PUBLIC_` accidentally exposes it to every visitor’s browser.',
        'Trying to run heavy Python ML models inside a Vercel function—offload GPU/Python workloads to Modal instead.',
      ],
      dayToDay: 'Open every PR’s Preview URL on your phone and desktop before merging—instant visual QA with zero local setup.',
      chooseElsewhere: 'For Python GPU inference or long-running background jobs, pair Vercel with Modal.',
    },
    realBuild: {
      title: 'Publish a live web app with automatic PR previews',
      duration: '~8 minutes',
      costUpfront: '$0 on Vercel Hobby tier',
      prerequisites: ['A GitHub repo with a Vite/React or Astro site', 'A free Vercel account'],
      steps: [
        {
          title: 'Import your repo on vercel.com/new',
          detail: 'Select your GitHub repository—Vercel auto-detects Vite/Astro build settings.',
        },
        {
          title: 'Click Deploy',
          detail: 'Wait ~30 seconds for your live `*.vercel.app` HTTPS URL.',
        },
        {
          title: 'Test a Preview URL',
          detail: 'Open any branch PR on GitHub and click the Vercel bot’s preview link.',
        },
      ],
      verifyCheck: 'Confirm your live URL loads over HTTPS and a test PR automatically receives its own preview link.',
    },
  },
};
