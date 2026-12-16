export interface DemoScene {
  id: string;
  startSec: number;
  endSec: number;
  chapter: string;
  caption: string;
  visualType:
    | 'upload-photo'
    | 'cloud-wake'
    | 'bw-result'
    | 'sleep-zero'
    | 'task-prompt'
    | 'agent-coding'
    | 'browser-check'
    | 'pr-ready'
    | 'inbox-email'
    | 'ai-reading'
    | 'label-applied'
    | 'consistent-batch'
    | 'user-question'
    | 'vector-match'
    | 'privacy-shield'
    | 'answer-found'
    | 'wrong-reply'
    | 'trace-inspect'
    | 'prompt-fix'
    | 'eval-pass'
    | 'edit-headline'
    | 'git-push'
    | 'preview-url'
    | 'live-site';
  badge?: string;
  metricLabel?: string;
  metricValue?: string;
  snippet?: string;
}

export interface ToolDemoClip {
  toolId: string;
  plainExplanation: string;
  youGive: string;
  toolDoes: string;
  youGet: string;
  clipTitle: string;
  durationSec: number;
  companyName: string;
  officialVideoUrl: string;
  scenes: DemoScene[];
}

export const TOOL_DEMOS: Record<string, ToolDemoClip> = {
  modal: {
    toolId: 'modal',
    plainExplanation:
      'Modal lets you run heavy Python code (like AI image, audio, or video jobs) on fast cloud computers without buying or managing a server. It turns a machine on when you need it and shuts it off to $0 the moment it finishes.',
    youGive: 'A Python function + a photo or audio file',
    toolDoes: 'Wakes a cloud GPU for a few seconds and runs it',
    youGet: 'The finished file back — then $0 while idle',
    clipTitle: 'Modal in 15s: Turn a photo black-and-white in the cloud',
    durationSec: 16,
    companyName: 'Modal',
    officialVideoUrl: 'https://modal.com',
    scenes: [
      {
        id: 'm1',
        startSec: 0,
        endSec: 4,
        chapter: '01 · Upload',
        caption: 'You upload a photo from your app and call your Modal Python function.',
        visualType: 'upload-photo',
        badge: 'Input',
        metricLabel: 'File',
        metricValue: 'vacation.jpg (4.2 MB)',
        snippet: 'make_bw.remote(photo_bytes)',
      },
      {
        id: 'm2',
        startSec: 4,
        endSec: 8,
        chapter: '02 · Wake GPU',
        caption: 'Modal wakes up a fresh cloud computer in under 2 seconds—no server setup required.',
        visualType: 'cloud-wake',
        badge: 'Cloud GPU',
        metricLabel: 'Boot time',
        metricValue: '1.8 sec',
        snippet: 'Container ready · GPU attached',
      },
      {
        id: 'm3',
        startSec: 8,
        endSec: 12,
        chapter: '03 · Result',
        caption: 'Your Python code converts the photo to crisp black-and-white and sends it right back.',
        visualType: 'bw-result',
        badge: 'Done',
        metricLabel: 'Run time',
        metricValue: '0.4 sec',
        snippet: 'Returned vacation_bw.jpg ✓',
      },
      {
        id: 'm4',
        startSec: 12,
        endSec: 16,
        chapter: '04 · Auto-Sleep',
        caption: 'Job finished! Modal automatically puts the machine to sleep so you pay $0 while idle.',
        visualType: 'sleep-zero',
        badge: 'Scale to Zero',
        metricLabel: 'Idle cost',
        metricValue: '$0.00 / hr',
        snippet: 'Containers running: 0',
      },
    ],
  },

  devin: {
    toolId: 'devin',
    plainExplanation:
      'Devin is an AI software engineer with its own cloud laptop. Instead of just suggesting code snippets, you give Devin a feature or bug fix in plain English—it plans the work, edits files, tests the app in a real browser, and opens a GitHub pull request for you to review.',
    youGive: 'A plain-English task ("Add a Dark Mode button")',
    toolDoes: 'Plans, edits code, and tests it in its own browser',
    youGet: 'A ready-to-review GitHub Pull Request',
    clipTitle: 'Devin in 15s: Add a Dark Mode button to your website',
    durationSec: 16,
    companyName: 'Cognition (Devin)',
    officialVideoUrl: 'https://devin.ai',
    scenes: [
      {
        id: 'd1',
        startSec: 0,
        endSec: 4,
        chapter: '01 · Assign Task',
        caption: 'You message Devin in plain English: "Add a Dark Mode toggle in the top navbar."',
        visualType: 'task-prompt',
        badge: 'Task',
        metricLabel: 'Source',
        metricValue: 'Slack / Web',
        snippet: '"Add Dark Mode toggle + remember choice"',
      },
      {
        id: 'd2',
        startSec: 4,
        endSec: 8,
        chapter: '02 · Write Code',
        caption: 'Devin opens your repo on its own cloud computer, reads the files, and writes the code.',
        visualType: 'agent-coding',
        badge: 'Cloud VM',
        metricLabel: 'Files edited',
        metricValue: 'Navbar.tsx, theme.css',
        snippet: '+ <ThemeToggle onClick={toggleDark} />',
      },
      {
        id: 'd3',
        startSec: 8,
        endSec: 12,
        chapter: '03 · Test in Browser',
        caption: 'Devin starts your site, clicks the new Dark Mode button itself, and confirms it works.',
        visualType: 'browser-check',
        badge: 'Verified',
        metricLabel: 'Checks',
        metricValue: 'Build + UI passed',
        snippet: 'Clicked toggle → Dark theme applied ✓',
      },
      {
        id: 'd4',
        startSec: 12,
        endSec: 16,
        chapter: '04 · Pull Request',
        caption: 'Devin opens a clean Pull Request on GitHub with a summary—you just review and merge.',
        visualType: 'pr-ready',
        badge: 'PR #42',
        metricLabel: 'Status',
        metricValue: 'Ready for review',
        snippet: 'feat: add Dark Mode toggle in navbar',
      },
    ],
  },

  claude: {
    toolId: 'claude',
    plainExplanation:
      'Claude is an AI brain (language model) made by Anthropic. You send it text, documents, or instructions over an API, and it reads, summarizes, writes, classifies, or codes carefully according to your rules.',
    youGive: 'Text + clear instructions (a prompt)',
    toolDoes: 'Reads, reasons, and follows your exact format',
    youGet: 'Clean text, code, or a structured label (like URGENT)',
    clipTitle: 'Claude in 15s: Automatically sort customer support emails',
    durationSec: 16,
    companyName: 'Anthropic (Claude)',
    officialVideoUrl: 'https://www.anthropic.com/claude',
    scenes: [
      {
        id: 'c1',
        startSec: 0,
        endSec: 4,
        chapter: '01 · Incoming Email',
        caption: 'A customer writes in: "Help! I was charged twice and my card is locked."',
        visualType: 'inbox-email',
        badge: 'Input Text',
        metricLabel: 'Channel',
        metricValue: 'support@shop.com',
        snippet: '"I was charged twice on invoice #882..."',
      },
      {
        id: 'c2',
        startSec: 4,
        endSec: 8,
        chapter: '02 · Claude Reads',
        caption: 'Your app sends the email to Claude with one rule: reply only URGENT or NORMAL.',
        visualType: 'ai-reading',
        badge: 'Claude API',
        metricLabel: 'Temperature',
        metricValue: '0.0 (consistent)',
        snippet: 'Rule: Return ONLY "URGENT" or "NORMAL"',
      },
      {
        id: 'c3',
        startSec: 8,
        endSec: 12,
        chapter: '03 · Exact Reply',
        caption: 'Claude spots the billing emergency and replies with the single word "URGENT".',
        visualType: 'label-applied',
        badge: 'Output',
        metricLabel: 'Latency',
        metricValue: '0.35 sec',
        snippet: '→ URGENT (routed to priority queue)',
      },
      {
        id: 'c4',
        startSec: 12,
        endSec: 16,
        chapter: '04 · At Scale',
        caption: 'Because the reply is structured, your inbox automatically flags 1,000+ emails a day.',
        visualType: 'consistent-batch',
        badge: 'Automated',
        metricLabel: 'Accuracy',
        metricValue: 'Consistent format',
        snippet: '1,240 emails tagged · 0 broken rules',
      },
    ],
  },

  supabase: {
    toolId: 'supabase',
    plainExplanation:
      'Supabase is your app’s memory and database in one clean dashboard. It stores user accounts, tables, and company documents—and includes AI meaning-based search so your app can find the right fact even when users type different words.',
    youGive: 'App data, user logins, and company documents',
    toolDoes: 'Stores everything safely + searches by meaning',
    youGet: 'The exact facts your app or AI needs—locked per user',
    clipTitle: 'Supabase in 15s: Search a company handbook by meaning',
    durationSec: 16,
    companyName: 'Supabase',
    officialVideoUrl: 'https://supabase.com',
    scenes: [
      {
        id: 's1',
        startSec: 0,
        endSec: 4,
        chapter: '01 · Question',
        caption: 'An employee searches your internal app: "How many days off do I get?"',
        visualType: 'user-question',
        badge: 'Search',
        metricLabel: 'Query',
        metricValue: '"days off"',
        snippet: 'Handbook never uses the words "days off"',
      },
      {
        id: 's2',
        startSec: 4,
        endSec: 8,
        chapter: '02 · AI Search',
        caption: 'Supabase compares the meaning (vectors) and matches your "Annual Vacation Policy" page.',
        visualType: 'vector-match',
        badge: 'pgvector',
        metricLabel: 'Match score',
        metricValue: '96% meaning match',
        snippet: 'Found: "Annual Vacation Policy"',
      },
      {
        id: 's3',
        startSec: 8,
        endSec: 12,
        chapter: '03 · Privacy Lock',
        caption: 'Row Level Security checks who is logged in so only their own company’s docs are returned.',
        visualType: 'privacy-shield',
        badge: 'RLS ON',
        metricLabel: 'Access',
        metricValue: 'Company A only',
        snippet: 'Blocked other companies’ private rows ✓',
      },
      {
        id: 's4',
        startSec: 12,
        endSec: 16,
        chapter: '04 · Answer',
        caption: 'Your app displays the exact policy instantly: "20 paid vacation days per year."',
        visualType: 'answer-found',
        badge: 'Result',
        metricLabel: 'Query time',
        metricValue: '18 ms',
        snippet: '20 paid vacation days + bank holidays',
      },
    ],
  },

  langfuse: {
    toolId: 'langfuse',
    plainExplanation:
      'Langfuse is a flight recorder for your AI app. When a chatbot gives a weird or wrong answer, Langfuse shows you every prompt, database lookup, and cost step-by-step so you can spot the bug and prevent it from happening again.',
    youGive: '2 lines of tracking code around your AI calls',
    toolDoes: 'Records every prompt, answer, cost, and quality check',
    youGet: 'Instant visibility into why an AI answer went wrong',
    clipTitle: 'Langfuse in 15s: Catch why a chatbot gave wrong store hours',
    durationSec: 16,
    companyName: 'Langfuse',
    officialVideoUrl: 'https://langfuse.com',
    scenes: [
      {
        id: 'l1',
        startSec: 0,
        endSec: 4,
        chapter: '01 · Bug Report',
        caption: 'A customer asks "Are you open Sunday?" and your chatbot wrongly replies "Open 24/7!".',
        visualType: 'wrong-reply',
        badge: 'Hallucination',
        metricLabel: 'User saw',
        metricValue: '"Open 24/7!" (wrong)',
        snippet: 'Actual hours: Closed on Sundays',
      },
      {
        id: 'l2',
        startSec: 4,
        endSec: 8,
        chapter: '02 · Open Trace',
        caption: 'In Langfuse, you click that exact chat and see the full timeline of what happened.',
        visualType: 'trace-inspect',
        badge: 'Trace #904',
        metricLabel: 'Root cause',
        metricValue: '0 docs fetched',
        snippet: 'Step 1: Search → empty · Step 2: AI guessed',
      },
      {
        id: 'l3',
        startSec: 8,
        endSec: 12,
        chapter: '03 · Fix Prompt',
        caption: 'You attach the store-hours doc and add a rule: "If unsure, say you will check."',
        visualType: 'prompt-fix',
        badge: 'Prompt v2',
        metricLabel: 'Cost / chat',
        metricValue: '$0.002',
        snippet: 'Fetched: store_hours.md (Closed Sun)',
      },
      {
        id: 'l4',
        startSec: 12,
        endSec: 16,
        chapter: '04 · Auto-Check',
        caption: 'Langfuse runs an automatic quality check on future replies and alerts you if accuracy drops.',
        visualType: 'eval-pass',
        badge: 'Eval Passed',
        metricLabel: 'Accuracy',
        metricValue: '100% grounded ✓',
        snippet: 'Reply: "We are closed on Sundays."',
      },
    ],
  },

  vercel: {
    toolId: 'vercel',
    plainExplanation:
      'Vercel puts your website or web app live on the internet automatically. Connect your GitHub repo once—every time you save a change, Vercel builds it, gives you a private preview link to check, and publishes it worldwide in seconds.',
    youGive: 'A GitHub repo with your website code',
    toolDoes: 'Builds your site and hosts it globally',
    youGet: 'A private Preview URL first, then your live domain',
    clipTitle: 'Vercel in 15s: Publish a new website headline safely',
    durationSec: 16,
    companyName: 'Vercel',
    officialVideoUrl: 'https://vercel.com',
    scenes: [
      {
        id: 'v1',
        startSec: 0,
        endSec: 4,
        chapter: '01 · Edit Site',
        caption: 'You update your homepage headline to "Summer Sale: 30% Off" on a new branch.',
        visualType: 'edit-headline',
        badge: 'Code Change',
        metricLabel: 'Branch',
        metricValue: 'summer-sale',
        snippet: '<h1>Summer Sale: 30% Off</h1>',
      },
      {
        id: 'v2',
        startSec: 4,
        endSec: 8,
        chapter: '02 · Auto Build',
        caption: 'Push to GitHub and Vercel automatically detects the change and builds your site.',
        visualType: 'git-push',
        badge: 'Building',
        metricLabel: 'Build time',
        metricValue: '22 sec',
        snippet: 'git push → Vercel build triggered ✓',
      },
      {
        id: 'v3',
        startSec: 8,
        endSec: 12,
        chapter: '03 · Preview Link',
        caption: 'Vercel creates a private Preview URL so your team can check the page before customers see it.',
        visualType: 'preview-url',
        badge: 'Preview',
        metricLabel: 'URL',
        metricValue: 'summer-sale.vercel.app',
        snippet: 'Live customers still see old site safely',
      },
      {
        id: 'v4',
        startSec: 12,
        endSec: 16,
        chapter: '04 · Go Live',
        caption: 'Looks great! Merge to main and Vercel updates your real domain worldwide instantly.',
        visualType: 'live-site',
        badge: 'Production',
        metricLabel: 'Status',
        metricValue: 'Live globally ✓',
        snippet: 'https://myshop.com updated',
      },
    ],
  },
};
