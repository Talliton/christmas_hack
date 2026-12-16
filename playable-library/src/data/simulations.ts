export interface SimActor {
  id: string;
  label: string;
  sublabel: string;
}

export interface SimControlOption {
  value: string;
  label: string;
}

export interface SimControl {
  id: string;
  label: string;
  hint: string;
  options: SimControlOption[];
  defaultValue: string;
}

export interface DashboardMetric {
  label: string;
  value: string;
  tone?: 'neutral' | 'good' | 'warn' | 'bad';
}

export interface SimStep {
  title: string;
  say: string;
  sourceUrl: string;
  sourceLabel: string;
  states: Record<string, string>;
  active: string[];
  dashboardTitle: string;
  metrics: DashboardMetric[];
  logs: string[];
  codeSnippet: string;
}

export interface SimChallenge {
  prompt: string;
  hint: string;
  check: (values: Record<string, string>) => boolean;
  successMessage: string;
}

export interface ToolSimulation {
  toolId: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  simplification: string;
  actors: SimActor[];
  controls: SimControl[];
  buildSteps: (values: Record<string, string>) => SimStep[];
  challenge: SimChallenge;
}

export const SIMULATIONS: Record<string, ToolSimulation> = {
  modal: {
    toolId: 'modal',
    title: 'Watch a serverless container start, run, and scale to zero',
    subtitle: 'Toggle min_containers and GPU type to feel the difference between a cold start and a warm container.',
    actionLabel: 'Call function',
    simplification: 'Shows one container for clarity; in production Modal can autoscale to hundreds of parallel containers.',
    actors: [
      { id: 'caller', label: 'Your App', sublabel: 'HTTPS / Python client' },
      { id: 'plane', label: 'Modal Router', sublabel: 'Schedules containers' },
      { id: 'box', label: 'Container', sublabel: 'Isolated Python env' },
    ],
    controls: [
      {
        id: 'min_containers',
        label: 'min_containers',
        hint: 'Keep a container warm or scale all the way to zero',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 (scale to zero)' },
          { value: '1', label: '1 (always warm)' },
        ],
      },
      {
        id: 'gpu',
        label: 'gpu',
        hint: 'Attach a cloud GPU for AI inference',
        defaultValue: 'T4',
        options: [
          { value: 'None', label: 'CPU only' },
          { value: 'T4', label: 'NVIDIA T4' },
          { value: 'A100', label: 'NVIDIA A100' },
        ],
      },
    ],
    buildSteps: (v) => {
      const warm = v.min_containers === '1';
      const gpu = v.gpu;
      const coldLatency = gpu === 'A100' ? '4.8s' : gpu === 'T4' ? '3.4s' : '1.6s';
      const runLatency = gpu === 'A100' ? '0.18s' : gpu === 'T4' ? '0.42s' : '2.10s';
      const rate = gpu === 'A100' ? '$0.00076/sec' : gpu === 'T4' ? '$0.000164/sec' : '$0.000013/sec';
      const code = `import modal

app = modal.App("image-tagger")

@app.function(${gpu !== 'None' ? `gpu="${gpu}", ` : ''}min_containers=${v.min_containers}, scaledown_window=60)
def analyze(image_url: str) -> dict:
    # Runs inside an isolated cloud container
    return {"label": "espresso_machine", "confidence": 0.98}`;

      return [
        {
          title: 'Idle state before any traffic',
          say: warm
            ? 'Because min_containers=1, one container is already booted and waiting in memory—ready to answer immediately.'
            : 'With min_containers=0, zero containers are running. You pay $0.00 while nobody is calling your function.',
          sourceUrl: 'https://modal.com/docs/guide/cold-start',
          sourceLabel: 'Modal docs: Cold start & min_containers',
          states: {
            caller: 'Idle',
            plane: 'Listening',
            box: warm ? 'Warm & ready' : 'Scaled to 0',
          },
          active: warm ? ['box'] : ['plane'],
          dashboardTitle: 'Modal Dashboard · image-tagger',
          metrics: [
            { label: 'Active containers', value: warm ? '1 warm' : '0', tone: warm ? 'good' : 'neutral' },
            { label: 'Idle billing', value: warm ? rate : '$0.00/sec', tone: warm ? 'warn' : 'good' },
            { label: 'Hardware', value: gpu === 'None' ? '2 vCPU' : `GPU ${gpu}` },
          ],
          logs: [
            warm
              ? '[modal] container c-8f2a warm and waiting (min_containers=1)'
              : '[modal] 0 containers active — billing paused ($0.00)',
          ],
          codeSnippet: code,
        },
        {
          title: 'Incoming request arrives',
          say: warm
            ? 'Your app calls analyze(). The Modal router hands it straight to the warm container with almost zero delay.'
            : `Your app calls analyze(). No container is awake, so Modal triggers a cold start (${coldLatency}) to boot your image and mount the ${gpu === 'None' ? 'CPU' : gpu + ' GPU'}.`,
          sourceUrl: 'https://modal.com/docs/guide/cold-start',
          sourceLabel: 'Modal docs: Container lifecycle',
          states: {
            caller: 'Waiting…',
            plane: warm ? 'Routed in 14ms' : 'Booting container',
            box: warm ? 'Accepted call' : `Cold start (${coldLatency})`,
          },
          active: ['caller', 'plane', 'box'],
          dashboardTitle: 'Modal Dashboard · image-tagger',
          metrics: [
            { label: 'Startup pause', value: warm ? '14ms (warm)' : `${coldLatency} (cold)`, tone: warm ? 'good' : 'warn' },
            { label: 'Active containers', value: '1 booting', tone: 'neutral' },
            { label: 'Queue depth', value: '1 request' },
          ],
          logs: warm
            ? [
                '[client] POST /analyze {"image_url": "coffee.jpg"}',
                '[router] matched warm container c-8f2a in 14ms',
              ]
            : [
                '[client] POST /analyze {"image_url": "coffee.jpg"}',
                '[router] 0 warm containers -> scheduling fresh worker',
                `[worker] pulling image layer + attaching ${gpu === 'None' ? 'CPU' : gpu} (${coldLatency})`,
              ],
          codeSnippet: code,
        },
        {
          title: 'Function executes & returns JSON',
          say: `Your Python code runs inside the container in ${runLatency} and streams the structured JSON result back to your app.`,
          sourceUrl: 'https://modal.com/docs/guide/gpu',
          sourceLabel: 'Modal docs: GPU acceleration',
          states: {
            caller: 'Received 200 OK',
            plane: 'Streaming reply',
            box: `Running (${runLatency})`,
          },
          active: ['box', 'caller'],
          dashboardTitle: 'Modal Dashboard · image-tagger',
          metrics: [
            { label: 'Execution time', value: runLatency, tone: 'good' },
            { label: 'Metered rate', value: rate, tone: 'neutral' },
            { label: 'Status', value: '200 OK', tone: 'good' },
          ],
          logs: [
            `[worker] running analyze("coffee.jpg") on ${gpu === 'None' ? 'CPU' : gpu}...`,
            `[worker] completed in ${runLatency} -> {"label": "espresso_machine", "confidence": 0.98}`,
            '[client] 200 OK received',
          ],
          codeSnippet: code,
        },
        {
          title: 'Cooldown & scale-down',
          say: warm
            ? 'Traffic stops. Modal keeps 1 container warm because min_containers=1, so the next user also gets an instant response.'
            : 'Traffic stops for 60 seconds (scaledown_window). Modal shuts the container down to 0 so your bill drops right back to $0.00.',
          sourceUrl: 'https://modal.com/docs/guide/scale',
          sourceLabel: 'Modal docs: Autoscaling',
          states: {
            caller: 'Done',
            plane: 'Idle',
            box: warm ? 'Kept warm (1)' : 'Scaled to 0',
          },
          active: ['box'],
          dashboardTitle: 'Modal Dashboard · image-tagger',
          metrics: [
            { label: 'Active containers', value: warm ? '1 (warm floor)' : '0', tone: 'good' },
            { label: 'Idle cost', value: warm ? rate : '$0.00/sec', tone: warm ? 'warn' : 'good' },
            { label: 'Next call speed', value: warm ? 'Instant (~14ms)' : `Cold (${coldLatency})`, tone: warm ? 'good' : 'neutral' },
          ],
          logs: warm
            ? ['[autoscaler] idle 60s — keeping 1 warm container (min_containers=1)']
            : ['[autoscaler] idle 60s — terminating worker c-9d1b', '[modal] scaled to 0 ($0.00/sec)'],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Challenge: Your first user waited over 3 seconds because of a cold start. Change one setting to eliminate the cold start, then step through to the end.',
      hint: 'Set min_containers to 1 so a warm container is always ready.',
      check: (v) => v.min_containers === '1',
      successMessage: 'Solved! Setting min_containers=1 keeps one warm container ready—trading a small idle cost for instant 14ms responses.',
    },
  },

  devin: {
    toolId: 'devin',
    title: 'Hand Devin a task and watch it plan, test, and open a PR',
    subtitle: 'Compare a vague prompt against a clear specification with acceptance criteria.',
    actionLabel: 'Assign task',
    simplification: 'Condenses a multi-minute autonomous engineering session into 4 inspectable stages.',
    actors: [
      { id: 'you', label: 'You', sublabel: 'Task brief & review' },
      { id: 'devin', label: 'Devin Sandbox', sublabel: 'Editor, shell & browser' },
      { id: 'github', label: 'GitHub Repo', sublabel: 'Branch & Pull Request' },
    ],
    controls: [
      {
        id: 'clarity',
        label: 'Task brief',
        hint: 'See how prompt clarity changes the resulting PR',
        defaultValue: 'vague',
        options: [
          { value: 'vague', label: 'Vague ("add CSV export")' },
          { value: 'clear', label: 'Clear spec + acceptance criteria' },
        ],
      },
      {
        id: 'tests',
        label: 'Verification',
        hint: 'Ask Devin to run automated tests before opening the PR',
        defaultValue: 'on',
        options: [
          { value: 'on', label: 'Run tests & check UI' },
          { value: 'off', label: 'Skip verification' },
        ],
      },
    ],
    buildSteps: (v) => {
      const clear = v.clarity === 'clear';
      const tests = v.tests === 'on';
      const promptText = clear
        ? `Task: Add a "Download CSV" button to /invoices.
Requirements:
- Include columns: date, customer, amount_usd, status
- Respect the active status filter
- Escape commas in customer names
Done when: unit tests pass and clicking the button downloads invoices.csv.`
        : `Task: Add CSV export to the app.`;

      return [
        {
          title: 'Devin reads the brief & plans',
          say: clear
            ? 'Devin inspects your repo, reads every acceptance criterion, and writes a concrete 4-step plan with zero guesswork.'
            : 'Because the brief is vague, Devin has to guess which page, which columns, and whether filters should apply.',
          sourceUrl: 'https://docs.devin.ai/get-started/first-run',
          sourceLabel: 'Devin docs: Prompting & planning',
          states: {
            you: 'Sent brief',
            devin: clear ? 'Clear 4-step plan' : 'Guessing scope…',
            github: 'Cloned main',
          },
          active: ['you', 'devin'],
          dashboardTitle: 'Devin Workspace · Session #418',
          metrics: [
            { label: 'Spec clarity', value: clear ? 'High (4 criteria)' : 'Ambiguous', tone: clear ? 'good' : 'warn' },
            { label: 'Sandbox VM', value: 'Ubuntu · Ready', tone: 'good' },
            { label: 'Open questions', value: clear ? '0' : '3 assumptions', tone: clear ? 'good' : 'warn' },
          ],
          logs: clear
            ? [
                '[devin] cloned repo acme/billing on branch devin/csv-export',
                '[plan] 1. Add serializeInvoicesCsv() with comma escaping',
                '[plan] 2. Wire Download CSV button respecting active filter',
                '[plan] 3. Add unit tests + verify in headless browser',
              ]
            : [
                '[devin] cloned repo acme/billing on branch devin/csv-export',
                '[plan] assuming user wants export on /dashboard (not specified)',
                '[plan] guessing columns: id, total',
              ],
          codeSnippet: promptText,
        },
        {
          title: 'Writing code inside its own sandbox VM',
          say: clear
            ? 'Devin edits the exact files in its own cloud machine, adds comma-escaping for customer names, and wires the active filter.'
            : 'Devin writes a basic export button on the wrong page and forgets to escape commas in customer names.',
          sourceUrl: 'https://docs.devin.ai/product-guides/workspace',
          sourceLabel: 'Devin docs: The Devin workspace',
          states: {
            you: 'Doing other work',
            devin: 'Editing files',
            github: 'Local branch',
          },
          active: ['devin'],
          dashboardTitle: 'Devin Workspace · Editor & Shell',
          metrics: [
            { label: 'Files changed', value: clear ? '3 files (+94 -4)' : '1 file (+28 -0)' },
            { label: 'Edge cases', value: clear ? 'Commas & filters handled' : 'Missed', tone: clear ? 'good' : 'bad' },
            { label: 'Your laptop', value: 'Untouched', tone: 'good' },
          ],
          logs: clear
            ? [
                '[editor] created src/utils/csv.ts (RFC-4180 escaping)',
                '[editor] updated src/pages/Invoices.tsx (+Download CSV)',
                '[editor] created src/utils/csv.test.ts',
              ]
            : [
                '[editor] updated src/pages/Dashboard.tsx (+Export button)',
                '[warn] no escaping applied to customer_name strings',
              ],
          codeSnippet: promptText,
        },
        {
          title: 'Running tests & checking in browser',
          say: tests
            ? clear
              ? 'Devin runs the test suite and clicks the button in its built-in browser—all 12 tests pass and invoices.csv downloads cleanly.'
              : 'Devin runs existing tests, which pass, because no test checked the missing columns or wrong page.'
            : 'Verification was skipped—Devin pushes straight to GitHub without running the test suite or clicking the UI.',
          sourceUrl: 'https://docs.devin.ai/product-guides/testing',
          sourceLabel: 'Devin docs: Automated verification',
          states: {
            you: 'Waiting for PR',
            devin: tests ? 'Tests passed' : 'Skipped checks',
            github: 'Ready to push',
          },
          active: ['devin'],
          dashboardTitle: 'Devin Workspace · Terminal & Browser',
          metrics: [
            { label: 'Test suite', value: tests ? '12 / 12 passed' : 'Not run', tone: tests ? 'good' : 'warn' },
            { label: 'Browser check', value: tests ? 'Verified download' : 'Skipped', tone: tests ? 'good' : 'warn' },
            { label: 'Confidence', value: clear && tests ? 'Ready to merge' : 'Needs rework', tone: clear && tests ? 'good' : 'warn' },
          ],
          logs: tests
            ? [
                '$ pnpm test',
                '✓ csv.test.ts (4 tests) 18ms',
                '[browser] clicked "Download CSV" -> received invoices.csv (1.4 KB)',
              ]
            : ['[shell] skipping test run per configuration'],
          codeSnippet: promptText,
        },
        {
          title: 'Pull Request opened for human review',
          say:
            clear && tests
              ? 'Devin opens a clean GitHub PR with a summary, passing CI, and exact diff. You review it in 60 seconds and click Merge.'
              : 'Devin opens a PR, but you have to leave review comments asking it to move the button, fix commas, and add tests.',
          sourceUrl: 'https://docs.devin.ai/product-guides/pull-requests',
          sourceLabel: 'Devin docs: Pull request workflow',
          states: {
            you: clear && tests ? 'Approves & merges' : 'Requests changes',
            devin: 'Awaiting review',
            github: clear && tests ? 'PR #84 · Green CI' : 'PR #84 · Needs fixes',
          },
          active: ['github', 'you'],
          dashboardTitle: 'GitHub · PR #84',
          metrics: [
            { label: 'PR quality', value: clear && tests ? 'Merge-ready' : 'Rework needed', tone: clear && tests ? 'good' : 'bad' },
            { label: 'CI status', value: tests ? 'All checks green' : 'Unverified', tone: tests ? 'good' : 'warn' },
            { label: 'Human time', value: clear && tests ? '~1 min review' : '~15 min back-and-forth', tone: clear && tests ? 'good' : 'warn' },
          ],
          logs: [
            '[github] opened PR #84: "Add CSV export"',
            clear && tests
              ? '[review] Human approved PR #84 — merged to main'
              : '[review] Human commented: "Wrong page, missing status column, commas break Excel"',
          ],
          codeSnippet: promptText,
        },
      ];
    },
    challenge: {
      prompt: 'Challenge: Devin’s PR came back needing rework. Adjust the controls so Devin ships a merge-ready PR on the first try, then run through all steps.',
      hint: 'Use a clear spec with acceptance criteria AND keep verification turned on.',
      check: (v) => v.clarity === 'clear' && v.tests === 'on',
      successMessage: 'Nailed it! Agents thrive on clear acceptance criteria and automated verification—that is the human skill that makes AI engineering reliable.',
    },
  },

  claude: {
    toolId: 'claude',
    title: 'See how system prompt and temperature shape an LLM reply',
    subtitle: 'Send a customer ticket to Claude and inspect how prompt structure and temperature change reliability.',
    actionLabel: 'Send API request',
    simplification: 'Simulates deterministic token metrics and JSON output formatting without calling a live paid API.',
    actors: [
      { id: 'app', label: 'Your App', sublabel: 'Builds prompt JSON' },
      { id: 'api', label: 'Claude API', sublabel: 'Processes context' },
      { id: 'out', label: 'Structured Output', sublabel: 'Parsed by your code' },
    ],
    controls: [
      {
        id: 'system',
        label: 'System prompt',
        hint: 'Give Claude a strict role and output format',
        defaultValue: 'loose',
        options: [
          { value: 'loose', label: 'Generic ("Be helpful")' },
          { value: 'structured', label: 'Role + JSON schema' },
        ],
      },
      {
        id: 'temp',
        label: 'temperature',
        hint: '0.0 is repeatable; 0.9 is varied and creative',
        defaultValue: '0.9',
        options: [
          { value: '0.0', label: '0.0 (deterministic)' },
          { value: '0.9', label: '0.9 (creative)' },
        ],
      },
    ],
    buildSteps: (v) => {
      const structured = v.system === 'structured';
      const deterministic = v.temp === '0.0';
      const code = `const response = await anthropic.messages.create({
  model: "claude-sonnet-4-20250514",
  max_tokens: 256,
  temperature: ${v.temp},
  system: ${structured ? '"Classify tickets. Return ONLY valid JSON: {urgency, team}."' : '"You are a helpful assistant."'},
  messages: [{ role: "user", content: "My invoice charged twice!" }]
});`;

      return [
        {
          title: 'Assemble prompt + context window',
          say: structured
            ? 'Your app bundles a strict system prompt (role + JSON schema) with the user’s ticket into a single stateless API call.'
            : 'Your app sends only a generic system prompt, leaving the reply format up to the model’s whim.',
          sourceUrl: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/system-prompts',
          sourceLabel: 'Anthropic docs: System prompts',
          states: {
            app: 'Sending 64 tokens',
            api: 'Receiving payload',
            out: 'Waiting',
          },
          active: ['app', 'api'],
          dashboardTitle: 'Anthropic Console · Request Inspector',
          metrics: [
            { label: 'Input tokens', value: structured ? '64 tokens' : '29 tokens' },
            { label: 'Temperature', value: v.temp, tone: deterministic ? 'good' : 'warn' },
            { label: 'Memory', value: 'Stateless (0 prior)' },
          ],
          logs: [
            `[sdk] POST https://api.anthropic.com/v1/messages (temperature=${v.temp})`,
            structured
              ? '[prompt] system schema attached: {urgency: high|low, team: billing|tech}'
              : '[prompt] generic system prompt — no output contract',
          ],
          codeSnippet: code,
        },
        {
          title: 'Model predicts tokens',
          say: deterministic
            ? 'At temperature 0.0, Claude consistently chooses the highest-probability tokens so repeated runs behave identically.'
            : 'At temperature 0.9, Claude samples more varied phrasing—great for brainstorming, risky for automated pipelines.',
          sourceUrl: 'https://docs.anthropic.com/en/api/messages',
          sourceLabel: 'Anthropic docs: Messages API',
          states: {
            app: 'Streaming…',
            api: 'Generating tokens',
            out: 'Receiving',
          },
          active: ['api'],
          dashboardTitle: 'Anthropic Console · Live Stream',
          metrics: [
            { label: 'Time to first token', value: '310ms', tone: 'good' },
            { label: 'Consistency', value: deterministic ? '99% repeatable' : 'Varies each run', tone: deterministic ? 'good' : 'warn' },
            { label: 'Est. cost', value: '$0.0004' },
          ],
          logs: structured
            ? ['[stream] {"urgency": "high", "team": "billing"}']
            : ['[stream] "Oh no, sorry to hear about that double charge! You should probably..."'],
          codeSnippet: code,
        },
        {
          title: 'Your application parses the reply',
          say: structured
            ? 'Your backend calls JSON.parse() cleanly and routes the ticket directly to the billing team without crashing.'
            : 'Your backend expects JSON, hits prose instead, and throws a SyntaxError in production.',
          sourceUrl: 'https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/increase-consistency',
          sourceLabel: 'Anthropic docs: Structured consistency',
          states: {
            app: structured ? 'Routed to Billing' : 'Parse error!',
            api: 'Done (200 OK)',
            out: structured ? 'Valid JSON' : 'Unstructured prose',
          },
          active: ['out', 'app'],
          dashboardTitle: 'App Pipeline · Ticket Router',
          metrics: [
            { label: 'JSON.parse()', value: structured ? 'Passed' : 'Failed (SyntaxError)', tone: structured ? 'good' : 'bad' },
            { label: 'Repeatability', value: deterministic ? 'High' : 'Low', tone: deterministic ? 'good' : 'warn' },
            { label: 'Total latency', value: '620ms', tone: 'good' },
          ],
          logs: structured
            ? ['[router] parsed {"urgency":"high","team":"billing"} -> assigned to Billing queue']
            : ['[error] SyntaxError: Unexpected token "O" in JSON at position 0'],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Challenge: Your ticket router crashed trying to parse prose as JSON. Make the output reliable and repeatable, then run the simulation.',
      hint: 'Switch to the structured JSON system prompt and lower temperature to 0.0.',
      check: (v) => v.system === 'structured' && v.temp === '0.0',
      successMessage: 'Great work! Structured system prompts plus temperature 0.0 turn a conversational LLM into a dependable software component.',
    },
  },

  supabase: {
    toolId: 'supabase',
    title: 'Query Postgres + Vector memory with Row Level Security',
    subtitle: 'See how semantic vector search finds answers by meaning—and how RLS protects private rows.',
    actionLabel: 'Run query',
    simplification: 'Simulates a 3-document table with cosine similarity scores instead of a live Postgres cluster.',
    actors: [
      { id: 'user', label: 'Signed-in User', sublabel: 'JWT auth token' },
      { id: 'rls', label: 'Supabase Auth & RLS', sublabel: 'Per-row policy gate' },
      { id: 'pg', label: 'Postgres + pgvector', sublabel: 'Tables & embeddings' },
    ],
    controls: [
      {
        id: 'search',
        label: 'Search mode',
        hint: 'Compare exact keyword match vs semantic vector similarity',
        defaultValue: 'keyword',
        options: [
          { value: 'keyword', label: 'Exact keyword SQL' },
          { value: 'vector', label: 'Vector similarity (pgvector)' },
        ],
      },
      {
        id: 'rls',
        label: 'Row Level Security',
        hint: 'Restrict rows to the signed-in user’s organization',
        defaultValue: 'off',
        options: [
          { value: 'off', label: 'Off (unsafe)' },
          { value: 'on', label: 'On (org_id = auth.uid())' },
        ],
      },
    ],
    buildSteps: (v) => {
      const vec = v.search === 'vector';
      const rls = v.rls === 'on';
      const sql = vec
        ? `select content, 1 - (embedding <=> query_vec) as similarity
from docs
${rls ? '-- RLS automatically adds: where org_id = auth.jwt()->>\'org_id\'' : '-- WARNING: RLS disabled! All tenants visible'}
order by similarity desc
limit 3;`
        : `select content from docs
where content ilike '%cancel subscription%';`;

      return [
        {
          title: 'User asks: "How do I stop my monthly bill?"',
          say: 'Your app sends the user’s question along with their login token straight to Supabase.',
          sourceUrl: 'https://supabase.com/docs/guides/ai',
          sourceLabel: 'Supabase docs: AI & Vectors',
          states: {
            user: 'Asks question',
            rls: rls ? 'Verifying JWT' : 'Bypassed',
            pg: 'Ready',
          },
          active: ['user', 'rls'],
          dashboardTitle: 'Supabase Studio · docs table',
          metrics: [
            { label: 'Query intent', value: 'Stop monthly bill' },
            { label: 'RLS policy', value: rls ? 'Enforced' : 'Disabled!', tone: rls ? 'good' : 'bad' },
            { label: 'Rows in table', value: '2 tenants (142 docs)' },
          ],
          logs: [
            '[client] user_id=alice (org: acme) asks: "How do I stop my monthly bill?"',
            rls ? '[auth] RLS active -> scoping query to org=acme only' : '[warn] RLS OFF -> query can read every customer’s private docs!',
          ],
          codeSnippet: sql,
        },
        {
          title: 'Postgres searches the docs table',
          say: vec
            ? 'pgvector compares meaning coordinates and finds "Cancellation & refund policy" (0.94 match) even though the exact words differed.'
            : 'Exact keyword search looks for "stop my monthly bill"—the doc says "Cancellation policy", so it returns 0 matches.',
          sourceUrl: 'https://supabase.com/docs/guides/database/postgres/row-level-security',
          sourceLabel: 'Supabase docs: Row Level Security',
          states: {
            user: 'Waiting…',
            rls: rls ? 'Filtered to acme' : 'Leaked other org!',
            pg: vec ? 'Matched 0.94 similarity' : '0 keyword matches',
          },
          active: ['rls', 'pg'],
          dashboardTitle: 'Supabase Studio · Query Result',
          metrics: [
            { label: 'Relevant doc found', value: vec ? 'Yes (0.94 match)' : '0 rows', tone: vec ? 'good' : 'warn' },
            { label: 'Cross-tenant leak', value: rls ? 'Blocked (0)' : 'LEAKED 1 row!', tone: rls ? 'good' : 'bad' },
            { label: 'Query time', value: '12ms', tone: 'good' },
          ],
          logs: vec
            ? [
                '[pgvector] top match: "Cancellation & refund policy" (similarity: 0.94)',
                rls ? '[rls] excluded 1 matching row from org=other_co' : '[alert] returned private doc belonging to org=other_co!',
              ]
            : ['[postgres] ILIKE returned 0 rows — wording did not match verbatim'],
          codeSnippet: sql,
        },
        {
          title: 'Safe context handed to your LLM',
          say:
            vec && rls
              ? 'Only Alice’s organization’s matching cancellation policy is passed to the AI model—accurate answer, zero data leakage.'
              : !rls
              ? 'Security risk: without RLS, one customer’s AI assistant could read another customer’s private documents.'
              : 'Because keyword search missed the document, the AI has no context and has to guess.',
          sourceUrl: 'https://supabase.com/docs/guides/ai/vector-columns',
          sourceLabel: 'Supabase docs: Vector columns',
          states: {
            user: vec && rls ? 'Accurate & safe reply' : 'Broken / unsafe',
            rls: rls ? 'Protected' : 'Exposed',
            pg: 'Done',
          },
          active: ['user'],
          dashboardTitle: 'Supabase Studio · Audit Summary',
          metrics: [
            { label: 'Answer accuracy', value: vec ? 'Grounded' : 'Missing doc', tone: vec ? 'good' : 'warn' },
            { label: 'Data security', value: rls ? 'Tenant-isolated' : 'Exposed', tone: rls ? 'good' : 'bad' },
            { label: 'Total cost', value: '$0 (Free tier)', tone: 'good' },
          ],
          logs: [
            vec && rls
              ? '[app] passed 1 verified doc snippet to Claude -> grounded reply sent'
              : '[app] check failed — enable both pgvector and RLS before shipping',
          ],
          codeSnippet: sql,
        },
      ];
    },
    challenge: {
      prompt: 'Challenge: Make the query find the cancellation doc by meaning AND guarantee no other company’s private docs leak.',
      hint: 'Switch search mode to Vector similarity and turn Row Level Security On.',
      check: (v) => v.search === 'vector' && v.rls === 'on',
      successMessage: 'Spot on! Combining pgvector with Row Level Security gives you accurate RAG retrieval with database-level privacy.',
    },
  },

  langfuse: {
    toolId: 'langfuse',
    title: 'Trace every prompt, latency span, and hallucination eval',
    subtitle: 'See why observability is essential the moment real users start talking to your AI app.',
    actionLabel: 'Simulate user prompt',
    simplification: 'Models one traced RAG request with three child spans (Retrieval, LLM, Eval).',
    actors: [
      { id: 'app', label: 'Live AI App', sublabel: 'Answers user query' },
      { id: 'trace', label: 'Langfuse Trace', sublabel: 'Records every span' },
      { id: 'eval', label: 'Auto-Evaluator', sublabel: 'Scores faithfulness' },
    ],
    controls: [
      {
        id: 'tracing',
        label: 'Trace capture',
        hint: 'Wrap your LLM calls with Langfuse observability',
        defaultValue: 'off',
        options: [
          { value: 'off', label: 'Off (flying blind)' },
          { value: 'on', label: 'On (full span tree)' },
        ],
      },
      {
        id: 'evals',
        label: 'Faithfulness eval',
        hint: 'Automatically flag answers that contradict your source docs',
        defaultValue: 'off',
        options: [
          { value: 'off', label: 'Disabled' },
          { value: 'on', label: 'Enabled (alert < 0.8)' },
        ],
      },
    ],
    buildSteps: (v) => {
      const traceOn = v.tracing === 'on';
      const evalOn = v.evals === 'on';
      const code = `import { observeOpenAI } from "langfuse";

const trace = langfuse.trace({ name: "support-qa", userId: "u_92" });
const span = trace.span({ name: "vector-retrieval" });
// ...fetch docs...
span.end();
// Every prompt, token count, latency & eval score is recorded automatically.`;

      return [
        {
          title: 'A real user gets a wrong refund answer',
          say: 'A customer asks about your 14-day refund window, and your AI app mistakenly promises a 90-day refund.',
          sourceUrl: 'https://langfuse.com/docs/tracing',
          sourceLabel: 'Langfuse docs: Tracing',
          states: {
            app: 'Sent wrong reply',
            trace: traceOn ? 'Capturing spans' : 'Not recording',
            eval: evalOn ? 'Queued check' : 'Off',
          },
          active: ['app', 'trace'],
          dashboardTitle: 'Langfuse · Trace Waterfall',
          metrics: [
            { label: 'Spans recorded', value: traceOn ? '3 spans' : '0 (blind)', tone: traceOn ? 'good' : 'bad' },
            { label: 'Total latency', value: traceOn ? '1.84s' : 'Unknown' },
            { label: 'Token cost', value: traceOn ? '$0.0019' : 'Unknown' },
          ],
          logs: traceOn
            ? [
                '[trace #t_881] span 1: retrieval (140ms) -> 0 docs returned (stale filter)',
                '[trace #t_881] span 2: llm-call (1,700ms, 512 tokens) -> "You have 90 days..."',
              ]
            : ['[app] 200 OK — no trace logged. Nobody knows what prompt or docs were used.'],
          codeSnippet: code,
        },
        {
          title: 'Automated faithfulness evaluation runs',
          say: evalOn
            ? 'Langfuse’s evaluator compares the reply against retrieved docs, scores faithfulness at 0.15/1.0, and fires an alert.'
            : 'Without automated evals, the hallucination sits silently in production until an angry customer emails you.',
          sourceUrl: 'https://langfuse.com/docs/scores/model-based-evals',
          sourceLabel: 'Langfuse docs: Model-based evals',
          states: {
            app: 'Serving traffic',
            trace: traceOn ? 'Root cause visible' : 'Empty dashboard',
            eval: evalOn ? 'Flagged 0.15!' : 'Unchecked',
          },
          active: ['trace', 'eval'],
          dashboardTitle: 'Langfuse · Quality & Alerts',
          metrics: [
            { label: 'Faithfulness', value: evalOn ? '0.15 (FAIL)' : 'Not scored', tone: evalOn ? 'warn' : 'bad' },
            { label: 'Root cause', value: traceOn ? '0 docs retrieved' : 'Mystery', tone: traceOn ? 'good' : 'bad' },
            { label: 'Time to diagnose', value: traceOn && evalOn ? '30 seconds' : 'Days', tone: traceOn && evalOn ? 'good' : 'bad' },
          ],
          logs: [
            evalOn
              ? '[eval] faithfulness=0.15 (< 0.80 threshold) -> Slack alert sent'
              : '[eval] disabled — hallucination undetected',
            traceOn
              ? '[inspector] culprit identified: vector-retrieval returned 0 docs'
              : '[inspector] cannot reproduce without saved prompt trace',
          ],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Challenge: Catch the hallucinated refund promise automatically and make its root cause visible in seconds.',
      hint: 'Enable both Trace capture and Faithfulness evals, then run the simulation.',
      check: (v) => v.tracing === 'on' && v.evals === 'on',
      successMessage: 'Verified! Traces tell you WHY an AI answer failed, and evals tell you WHEN it failed—before customers notice.',
    },
  },

  vercel: {
    toolId: 'vercel',
    title: 'Push a Git branch and get a live Preview URL',
    subtitle: 'See how Git-triggered deploys turn every pull request into a shareable website.',
    actionLabel: 'Push commit',
    simplification: 'Condenses npm install, build, and global CDN distribution into 3 clear steps.',
    actors: [
      { id: 'git', label: 'GitHub PR', sublabel: 'Branch commit' },
      { id: 'build', label: 'Vercel Build', sublabel: 'Compiles app' },
      { id: 'edge', label: 'Global Edge URL', sublabel: 'HTTPS live site' },
    ],
    controls: [
      {
        id: 'branch',
        label: 'Git branch',
        hint: 'Feature branches get Preview URLs; main updates production',
        defaultValue: 'feature',
        options: [
          { value: 'feature', label: 'feature/new-hero (Preview)' },
          { value: 'main', label: 'main (Production)' },
        ],
      },
      {
        id: 'env',
        label: 'Env variables',
        hint: 'Secrets like API keys live in Vercel settings, never in Git',
        defaultValue: 'missing',
        options: [
          { value: 'missing', label: 'Missing API key' },
          { value: 'set', label: 'Configured securely' },
        ],
      },
    ],
    buildSteps: (v) => {
      const prod = v.branch === 'main';
      const envOk = v.env === 'set';
      const url = prod ? 'https://myapp.com' : 'https://myapp-git-new-hero.vercel.app';
      const code = `# No server setup needed. Push your branch:
git push origin ${prod ? 'main' : 'feature/new-hero'}

# Environment variables are injected securely at build & runtime:
${envOk ? 'ANTHROPIC_API_KEY=sk-ant-•••• (set in Vercel Dashboard)' : '# ERROR: ANTHROPIC_API_KEY is not set in Vercel Project Settings'}`;

      return [
        {
          title: 'GitHub webhook notifies Vercel',
          say: `You (or Devin) push a commit to ${prod ? 'main' : 'feature/new-hero'}. GitHub notifies Vercel automatically within 1 second.`,
          sourceUrl: 'https://vercel.com/docs/deployments/preview-deployments',
          sourceLabel: 'Vercel docs: Preview deployments',
          states: {
            git: 'Commit pushed',
            build: 'Queued build',
            edge: 'Previous version',
          },
          active: ['git', 'build'],
          dashboardTitle: 'Vercel · Deployment Pipeline',
          metrics: [
            { label: 'Target', value: prod ? 'Production' : 'Preview URL', tone: prod ? 'warn' : 'good' },
            { label: 'Env secrets', value: envOk ? 'Injected' : 'Missing key!', tone: envOk ? 'good' : 'bad' },
            { label: 'Build time', value: 'Running…' },
          ],
          logs: [
            `[git] push detected on ${prod ? 'main' : 'feature/new-hero'}`,
            '[vercel] cloning commit & running vite build...',
          ],
          codeSnippet: code,
        },
        {
          title: 'Build runs with environment variables',
          say: envOk
            ? 'Vercel builds the bundle cleanly in 18 seconds and injects your encrypted API key without it ever touching Git.'
            : 'The build fails immediately because ANTHROPIC_API_KEY is missing from Vercel’s Environment Variables settings.',
          sourceUrl: 'https://vercel.com/docs/environment-variables',
          sourceLabel: 'Vercel docs: Environment variables',
          states: {
            git: envOk ? 'Check green' : 'Check failed',
            build: envOk ? 'Built in 18s' : 'Failed (missing env)',
            edge: envOk ? 'Distributing…' : 'Unchanged (safe)',
          },
          active: ['build'],
          dashboardTitle: 'Vercel · Build Output',
          metrics: [
            { label: 'Build status', value: envOk ? 'Ready (18s)' : 'Error', tone: envOk ? 'good' : 'bad' },
            { label: 'Live site', value: envOk ? 'Updating' : 'Protected (old version stays up)', tone: 'good' },
            { label: 'Cost', value: '$0 (Hobby tier)', tone: 'good' },
          ],
          logs: envOk
            ? ['[build] ✓ built in 18.2s', '[edge] uploaded static assets + serverless routes']
            : ['[error] Missing required env var: ANTHROPIC_API_KEY', '[vercel] aborted deploy — production site untouched'],
          codeSnippet: code,
        },
        {
          title: envOk ? 'Live URL posted right on the PR' : 'Fix env vars and redeploy',
          say: envOk
            ? prod
              ? `Production is live at ${url}.`
              : `Vercel posts ${url} as a comment on your PR so anyone on your team can test the changes before merging.`
            : 'Add the key once in Vercel Project Settings -> Environment Variables, and the next push goes live automatically.',
          sourceUrl: 'https://vercel.com/docs/deployments/overview',
          sourceLabel: 'Vercel docs: Deployments overview',
          states: {
            git: envOk ? 'Preview link posted' : 'Blocked',
            build: envOk ? 'Complete' : 'Needs env var',
            edge: envOk ? url : 'Not deployed',
          },
          active: envOk ? ['edge', 'git'] : ['build'],
          dashboardTitle: 'Vercel · Deployment Result',
          metrics: [
            { label: 'URL', value: envOk ? (prod ? 'myapp.com' : 'Preview live') : 'None', tone: envOk ? 'good' : 'bad' },
            { label: 'Safe to share', value: envOk && !prod ? 'Yes (isolated preview)' : envOk ? 'Live to all users' : 'No', tone: envOk ? 'good' : 'warn' },
            { label: 'SSL / HTTPS', value: envOk ? 'Automatic' : '—', tone: 'good' },
          ],
          logs: envOk
            ? [`[vercel] Live at ${url}`, '[github] posted preview link on PR comment']
            : ['[tip] Configure env vars in Vercel settings and click Redeploy'],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Challenge: Deploy a safe, shareable Preview URL for a feature branch without breaking production.',
      hint: 'Keep the branch on feature/new-hero and set Env variables to Configured securely.',
      check: (v) => v.branch === 'feature' && v.env === 'set',
      successMessage: 'Awesome! Preview URLs let you click through every PR on a real URL before a single user sees it in production.',
    },
  },

  'devin-on-modal': {
    toolId: 'devin',
    title: 'Combined Stack: Devin builds & deploys a GPU endpoint on Modal',
    subtitle: 'Watch how an AI agent (Devin) and serverless GPU compute (Modal) hand off work across GitHub.',
    actionLabel: 'Start combined workflow',
    simplification: 'Shows one end-to-end build loop from plain-English task to live Modal HTTPS endpoint.',
    actors: [
      { id: 'you', label: 'You', sublabel: 'Plain-English goal' },
      { id: 'devin', label: 'Devin', sublabel: 'Writes & tests code' },
      { id: 'github', label: 'GitHub', sublabel: 'PR & review' },
      { id: 'modal', label: 'Modal', sublabel: 'Autoscaling GPU' },
    ],
    controls: [
      {
        id: 'mode',
        label: 'Deploy approval',
        hint: 'Decide whether Devin deploys directly or opens a PR first',
        defaultValue: 'pr-first',
        options: [
          { value: 'pr-first', label: 'PR review first (recommended)' },
          { value: 'direct', label: 'Direct modal deploy' },
        ],
      },
    ],
    buildSteps: (v) => {
      const prFirst = v.mode === 'pr-first';
      const code = `# Written by Devin, deployed to Modal:
import modal

app = modal.App("whisper-transcriber")
image = modal.Image.debian_slim().pip_install("openai-whisper", "fastapi")

@app.function(image=image, gpu="T4", scaledown_window=60)
@modal.fastapi_endpoint(method="POST")
def transcribe(audio_url: str):
    return {"transcript": "Hello from Modal GPU!"}`;

      return [
        {
          title: 'You describe the outcome',
          say: 'You tell Devin: "Create a Modal Python endpoint that transcribes short audio clips on a T4 GPU and scales to zero when idle."',
          sourceUrl: 'https://modal.com/docs/guide/webhooks',
          sourceLabel: 'Modal docs: Web endpoints',
          states: { you: 'Sent goal', devin: 'Planning', github: 'Waiting', modal: 'Idle' },
          active: ['you', 'devin'],
          dashboardTitle: 'Combined Stack · Step 1 of 4',
          metrics: [
            { label: 'Who writes code', value: 'Devin', tone: 'good' },
            { label: 'Who runs GPUs', value: 'Modal', tone: 'good' },
            { label: 'Local GPU needed', value: 'None ($0)', tone: 'good' },
          ],
          logs: ['[you] "Build a Modal T4 endpoint that transcribes audio and scales to zero."'],
          codeSnippet: code,
        },
        {
          title: 'Devin writes & smoke-tests with modal run',
          say: 'Inside its sandbox VM, Devin writes transcribe.py and runs `modal run transcribe.py` to test against a real cloud T4 GPU.',
          sourceUrl: 'https://modal.com/docs/guide/cli',
          sourceLabel: 'Modal docs: CLI workflow',
          states: { you: 'Hands-free', devin: 'Running modal run', github: 'Branch ready', modal: '1 T4 test run' },
          active: ['devin', 'modal'],
          dashboardTitle: 'Combined Stack · Step 2 of 4',
          metrics: [
            { label: 'Test GPU', value: 'NVIDIA T4 (3.1s)', tone: 'good' },
            { label: 'Smoke test', value: 'Passed', tone: 'good' },
            { label: 'Test cost', value: '< $0.01', tone: 'good' },
          ],
          logs: [
            '$ modal run transcribe.py --audio-url sample.mp3',
            '[modal] container booted on T4 -> {"transcript": "Hello from Modal GPU!"}',
          ],
          codeSnippet: code,
        },
        {
          title: prFirst ? 'Devin opens a PR for your approval' : 'Devin runs modal deploy directly',
          say: prFirst
            ? 'Devin pushes the branch to GitHub with cost notes and test output. You review the 18 lines of Python and approve.'
            : 'Devin skips PR review and deploys immediately—faster for prototypes, but less human oversight for production.',
          sourceUrl: 'https://docs.devin.ai/product-guides/pull-requests',
          sourceLabel: 'Devin docs: Reviewing PRs',
          states: {
            you: prFirst ? 'Reviews & approves' : 'Notified after',
            devin: 'Waiting',
            github: prFirst ? 'PR #12 Approved' : 'Skipped',
            modal: prFirst ? 'Ready to deploy' : 'Deploying…',
          },
          active: prFirst ? ['github', 'you'] : ['devin', 'modal'],
          dashboardTitle: 'Combined Stack · Step 3 of 4',
          metrics: [
            { label: 'Human gate', value: prFirst ? 'Approved PR' : 'Bypassed', tone: prFirst ? 'good' : 'warn' },
            { label: 'Code size', value: '18 lines Python' },
            { label: 'Secrets in Git', value: '0 (uses Modal token)', tone: 'good' },
          ],
          logs: prFirst
            ? ['[github] PR #12 opened with smoke-test logs', '[you] Approved & merged PR #12']
            : ['[devin] running `modal deploy transcribe.py` directly'],
          codeSnippet: code,
        },
        {
          title: 'Live autoscaling GPU endpoint on Modal',
          say: 'Modal publishes a permanent HTTPS URL. Whenever a user uploads audio, a T4 GPU wakes up, transcribes it, and scales back to $0 when idle.',
          sourceUrl: 'https://modal.com/docs/guide/managing-deployments',
          sourceLabel: 'Modal docs: Managing deployments',
          states: {
            you: 'Has live URL',
            devin: 'Session complete',
            github: 'Merged on main',
            modal: 'Live · Scales to 0',
          },
          active: ['modal', 'you'],
          dashboardTitle: 'Modal Dashboard · whisper-transcriber',
          metrics: [
            { label: 'Endpoint', value: 'HTTPS Live', tone: 'good' },
            { label: 'Idle cost', value: '$0.00/sec', tone: 'good' },
            { label: 'Time to build', value: '~10 minutes', tone: 'good' },
          ],
          logs: [
            '[modal] ✓ Created web function transcribe => https://acme--whisper-transcriber.modal.run',
            '[modal] 0 containers active while idle ($0.00/sec)',
          ],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Challenge: Complete the Devin + Modal workflow with a safe human review gate before production deployment.',
      hint: 'Keep Deploy approval set to PR review first and step all the way to the live endpoint.',
      check: (v) => v.mode === 'pr-first',
      successMessage: 'Verified! Using GitHub PRs between Devin and Modal gives you autonomous speed with human control.',
    },
  },
};
