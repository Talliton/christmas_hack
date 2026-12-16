export interface TutorialStep {
  title: string;
  body: string;
  visualTag: string;
  termIds?: string[];
}

export interface VisualComparison {
  title: string;
  leftLabel: string;
  leftText: string;
  rightLabel: string;
  rightText: string;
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
  whatYouBuild: string;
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
  visualComparison: VisualComparison;
  quiz: QuizQuestion[];
  inYourStack: {
    flowChain: string[];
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
        visualTag: 'Step 1 · Write',
        title: 'Write a normal Python function',
        body: 'No server setup needed. Add one line (@app.function) above your Python function to tell Modal it should run in the cloud.',
        termIds: ['container', 'gpu'],
      },
      {
        visualTag: 'Step 2 · Run',
        title: 'Modal wakes a cloud machine on demand',
        body: 'When someone sends a photo or audio clip, Modal wakes up a fresh cloud computer (with a GPU if you asked for one) in seconds.',
        termIds: ['serverless', 'cold-start'],
      },
      {
        visualTag: 'Step 3 · Sleep',
        title: 'Turns off automatically when idle',
        body: 'Once the job finishes and traffic stops, Modal shuts the machine down—so you pay $0 overnight.',
        termIds: ['autoscaling'],
      },
    ],
    visualComparison: {
      title: 'Why people pick Modal over renting a regular cloud server',
      leftLabel: 'Traditional cloud server',
      leftText: 'You rent a GPU 24/7 (~$300+/mo), install Linux drivers yourself, and pay even while nobody visits your app.',
      rightLabel: 'Modal (serverless)',
      rightText: 'Add 1 line of Python. Pay only for the 2 seconds your code runs (~$0.001), and $0.00 while asleep.',
    },
    quiz: [
      {
        id: 'modal-q1',
        question: 'Your photo app takes 3 seconds to start on the very first upload. Which setting makes it instant?',
        options: [
          'Set min_containers=1 so one machine stays awake',
          'Turn off the GPU',
          'Restart your laptop',
        ],
        correctIndex: 0,
        explanation: 'Setting min_containers=1 keeps one warm machine ready so the first user never waits for a cold start.',
      },
      {
        id: 'modal-q2',
        question: 'With min_containers=0, what do you pay overnight when nobody uses your app?',
        options: [
          'Full hourly GPU price',
          '$0.00 — Modal puts machines to sleep',
          'Half price for standby',
        ],
        correctIndex: 1,
        explanation: 'Modal only bills for active seconds. When zero machines are running, your bill is $0.00.',
      },
    ],
    inYourStack: {
      flowChain: ['Your Website (Vercel)', 'Sends photo/audio', 'Modal Cloud GPU', 'Returns result in 1s'],
      howToConnect: 'Add @modal.fastapi_endpoint() to get a simple web link (URL) that any website or app can call.',
      costSummary: '$30/month free credits every month. After that, you pay only per active second (pennies for small apps).',
      whereItBreaks: [
        'Leaving min_containers=1 on a big GPU for a side project—it stays awake 24/7 and uses up your free credits.',
        'Pasting secret API keys straight into your Python file instead of saving them in Modal Secrets.',
      ],
      dayToDay: 'Test changes with `modal run app.py`, publish your live link with `modal deploy app.py`.',
      chooseElsewhere: 'If you are just building a normal website (buttons, pages, forms) with no Python or GPUs, use Vercel instead.',
    },
    realBuild: {
      title: 'Put a live "Hello" Python link on the internet',
      whatYouBuild: 'A real cloud web link (`https://...modal.run/?name=Alina`) that greets anyone by name and costs $0 when idle.',
      duration: '~10 minutes',
      costUpfront: '$0 (inside Modal’s $30/month free tier)',
      prerequisites: ['Python installed on your computer', 'A free Modal account (no card needed)'],
      steps: [
        {
          title: 'Install Modal & sign in',
          detail: 'Run this once in your terminal—it opens your browser to log in:',
          command: 'pip install modal && modal setup',
        },
        {
          title: 'Save this 7-line file as hello.py',
          detail: 'This is a complete cloud web app—no server setup required:',
          code: `import modal

app = modal.App("my-first-link")

@app.function()
@modal.fastapi_endpoint(method="GET")
def greet(name: str = "friend"):
    return {"message": f"Hi {name}! This ran in the cloud on Modal."}`,
        },
        {
          title: 'Publish your live link',
          detail: 'Modal prints a real HTTPS link you can open right away:',
          command: 'modal deploy hello.py',
        },
      ],
      verifyCheck: 'Click the printed link and add `?name=YourName` at the end—you should see your custom greeting!',
    },
  },

  devin: {
    toolId: 'devin',
    tutorialSteps: [
      {
        visualTag: 'Step 1 · Brief',
        title: 'Describe the outcome clearly',
        body: 'Tell Devin what you want to see on screen and how to check it—just like messaging a real teammate.',
        termIds: ['prompt', 'ai-agent'],
      },
      {
        visualTag: 'Step 2 · Build',
        title: 'Devin works on its own cloud computer',
        body: 'Devin opens your project on its own private machine, edits files, and clicks through your app in a real browser.',
        termIds: ['sandbox', 'repository'],
      },
      {
        visualTag: 'Step 3 · Review',
        title: 'Approve the Pull Request on GitHub',
        body: 'Nothing goes live automatically. Devin opens a Pull Request showing every change so you stay 100% in control.',
        termIds: ['pull-request'],
      },
    ],
    visualComparison: {
      title: 'What makes a great task for Devin',
      leftLabel: 'Vague brief (leads to guesswork)',
      leftText: '"Make the homepage look nicer and add dark mode."',
      rightLabel: 'Clear brief (ships on first try)',
      rightText: '"Add a Moon button in the top-right header that switches light/dark and remembers my choice after refresh."',
    },
    quiz: [
      {
        id: 'devin-q1',
        question: 'Devin opened a Pull Request, but the button ended up in the wrong spot. What prevents this next time?',
        options: [
          'Name the exact spot and how to check it in your 3-line brief',
          'Turn off browser testing',
          'Delete your GitHub repo',
        ],
        correctIndex: 0,
        explanation: 'Naming where the element belongs and what "done" looks like removes guesswork before Devin writes a single line.',
      },
    ],
    inYourStack: {
      flowChain: ['Your Brief', 'Devin Cloud Machine', 'GitHub Pull Request', 'You Click Approve'],
      howToConnect: 'Connect your GitHub repo in Devin Settings once—then assign tasks from web or Slack.',
      costSummary: 'Paid subscription billed in ACUs. Best value on clear tasks that would take you an hour or more.',
      whereItBreaks: [
        'Asking for 10 unrelated features in one giant request—small, single-feature PRs are way easier to review.',
        'Giving zero feedback on Devin’s initial plan if it misunderstood a page name.',
      ],
      dayToDay: 'Write a 3-bullet brief, glance at Devin’s plan, let it run tests, then review the preview link and merge.',
      chooseElsewhere: 'If you want to type code live on your own laptop with instant autocomplete, use Cursor or Claude Code.',
    },
    realBuild: {
      title: 'Ship your first small website change with Devin',
      whatYouBuild: 'A real, reviewed GitHub Pull Request adding a small UI improvement to your own repo.',
      duration: '~15 minutes',
      costUpfront: 'Requires a Devin account (~0.5 ACU)',
      prerequisites: ['A GitHub repository connected to Devin'],
      steps: [
        {
          title: 'Paste this 3-line brief into Devin',
          detail: 'Swap in your own page or button idea:',
          code: `Goal: Add a "Back to top" button at the bottom of the page.
Details: Clicking it smoothly scrolls to the top of the window.
Done when: The build passes and clicking the button scrolls up cleanly.`,
        },
        {
          title: 'Check the plan & preview',
          detail: 'Let Devin build and test it, then open the Pull Request link it posts.',
        },
      ],
      verifyCheck: 'Confirm the GitHub PR shows green checks and the button works when you click it.',
    },
  },

  claude: {
    toolId: 'claude',
    tutorialSteps: [
      {
        visualTag: 'Step 1 · Rule',
        title: 'Set a clear instruction',
        body: 'Tell Claude its exact job and format (e.g., "Reply with ONLY URGENT or NORMAL") so your app knows what to expect.',
        termIds: ['prompt', 'llm'],
      },
      {
        visualTag: 'Step 2 · Context',
        title: 'Send everything needed in one call',
        body: 'Unlike the chat app, the API starts fresh every time. Pass the email or text you want Claude to read right in the request.',
        termIds: ['context-window', 'api'],
      },
      {
        visualTag: 'Step 3 · Dial',
        title: 'Use low temperature for repeatable work',
        body: 'Set temperature to 0.0 for sorting, tagging, or data extraction so the same input always gives the same answer.',
        termIds: ['temperature', 'tokens'],
      },
    ],
    visualComparison: {
      title: 'Chatting vs using Claude inside your app',
      leftLabel: 'Loose prompt (hard for code to use)',
      leftText: '"Help with this email" → "Oh no, sorry to hear they were charged twice! Maybe email them back..."',
      rightLabel: 'Clear rule (ready for automation)',
      rightText: '"Reply ONLY URGENT or NORMAL" → "URGENT" (your app immediately flags the ticket)',
    },
    quiz: [
      {
        id: 'claude-q1',
        question: 'You want Claude to sort emails into URGENT or NORMAL reliably every time. Which setup works best?',
        options: [
          'Temperature 0.0 + a strict 1-word output instruction',
          'Temperature 0.9 + "just be helpful"',
          'No instruction at all',
        ],
        correctIndex: 0,
        explanation: 'Strict output rules tell Claude the exact format, and temperature 0.0 keeps answers consistent.',
      },
    ],
    inYourStack: {
      flowChain: ['Your App', 'Sends text + rule', 'Claude API', 'Returns clean answer'],
      howToConnect: 'Store `ANTHROPIC_API_KEY` in your backend settings and call Claude with the official SDK.',
      costSummary: 'Pay-per-word (tokens). Hundreds of small sorting calls cost just pennies.',
      whereItBreaks: [
        'Putting your secret API key in frontend browser code where visitors could steal it.',
        'Expecting the API to remember yesterday’s chat without saving history in a database.',
      ],
      dayToDay: 'Test prompts in the Anthropic Workbench, copy the winner into code, and watch real calls in Langfuse.',
      chooseElsewhere: 'Need natural spoken voice? Pair with ElevenLabs. Need private self-hosted weights? Run Llama 3 on Modal.',
    },
    realBuild: {
      title: 'Build a 10-line email urgency sorter',
      whatYouBuild: 'A tiny script that reads any customer message and prints `URGENT` or `NORMAL`.',
      duration: '~10 minutes',
      costUpfront: '< $0.02 (Anthropic Console starts with $5 credit)',
      prerequisites: ['Node.js installed', 'An API key from console.anthropic.com'],
      steps: [
        {
          title: 'Install the Claude SDK',
          detail: 'Run in a new folder:',
          command: 'npm init -y && npm install @anthropic-ai/sdk',
        },
        {
          title: 'Save as sort.mjs',
          detail: 'Paste this 10-line script:',
          code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const res = await client.messages.create({
  model: "claude-sonnet-4-20250514",
  max_tokens: 10,
  temperature: 0,
  system: "Reply with ONLY one word: URGENT or NORMAL.",
  messages: [{ role: "user", content: "Help! My card was charged twice!" }],
});
console.log(res.content[0].text);`,
        },
        {
          title: 'Run it',
          detail: 'Watch it print URGENT:',
          command: 'ANTHROPIC_API_KEY=your_key node sort.mjs',
        },
      ],
      verifyCheck: 'Confirm your terminal prints the single word `URGENT`.',
    },
  },

  supabase: {
    toolId: 'supabase',
    tutorialSteps: [
      {
        visualTag: 'Step 1 · Store',
        title: 'Save tables & docs in one place',
        body: 'Supabase gives you a spreadsheet-like table view for user accounts, notes, and company documents.',
        termIds: ['vector-db'],
      },
      {
        visualTag: 'Step 2 · Search',
        title: 'Find answers by meaning, not exact spelling',
        body: 'Turn on AI vector search so searching "days off" still finds your page titled "Annual Vacation Policy".',
        termIds: ['embedding', 'rag'],
      },
      {
        visualTag: 'Step 3 · Protect',
        title: 'Turn on the Privacy Lock (RLS)',
        body: 'Row Level Security guarantees each signed-in user can only read their own rows—never another customer’s.',
        termIds: ['api'],
      },
    ],
    visualComparison: {
      title: 'Exact word search vs AI meaning search',
      leftLabel: 'Exact word search',
      leftText: 'Search "days off" → 0 results (because the handbook says "Annual Vacation").',
      rightLabel: 'AI meaning search (pgvector)',
      rightText: 'Search "days off" → Finds "Annual Vacation Policy: 20 paid days" immediately!',
    },
    quiz: [
      {
        id: 'supa-q1',
        question: 'Why should you turn on Row Level Security (RLS) on every Supabase table?',
        options: [
          'So each user or company can only read their own private data',
          'To make the website font bigger',
          'To delete old rows automatically',
        ],
        correctIndex: 0,
        explanation: 'RLS enforces privacy right inside the database so one customer can never accidentally see another’s data.',
      },
    ],
    inYourStack: {
      flowChain: ['User Question', 'Supabase Meaning Search', 'Top 3 Facts', 'Claude Writes Answer'],
      howToConnect: 'Create a free project at supabase.com and copy your Project URL + Key into your app’s settings.',
      costSummary: 'Free tier includes 2 active projects and 500 MB of storage—plenty for prototypes and learning.',
      whereItBreaks: [
        'Forgetting to turn on Row Level Security on a public table.',
        'Free projects pause after 7 days of zero traffic (easy to unpause in 1 click).',
      ],
      dayToDay: 'Inspect rows visually in Supabase Studio—it feels as approachable as Airtable, backed by real Postgres.',
      chooseElsewhere: 'If you already have a main database and store millions of docs, Pinecone is a dedicated vector-only option.',
    },
    realBuild: {
      title: 'Create a private company handbook table',
      whatYouBuild: 'A real Postgres table in Supabase with AI search enabled and Privacy Lock (RLS) turned on.',
      duration: '~12 minutes',
      costUpfront: '$0 on Supabase Free tier',
      prerequisites: ['A free account at supabase.com'],
      steps: [
        {
          title: 'Start a new project',
          detail: 'Click "New project" in Supabase—takes about 60 seconds to spin up.',
        },
        {
          title: 'Run this setup in the SQL Editor',
          detail: 'Creates your `handbook` table and turns the Privacy Lock on:',
          code: `create extension if not exists vector;

create table handbook (
  id bigserial primary key,
  company_id text not null,
  title text not null,
  content text not null,
  embedding vector(1536)
);

alter table handbook enable row level security;`,
        },
      ],
      verifyCheck: 'Open Table Editor → `handbook` and confirm the green "RLS enabled" badge is visible.',
    },
  },

  langfuse: {
    toolId: 'langfuse',
    tutorialSteps: [
      {
        visualTag: 'Step 1 · Record',
        title: 'Save every AI conversation automatically',
        body: 'Just like an airplane’s black box, Langfuse records every question, retrieved doc, speed, and cost.',
        termIds: ['trace', 'tokens'],
      },
      {
        visualTag: 'Step 2 · Inspect',
        title: 'See why a wrong answer happened in 10 seconds',
        body: 'Click any chat to see the exact page your AI read—no more guessing why it made something up.',
        termIds: ['trace'],
      },
      {
        visualTag: 'Step 3 · Alert',
        title: 'Catch mistakes automatically with Evals',
        body: 'Set simple quality checks so Langfuse flags hallucinations before real customers complain.',
        termIds: ['eval'],
      },
    ],
    visualComparison: {
      title: 'Debugging a bad chatbot answer',
      leftLabel: 'Without Langfuse',
      leftText: 'Customer says "your bot lied about Sunday hours." You have no record of what happened and have to guess.',
      rightLabel: 'With Langfuse',
      rightText: 'You open the trace, see it read an outdated 2023 webpage, delete that page, and fix it in 30 seconds.',
    },
    quiz: [
      {
        id: 'lf-q1',
        question: 'Your store chatbot gave wrong hours. What does a Langfuse trace let you see right away?',
        options: [
          'The exact document and prompt used for that reply, so you see what caused the mistake',
          'The shopper’s home address',
          'How to design a new logo',
        ],
        correctIndex: 0,
        explanation: 'A trace captures every input step, immediately showing whether the bug was an outdated document or a weak prompt.',
      },
    ],
    inYourStack: {
      flowChain: ['Live AI App', 'Sends copy of chat', 'Langfuse Dashboard', 'Alerts & Cost Charts'],
      howToConnect: 'Add 2 lines of setup code and your free Langfuse keys—works alongside Claude, GPT, and Supabase.',
      costSummary: 'Free Hobby plan covers 50,000 logged events/month.',
      whereItBreaks: [
        'Forgetting to flush logs at the end of short serverless functions.',
        'Logging private passwords or credit cards instead of redacting them first.',
      ],
      dayToDay: 'Check your dashboard once a week for slow replies, rising token costs, or low quality scores.',
      chooseElsewhere: 'For regular website crashes (like a broken button), use Sentry alongside Langfuse.',
    },
    realBuild: {
      title: 'Record your first AI chat in Langfuse',
      whatYouBuild: 'A live trace showing up in your Langfuse dashboard with question, answer, and timestamp.',
      duration: '~10 minutes',
      costUpfront: '$0 on Langfuse Free tier',
      prerequisites: ['Free account at cloud.langfuse.com', 'Node.js installed'],
      steps: [
        {
          title: 'Install Langfuse',
          detail: 'Run in your project folder:',
          command: 'npm install langfuse',
        },
        {
          title: 'Send one test trace',
          detail: 'Save as test_trace.mjs and run with your Langfuse keys:',
          code: `import { Langfuse } from "langfuse";

const langfuse = new Langfuse();
const trace = langfuse.trace({ name: "store-hours-check" });
trace.generation({
  name: "chatbot-reply",
  model: "claude-sonnet-4",
  input: "Are you open on Sunday?",
  output: "We are closed on Sundays and open Mon–Sat 9am–6pm.",
});
await langfuse.flushAsync();`,
        },
      ],
      verifyCheck: 'Open the Traces tab in Langfuse Cloud and see `store-hours-check` appear!',
    },
  },

  vercel: {
    toolId: 'vercel',
    tutorialSteps: [
      {
        visualTag: 'Step 1 · Link',
        title: 'Connect your GitHub folder once',
        body: 'Pick your project on vercel.com. You never have to upload files manually or configure a web server.',
        termIds: ['repository', 'deployment'],
      },
      {
        visualTag: 'Step 2 · Preview',
        title: 'Every edit gets a private Preview Link',
        body: 'Save a draft change on a branch and Vercel gives you a private URL to test on your phone before customers see it.',
        termIds: ['pull-request', 'endpoint'],
      },
      {
        visualTag: 'Step 3 · Live',
        title: 'Merge to publish to everyone',
        body: 'When you click Merge on GitHub, Vercel updates your real website worldwide in ~20 seconds with HTTPS.',
        termIds: ['env-var', 'secret'],
      },
    ],
    visualComparison: {
      title: 'Why Preview Links are a superpower',
      leftLabel: 'Editing straight on the live site',
      leftText: 'One typo breaks the page for every visitor right away.',
      rightLabel: 'Vercel Preview Link',
      rightText: 'You and your team click a private preview URL first—only merge when it looks spotless.',
    },
    quiz: [
      {
        id: 'vercel-q1',
        question: 'Where should you save your secret AI API keys when hosting on Vercel?',
        options: [
          'Inside Vercel Project Settings → Environment Variables',
          'Typed directly into your public homepage code',
          'In the website title',
        ],
        correctIndex: 0,
        explanation: 'Vercel Environment Variables keep secret keys encrypted and hidden from visitors.',
      },
    ],
    inYourStack: {
      flowChain: ['Devin / Cursor', 'Saves to GitHub', 'Vercel Auto-Builds', 'Live HTTPS Website'],
      howToConnect: 'Click "Add New Project" on vercel.com and pick your GitHub repo—done in 60 seconds.',
      costSummary: 'Free Hobby plan for personal sites and demos. Pro is $20/month for teams.',
      whereItBreaks: [
        'Forgetting to add your secret API keys in Vercel Settings after they worked on your laptop.',
        'Trying to run heavy Python AI models on Vercel—call Modal from your Vercel site instead.',
      ],
      dayToDay: 'Click the automatic Preview Link on every GitHub Pull Request to QA changes on desktop and mobile.',
      chooseElsewhere: 'For Python GPU workloads, pair Vercel (frontend) with Modal (GPUs).',
    },
    realBuild: {
      title: 'Put a website live with automatic preview links',
      whatYouBuild: 'A real `https://your-app.vercel.app` website that updates automatically whenever you save to GitHub.',
      duration: '~8 minutes',
      costUpfront: '$0 on Vercel Free Hobby tier',
      prerequisites: ['Any website folder on GitHub', 'A free account at vercel.com'],
      steps: [
        {
          title: 'Import your GitHub repo',
          detail: 'Go to vercel.com/new, pick your repo, and leave all default settings as-is.',
        },
        {
          title: 'Click Deploy',
          detail: 'Wait ~30 seconds for the confetti and your live HTTPS link!',
        },
      ],
      verifyCheck: 'Open your new `*.vercel.app` URL on your phone and confirm it loads over HTTPS.',
    },
  },
};
