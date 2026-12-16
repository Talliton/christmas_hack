export interface SetupStep {
  actorToolId: string;
  title: string;
  detail: string;
}

export interface StackedSetup {
  id: string;
  title: string;
  tagline: string;
  goal: string;
  timeEstimate: string;
  costEstimate: string;
  toolIds: string[];
  hasCombinedSim?: boolean;
  simKey?: string;
  divisionOfLabor: Array<{
    toolId: string;
    role: string;
  }>;
  steps: SetupStep[];
  promptTemplate: string;
}

export const STACKED_SETUPS: StackedSetup[] = [
  {
    id: 'devin-on-modal',
    title: 'Use Devin and Modal together',
    tagline: 'Let an AI software engineer build, smoke-test, and deploy GPU Python endpoints.',
    goal: 'Go from a plain-English idea (like audio transcription or image tagging) to a live, autoscaling GPU API—without owning a GPU or configuring Docker.',
    timeEstimate: '~15 minutes',
    costEstimate: 'Modal free tier ($30/mo credits) + Devin session',
    toolIds: ['devin', 'github', 'modal'],
    hasCombinedSim: true,
    simKey: 'devin-on-modal',
    divisionOfLabor: [
      {
        toolId: 'devin',
        role: 'Writes the Python code, installs dependencies, runs smoke tests on Modal, and opens a clean PR.',
      },
      {
        toolId: 'github',
        role: 'Holds the code and gives you a clear review checkpoint before anything goes live.',
      },
      {
        toolId: 'modal',
        role: 'Provides on-demand cloud GPUs, hosts the live HTTPS endpoint, and scales to $0 when idle.',
      },
    ],
    steps: [
      {
        actorToolId: 'modal',
        title: '1. Create a Modal API token',
        detail: 'In Modal Settings, generate a token and store it as a secret in Devin—never paste it into source code.',
      },
      {
        actorToolId: 'devin',
        title: '2. Hand Devin a crisp outcome brief',
        detail: 'Specify the input/output JSON, target GPU (e.g., T4), and require `min_containers=0` so idle costs stay $0.',
      },
      {
        actorToolId: 'devin',
        title: '3. Devin smoke-tests with `modal run`',
        detail: 'Devin runs the function against a real cloud GPU from its sandbox and captures the test output.',
      },
      {
        actorToolId: 'github',
        title: '4. Review the PR & deploy to Modal',
        detail: 'Check the diff (usually under 30 lines of Python), merge, and run `modal deploy` for a permanent HTTPS URL.',
      },
    ],
    promptTemplate: `Goal: Build a Modal Python web endpoint that transcribes an audio URL using Whisper on a T4 GPU.
Constraints:
- Use min_containers=0 and scaledown_window=60 so idle cost is $0.
- Smoke-test with \`modal run\` on a 5-second sample clip and paste the output.
- Open a GitHub PR for review before running \`modal deploy\`.`,
  },
  {
    id: 'claude-supabase-langfuse',
    title: 'Trustworthy Q&A over your own docs',
    tagline: 'Pair Claude with Supabase vector search and Langfuse tracing.',
    goal: 'Answer user questions grounded strictly in your private documents, with tenant privacy and automatic hallucination alerts.',
    timeEstimate: '~25 minutes',
    costEstimate: '$0 free tiers on Supabase + Langfuse, pennies on Claude API',
    toolIds: ['claude', 'supabase', 'langfuse'],
    divisionOfLabor: [
      {
        toolId: 'supabase',
        role: 'Stores your document chunks + vector embeddings and enforces Row Level Security per customer.',
      },
      {
        toolId: 'claude',
        role: 'Reads the top 3 retrieved snippets and drafts a clear, cited answer at low temperature.',
      },
      {
        toolId: 'langfuse',
        role: 'Records every retrieval span, prompt, token cost, and faithfulness score so you catch drift early.',
      },
    ],
    steps: [
      {
        actorToolId: 'supabase',
        title: '1. Store & index documents in pgvector',
        detail: 'Chunk your docs into ~400-word passages, save embeddings in Supabase, and turn Row Level Security ON.',
      },
      {
        actorToolId: 'claude',
        title: '2. Ground Claude with strict system rules',
        detail: 'Instruct Claude at temperature 0.0 to answer ONLY from the provided snippets and say "I don’t know" otherwise.',
      },
      {
        actorToolId: 'langfuse',
        title: '3. Trace every request & score faithfulness',
        detail: 'Log both the retrieved rows and Claude’s reply in Langfuse so you can inspect any bad answer in 30 seconds.',
      },
    ],
    promptTemplate: `System prompt for Claude:
"Answer the user's question using ONLY the <context> snippets below.
Cite the snippet ID in brackets. If the answer is not in <context>, reply:
'I don't have that information in the provided docs.' Never guess."`,
  },
  {
    id: 'devin-on-vercel',
    title: 'Plain-English brief to live preview URL',
    tagline: 'Combine Devin, GitHub, and Vercel so every AI pull request gets a clickable site.',
    goal: 'Describe a UI feature in plain English and review it on a real HTTPS link from your phone or laptop before merging.',
    timeEstimate: '~10 minutes',
    costEstimate: '$0 on GitHub + Vercel Hobby tier',
    toolIds: ['devin', 'github', 'vercel'],
    divisionOfLabor: [
      {
        toolId: 'devin',
        role: 'Writes the React/CSS changes, verifies the build passes, and pushes a feature branch.',
      },
      {
        toolId: 'github',
        role: 'Hosts the Pull Request and runs automated checks.',
      },
      {
        toolId: 'vercel',
        role: 'Automatically builds every PR into an isolated Preview URL and posts the link on GitHub.',
      },
    ],
    steps: [
      {
        actorToolId: 'vercel',
        title: '1. Link your GitHub repo to Vercel once',
        detail: 'Automatic PR previews turn on by default—zero pipeline YAML required.',
      },
      {
        actorToolId: 'devin',
        title: '2. Give Devin the UI brief & acceptance criteria',
        detail: 'Describe the visual feel, responsive behavior, and what to check in the browser.',
      },
      {
        actorToolId: 'github',
        title: '3. Click the Preview URL and merge',
        detail: 'Test the live preview link posted on the PR. If it looks right, click Merge and Vercel updates production in 20 seconds.',
      },
    ],
    promptTemplate: `Goal: Add a responsive pricing comparison table to /pricing.
Requirements:
- Three clean tiers: Starter ($0), Pro ($20/mo), Team ($49/mo)
- Generous white space, accessible keyboard focus states
Done when: production build passes and the Vercel Preview URL looks clean on mobile and desktop.`,
  },
];
