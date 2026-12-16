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
    title: 'Example: Turn a photo black-and-white in the cloud',
    subtitle: 'Click "Run photo job" to see how Modal wakes up a cloud computer, does the job, and turns off so you pay $0 when idle.',
    actionLabel: 'Run photo job',
    simplification: 'Shows 1 cloud machine for clarity. In real life, Modal can wake up 100 machines at once if 100 people upload photos together.',
    actors: [
      { id: 'caller', label: 'You', sublabel: 'Send a photo' },
      { id: 'plane', label: 'Modal', sublabel: 'Finds a machine' },
      { id: 'box', label: 'Cloud Machine', sublabel: 'Runs your Python' },
    ],
    controls: [
      {
        id: 'min_containers',
        label: 'Keep 1 awake? (min_containers)',
        hint: '0 = $0 while idle · 1 = always ready',
        defaultValue: '0',
        options: [
          { value: '0', label: '0 (sleep when idle)' },
          { value: '1', label: '1 (stay awake)' },
        ],
      },
      {
        id: 'gpu',
        label: 'Machine power (gpu)',
        hint: 'Normal CPU vs fast GPU',
        defaultValue: 'T4',
        options: [
          { value: 'None', label: 'Normal CPU' },
          { value: 'T4', label: 'Fast GPU (T4)' },
        ],
      },
    ],
    buildSteps: (v) => {
      const warm = v.min_containers === '1';
      const isGpu = v.gpu === 'T4';
      const wakeTime = isGpu ? '3 seconds' : '1.5 seconds';
      const workTime = isGpu ? '0.3 seconds' : '1.8 seconds';
      const code = `import modal

app = modal.App("photo-filter")

@app.function(${isGpu ? 'gpu="T4", ' : ''}min_containers=${v.min_containers})
def make_black_and_white(photo):
    return photo.convert("grayscale")`;

      return [
        {
          title: 'Before you send a photo',
          say: warm
            ? 'Because min_containers=1, one cloud machine is already awake and waiting for your photo.'
            : 'Because min_containers=0, zero machines are running right now. Your bill is $0.00.',
          sourceUrl: 'https://modal.com/docs/guide/cold-start',
          sourceLabel: 'Modal docs: Cold starts',
          states: {
            caller: 'Holding photo',
            plane: 'Listening',
            box: warm ? 'Awake & waiting' : 'Asleep ($0)',
          },
          active: warm ? ['box'] : ['plane'],
          dashboardTitle: 'Modal Dashboard · photo-filter',
          metrics: [
            { label: 'Machines awake', value: warm ? '1 awake' : '0 asleep', tone: warm ? 'good' : 'neutral' },
            { label: 'Cost right now', value: warm ? 'Paying pennies' : '$0.00', tone: warm ? 'warn' : 'good' },
            { label: 'Hardware', value: isGpu ? 'Fast GPU (T4)' : 'Normal CPU' },
          ],
          logs: [
            warm
              ? '✓ 1 machine is awake and waiting for work'
              : '• 0 machines running — billing is paused at $0.00',
          ],
          codeSnippet: code,
        },
        {
          title: 'You upload a photo',
          say: warm
            ? 'You send the photo. Modal hands it straight to the awake machine—no waiting!'
            : `You send the photo. Since all machines were asleep, Modal takes ${wakeTime} to wake one up (this is called a "cold start").`,
          sourceUrl: 'https://modal.com/docs/guide/cold-start',
          sourceLabel: 'Modal docs: Waking containers',
          states: {
            caller: 'Sent photo',
            plane: warm ? 'Sent instantly' : 'Waking machine…',
            box: warm ? 'Got photo!' : `Waking (${wakeTime})`,
          },
          active: ['caller', 'plane', 'box'],
          dashboardTitle: 'Modal Dashboard · photo-filter',
          metrics: [
            { label: 'Wait to start', value: warm ? 'Instant (0.01s)' : `${wakeTime} (cold)`, tone: warm ? 'good' : 'warn' },
            { label: 'Machines awake', value: '1', tone: 'good' },
            { label: 'Job status', value: 'Starting' },
          ],
          logs: warm
            ? ['> Photo uploaded (cat.jpg)', '✓ Handed to awake machine in 0.01s']
            : ['> Photo uploaded (cat.jpg)', `• Waking up a fresh cloud machine (${wakeTime})...`],
          codeSnippet: code,
        },
        {
          title: 'Machine converts the photo',
          say: `The cloud machine turns your photo black-and-white in ${workTime} and sends it right back to you.`,
          sourceUrl: 'https://modal.com/docs/guide/gpu',
          sourceLabel: 'Modal docs: GPUs',
          states: {
            caller: 'Got B&W photo!',
            plane: 'Done',
            box: `Finished in ${workTime}`,
          },
          active: ['box', 'caller'],
          dashboardTitle: 'Modal Dashboard · photo-filter',
          metrics: [
            { label: 'Work time', value: workTime, tone: 'good' },
            { label: 'Result', value: 'cat_bw.jpg ✓', tone: 'good' },
            { label: 'Job cost', value: '< $0.001', tone: 'good' },
          ],
          logs: [
            `• Running make_black_and_white(cat.jpg) on ${isGpu ? 'GPU' : 'CPU'}...`,
            `✓ Done in ${workTime} — sent cat_bw.jpg back to you`,
          ],
          codeSnippet: code,
        },
        {
          title: 'No more photos arrive',
          say: warm
            ? 'After 1 minute of quiet, Modal keeps 1 machine awake because you set min_containers=1.'
            : 'After 1 minute of quiet, Modal turns the machine back off automatically. You pay $0.00 again.',
          sourceUrl: 'https://modal.com/docs/guide/scale',
          sourceLabel: 'Modal docs: Scale to zero',
          states: {
            caller: 'Happy',
            plane: 'Quiet',
            box: warm ? 'Staying awake' : 'Back to sleep ($0)',
          },
          active: ['box'],
          dashboardTitle: 'Modal Dashboard · photo-filter',
          metrics: [
            { label: 'Machines awake', value: warm ? '1 (warm)' : '0 (asleep)', tone: 'good' },
            { label: 'Idle cost', value: warm ? 'Small fee' : '$0.00', tone: warm ? 'warn' : 'good' },
            { label: 'Next photo wait', value: warm ? 'Instant!' : wakeTime, tone: warm ? 'good' : 'neutral' },
          ],
          logs: warm
            ? ['• Quiet for 60s — keeping 1 machine warm for instant next reply']
            : ['• Quiet for 60s — turning machine off', '✓ 0 machines active ($0.00/sec)'],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Try it: The user waited 3 seconds for the first photo to start. Change one switch so it starts instantly, then run the job.',
      hint: 'Switch "Keep 1 awake? (min_containers)" to 1 (stay awake).',
      check: (v) => v.min_containers === '1',
      successMessage: 'Nice! Keeping 1 machine awake skips the 3-second wake-up pause—great when users need instant replies.',
    },
  },

  devin: {
    toolId: 'devin',
    title: 'Example: Ask Devin to add a Dark Mode button to your site',
    subtitle: 'See the difference between giving Devin a vague request versus a clear 3-line brief.',
    actionLabel: 'Give task to Devin',
    simplification: 'Condenses a ~5-minute coding session into 4 simple checkpoints you can click through.',
    actors: [
      { id: 'you', label: 'You', sublabel: 'Describe what you want' },
      { id: 'devin', label: 'Devin’s Computer', sublabel: 'Writes & tests code' },
      { id: 'github', label: 'GitHub', sublabel: 'Shows changes to approve' },
    ],
    controls: [
      {
        id: 'clarity',
        label: 'Your instructions',
        hint: 'Vague idea vs clear details',
        defaultValue: 'vague',
        options: [
          { value: 'vague', label: 'Vague ("make site nicer")' },
          { value: 'clear', label: 'Clear ("Moon button top-right")' },
        ],
      },
      {
        id: 'tests',
        label: 'Self-check',
        hint: 'Should Devin click the button to test it first?',
        defaultValue: 'on',
        options: [
          { value: 'on', label: 'Test in browser first' },
          { value: 'off', label: 'Skip testing' },
        ],
      },
    ],
    buildSteps: (v) => {
      const clear = v.clarity === 'clear';
      const tests = v.tests === 'on';
      const brief = clear
        ? `Please add a Dark Mode button to my website:
1. Put a small Moon icon in the top-right header.
2. Clicking it switches background to dark and text to white.
3. Remember the choice if I refresh the page.`
        : `Please make my website look nicer and add dark mode.`;

      return [
        {
          title: 'Devin reads your message & makes a plan',
          say: clear
            ? 'Devin knows exactly where the button goes and how it should behave—so it makes a crystal-clear plan.'
            : 'Your message didn’t say where to put the button or what colors to use, so Devin has to guess.',
          sourceUrl: 'https://docs.devin.ai/get-started/first-run',
          sourceLabel: 'Devin docs: Writing clear tasks',
          states: {
            you: 'Sent message',
            devin: clear ? 'Clear 3-step plan' : 'Guessing what you mean…',
            github: 'Waiting',
          },
          active: ['you', 'devin'],
          dashboardTitle: 'Devin · Planning',
          metrics: [
            { label: 'Brief clarity', value: clear ? 'Crystal clear' : 'Too vague', tone: clear ? 'good' : 'warn' },
            { label: 'Guesswork', value: clear ? 'None' : 'High', tone: clear ? 'good' : 'warn' },
            { label: 'Your laptop', value: 'Untouched', tone: 'good' },
          ],
          logs: clear
            ? [
                '> Plan: 1. Add Moon button to top-right header',
                '> Plan: 2. Toggle light/dark colors + save in browser storage',
                '> Plan: 3. Open browser and click it to verify',
              ]
            : ['> Hmm, user didn’t say where the button goes. Guessing bottom footer...'],
          codeSnippet: brief,
        },
        {
          title: 'Devin writes the code on its own cloud computer',
          say: clear
            ? 'Devin edits your Header and CSS files on its own cloud computer while you work on other things.'
            : 'Devin puts a giant button in the footer and forgets to save your preference when you refresh.',
          sourceUrl: 'https://docs.devin.ai/product-guides/workspace',
          sourceLabel: 'Devin docs: Workspace',
          states: {
            you: 'Free to do other work',
            devin: 'Editing files',
            github: 'Drafting changes',
          },
          active: ['devin'],
          dashboardTitle: 'Devin · Coding',
          metrics: [
            { label: 'Files edited', value: clear ? 'Header.tsx, styles.css' : 'Footer.tsx' },
            { label: 'Remembers refresh', value: clear ? 'Yes ✓' : 'Forgot ✗', tone: clear ? 'good' : 'bad' },
            { label: 'Status', value: 'Writing code' },
          ],
          logs: clear
            ? ['• Added Moon icon button to top-right Header', '• Saved theme choice to localStorage']
            : ['• Added "Dark Mode" button to Footer', '! Did not save theme on page refresh'],
          codeSnippet: brief,
        },
        {
          title: 'Devin tests the button in its browser',
          say: tests
            ? clear
              ? 'Devin opens your site in its own browser, clicks the Moon icon, refreshes the page, and confirms Dark Mode works!'
              : 'Devin clicks its footer button and sees it changes colors—it doesn’t realize you wanted it in the header.'
            : 'Testing was turned off, so Devin sends the code without even clicking the button once.',
          sourceUrl: 'https://docs.devin.ai/product-guides/testing',
          sourceLabel: 'Devin docs: Testing',
          states: {
            you: 'Waiting',
            devin: tests ? 'Clicked & checked ✓' : 'Skipped check',
            github: 'Ready to share',
          },
          active: ['devin'],
          dashboardTitle: 'Devin · Built-in Browser',
          metrics: [
            { label: 'Button clicked', value: tests ? 'Yes ✓' : 'Not tested', tone: tests ? 'good' : 'warn' },
            { label: 'Errors found', value: tests ? '0' : 'Unknown', tone: tests ? 'good' : 'warn' },
            { label: 'Ready for you', value: clear && tests ? 'Yes!' : 'Needs fixes', tone: clear && tests ? 'good' : 'warn' },
          ],
          logs: tests
            ? ['• Opened http://localhost:5173 in browser', '✓ Clicked Moon button -> screen turned dark cleanly']
            : ['! Skipped browser verification'],
          codeSnippet: brief,
        },
        {
          title: 'Devin opens a Pull Request for your approval',
          say:
            clear && tests
              ? 'Devin sends you a clean Pull Request on GitHub. Nothing goes live until you look at it and click Approve!'
              : 'Devin sends a Pull Request, but you have to reply asking it to move the button and fix the missing pieces.',
          sourceUrl: 'https://docs.devin.ai/product-guides/pull-requests',
          sourceLabel: 'Devin docs: Pull requests',
          states: {
            you: clear && tests ? 'Clicks Approve ✓' : 'Asks for fixes',
            devin: 'Done',
            github: clear && tests ? 'PR ready to merge' : 'PR needs rework',
          },
          active: ['github', 'you'],
          dashboardTitle: 'GitHub · Pull Request #12',
          metrics: [
            { label: 'Result', value: clear && tests ? 'Spot on ✓' : 'Missed mark', tone: clear && tests ? 'good' : 'bad' },
            { label: 'Your review time', value: clear && tests ? '1 minute' : '15 minutes', tone: clear && tests ? 'good' : 'warn' },
            { label: 'Safe?', value: 'Waits for your OK', tone: 'good' },
          ],
          logs: [
            '• Opened Pull Request #12: "Add Dark Mode button"',
            clear && tests
              ? '✓ You reviewed the preview and clicked Merge!'
              : '• You commented: "Please move this to the top-right header and remember on refresh."',
          ],
          codeSnippet: brief,
        },
      ];
    },
    challenge: {
      prompt: 'Try it: Make Devin deliver the exact Dark Mode button on the first try with zero back-and-forth.',
      hint: 'Choose Clear instructions AND keep "Test in browser first" turned on.',
      check: (v) => v.clarity === 'clear' && v.tests === 'on',
      successMessage: 'Exactly! Clear instructions + self-testing is the secret to getting great work from any AI agent.',
    },
  },

  claude: {
    toolId: 'claude',
    title: 'Example: Sort customer emails into URGENT or NORMAL',
    subtitle: 'See how a clear instruction and low creativity turn a chatbot into a reliable sorting tool.',
    actionLabel: 'Sort email',
    simplification: 'Shows one email sorting call so you can clearly see how instructions and temperature change the answer.',
    actors: [
      { id: 'app', label: 'Your Inbox App', sublabel: 'Sends email text' },
      { id: 'api', label: 'Claude', sublabel: 'Reads & decides' },
      { id: 'out', label: 'Label Applied', sublabel: 'URGENT or NORMAL' },
    ],
    controls: [
      {
        id: 'system',
        label: 'Your instruction',
        hint: 'Loose chat vs strict 1-word rule',
        defaultValue: 'loose',
        options: [
          { value: 'loose', label: 'Loose ("help with this")' },
          { value: 'structured', label: 'Strict ("reply URGENT or NORMAL")' },
        ],
      },
      {
        id: 'temp',
        label: 'Creativity (temperature)',
        hint: '0.0 = same every time · 0.9 = varied',
        defaultValue: '0.9',
        options: [
          { value: '0.0', label: '0.0 (consistent)' },
          { value: '0.9', label: '0.9 (creative)' },
        ],
      },
    ],
    buildSteps: (v) => {
      const strict = v.system === 'structured';
      const steady = v.temp === '0.0';
      const code = `// Email: "Help! I was charged twice for my order!"
const reply = await claude.ask({
  instruction: ${strict ? '"Reply with ONLY one word: URGENT or NORMAL."' : '"Help me with this customer email."'},
  temperature: ${v.temp}
});`;

      return [
        {
          title: 'Your app sends the email to Claude',
          say: strict
            ? 'Your app sends the email ("I was charged twice!") with a strict rule: reply with ONLY "URGENT" or "NORMAL".'
            : 'Your app sends the email with a loose rule ("Help me with this"), so Claude will write a chatty paragraph.',
          sourceUrl: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/system-prompts',
          sourceLabel: 'Claude docs: System prompts',
          states: { app: 'Sent email', api: 'Reading…', out: 'Waiting' },
          active: ['app', 'api'],
          dashboardTitle: 'Email Sorter · Step 1',
          metrics: [
            { label: 'Rule style', value: strict ? '1-word strict' : 'Loose chat', tone: strict ? 'good' : 'warn' },
            { label: 'Creativity', value: steady ? '0.0 (steady)' : '0.9 (varied)', tone: steady ? 'good' : 'warn' },
            { label: 'Cost', value: '$0.0002', tone: 'good' },
          ],
          logs: [
            '> Email: "Help! I was charged twice for my order!"',
            strict ? '• Rule: Reply with ONLY URGENT or NORMAL' : '• Rule: Help me with this email',
          ],
          codeSnippet: code,
        },
        {
          title: 'Claude writes its reply',
          say: strict
            ? 'Claude follows your rule and replies with one clean word: "URGENT".'
            : 'Claude writes a friendly 3-sentence paragraph instead of a simple label.',
          sourceUrl: 'https://docs.anthropic.com/en/api/messages',
          sourceLabel: 'Claude docs: Messages API',
          states: { app: 'Waiting', api: strict ? 'Replied: URGENT' : 'Wrote paragraph', out: 'Checking…' },
          active: ['api'],
          dashboardTitle: 'Claude Reply',
          metrics: [
            { label: 'Speed', value: '0.4 seconds', tone: 'good' },
            { label: 'Repeatable?', value: steady ? 'Yes (100%)' : 'Changes each time', tone: steady ? 'good' : 'warn' },
            { label: 'Format', value: strict ? 'Exact label ✓' : 'Long text', tone: strict ? 'good' : 'bad' },
          ],
          logs: strict
            ? ['✓ Claude replied: "URGENT"']
            : ['• Claude replied: "Oh no! That sounds frustrating. You should refund them right away..."'],
          codeSnippet: code,
        },
        {
          title: 'Your inbox tries to tag the email',
          say: strict
            ? 'Your inbox sees the exact word "URGENT" and automatically moves the email to the top of your support queue!'
            : 'Your inbox expected "URGENT" or "NORMAL", got a whole paragraph, and failed to tag the email.',
          sourceUrl: 'https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/increase-consistency',
          sourceLabel: 'Claude docs: Consistency',
          states: { app: 'Done', api: 'Done', out: strict ? 'Tagged URGENT ✓' : 'Failed to tag ✗' },
          active: ['out'],
          dashboardTitle: 'Inbox Result',
          metrics: [
            { label: 'Auto-tagged?', value: strict ? 'Yes — URGENT ✓' : 'Failed ✗', tone: strict ? 'good' : 'bad' },
            { label: 'Consistency', value: steady ? 'High ✓' : 'Unpredictable', tone: steady ? 'good' : 'warn' },
            { label: 'Human work saved', value: strict ? '100%' : '0%', tone: strict ? 'good' : 'bad' },
          ],
          logs: strict
            ? ['✓ Moved email to URGENT folder automatically']
            : ['! Error: Could not match paragraph to URGENT or NORMAL folder'],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Try it: Make your inbox tag the email as URGENT cleanly and consistently every single time.',
      hint: 'Pick the Strict 1-word instruction AND set Creativity to 0.0 (consistent).',
      check: (v) => v.system === 'structured' && v.temp === '0.0',
      successMessage: 'Got it! Clear output rules + low temperature turn an AI model into a dependable part of your app.',
    },
  },

  supabase: {
    toolId: 'supabase',
    title: 'Example: Search your company handbook for "days off"',
    subtitle: 'See why meaning-based search (vectors) finds the right doc even when exact words don’t match—and why the privacy lock matters.',
    actionLabel: 'Search handbook',
    simplification: 'Simulates a tiny 2-company handbook table so you can see both smart search and privacy protection clearly.',
    actors: [
      { id: 'user', label: 'Employee', sublabel: 'Searches "days off"' },
      { id: 'rls', label: 'Privacy Lock', sublabel: 'Row Level Security' },
      { id: 'pg', label: 'Supabase DB', sublabel: 'Stores company docs' },
    ],
    controls: [
      {
        id: 'search',
        label: 'Search style',
        hint: 'Exact word match vs meaning match',
        defaultValue: 'keyword',
        options: [
          { value: 'keyword', label: 'Exact words' },
          { value: 'vector', label: 'By meaning (AI vectors)' },
        ],
      },
      {
        id: 'rls',
        label: 'Privacy lock (RLS)',
        hint: 'Block other companies’ private docs',
        defaultValue: 'off',
        options: [
          { value: 'off', label: 'OFF (unsafe)' },
          { value: 'on', label: 'ON (only my company)' },
        ],
      },
    ],
    buildSteps: (v) => {
      const smart = v.search === 'vector';
      const locked = v.rls === 'on';
      const code = smart
        ? `-- Meaning search (pgvector)
select title, content from handbook
${locked ? '-- Privacy Lock ON: only shows rows for your company' : '-- WARNING: Privacy Lock OFF!'}
order by meaning_distance(doc, "days off")
limit 1;`
        : `-- Exact word search
select title from handbook
where content contains "days off";`;

      return [
        {
          title: 'Employee types: "How many days off do I get?"',
          say: 'Your handbook page is actually titled "Annual Vacation Policy" (it never uses the phrase "days off").',
          sourceUrl: 'https://supabase.com/docs/guides/ai',
          sourceLabel: 'Supabase docs: AI & Vectors',
          states: {
            user: 'Asked "days off"',
            rls: locked ? 'Lock ON ✓' : 'Lock OFF!',
            pg: 'Ready',
          },
          active: ['user', 'rls'],
          dashboardTitle: 'Supabase · handbook table',
          metrics: [
            { label: 'User typed', value: '"days off"' },
            { label: 'Actual doc title', value: '"Annual Vacation"' },
            { label: 'Privacy lock', value: locked ? 'ON ✓' : 'OFF (risk!)', tone: locked ? 'good' : 'bad' },
          ],
          logs: [
            '> Alice (Company A) searched: "How many days off do I get?"',
            locked ? '✓ Privacy lock ON — hiding Company B’s private docs' : '! Privacy lock OFF — all companies’ docs are exposed!',
          ],
          codeSnippet: code,
        },
        {
          title: 'Supabase searches the handbook',
          say: smart
            ? 'AI meaning search understands that "days off" means "Annual Vacation" and finds the exact policy in 10 milliseconds!'
            : 'Exact word search looks for the literal letters "days off", doesn’t see them, and comes back empty.',
          sourceUrl: 'https://supabase.com/docs/guides/database/postgres/row-level-security',
          sourceLabel: 'Supabase docs: Row Level Security',
          states: {
            user: 'Waiting',
            rls: locked ? 'Protected ✓' : 'Leaked Company B!',
            pg: smart ? 'Found Vacation Policy!' : '0 matches',
          },
          active: ['rls', 'pg'],
          dashboardTitle: 'Supabase · Search Result',
          metrics: [
            { label: 'Found policy?', value: smart ? 'Yes! ✓' : 'Nothing found ✗', tone: smart ? 'good' : 'warn' },
            { label: 'Private leak?', value: locked ? 'None ✓' : 'LEAKED 1 doc!', tone: locked ? 'good' : 'bad' },
            { label: 'Speed', value: '0.01 seconds', tone: 'good' },
          ],
          logs: smart
            ? [
                '✓ Meaning match: "Annual Vacation Policy: 20 paid days per year."',
                locked ? '✓ Blocked Company B’s private handbook' : '! Alert: Returned Company B’s confidential handbook too!',
              ]
            : ['• Exact search found 0 rows containing "days off"'],
          codeSnippet: code,
        },
        {
          title: 'Answer shown to the employee',
          say:
            smart && locked
              ? 'Alice immediately gets her own company’s exact vacation policy—accurate and 100% private.'
              : !locked
              ? 'Uh oh—without the privacy lock, Alice could see another company’s private files.'
              : 'Exact word search missed the document because the phrasing didn’t match word-for-word.',
          sourceUrl: 'https://supabase.com/docs/guides/ai/vector-columns',
          sourceLabel: 'Supabase docs: Vector search',
          states: {
            user: smart && locked ? 'Got right answer ✓' : 'Problem!',
            rls: locked ? 'Safe' : 'Unsafe',
            pg: 'Done',
          },
          active: ['user'],
          dashboardTitle: 'Final Outcome',
          metrics: [
            { label: 'Helpful answer?', value: smart ? 'Yes ✓' : 'No ✗', tone: smart ? 'good' : 'warn' },
            { label: 'Data safe?', value: locked ? 'Yes ✓' : 'No ✗', tone: locked ? 'good' : 'bad' },
            { label: 'Cost', value: '$0 (Free tier)', tone: 'good' },
          ],
          logs: [
            smart && locked
              ? '✓ "You get 20 paid vacation days per year." (Source: Company A Handbook)'
              : '! Fix the search style and privacy lock above and try again.',
          ],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Try it: Find the "Annual Vacation" policy when someone searches "days off" AND keep other companies’ docs private.',
      hint: 'Switch Search style to "By meaning (AI vectors)" and turn Privacy lock ON.',
      check: (v) => v.search === 'vector' && v.rls === 'on',
      successMessage: 'Perfect! Meaning search finds answers even with different wording, and Row Level Security keeps every customer’s data private.',
    },
  },

  langfuse: {
    toolId: 'langfuse',
    title: 'Example: Find out why your chatbot gave wrong store hours',
    subtitle: 'See why a "flight recorder" (tracing) and automatic quality checks save you when an AI app goes live.',
    actionLabel: 'Replay customer chat',
    simplification: 'Shows one customer question so you can clearly see the difference between flying blind and having traces.',
    actors: [
      { id: 'app', label: 'Store Chatbot', sublabel: 'Replies to shopper' },
      { id: 'trace', label: 'Langfuse Recorder', sublabel: 'Saves every step' },
      { id: 'eval', label: 'Quality Check', sublabel: 'Spots wrong facts' },
    ],
    controls: [
      {
        id: 'tracing',
        label: 'Flight recorder (Tracing)',
        hint: 'Save the exact docs & prompt for every chat',
        defaultValue: 'off',
        options: [
          { value: 'off', label: 'OFF (no logs)' },
          { value: 'on', label: 'ON (record steps)' },
        ],
      },
      {
        id: 'evals',
        label: 'Auto fact-check (Evals)',
        hint: 'Alert you automatically if an answer looks wrong',
        defaultValue: 'off',
        options: [
          { value: 'off', label: 'OFF' },
          { value: 'on', label: 'ON (send alert)' },
        ],
      },
    ],
    buildSteps: (v) => {
      const rec = v.tracing === 'on';
      const check = v.evals === 'on';
      const code = `// Wrap your AI chat in 2 lines so Langfuse records every step:
const trace = langfuse.trace({ name: "store-hours-chat" });
trace.log({ question: "Are you open Sunday?", answer: "Yes, until 9pm!" });`;

      return [
        {
          title: 'Shopper asks: "Are you open on Sunday?"',
          say: 'Your store is closed on Sundays, but your chatbot accidentally replies: "Yes, open until 9pm!"',
          sourceUrl: 'https://langfuse.com/docs/tracing',
          sourceLabel: 'Langfuse docs: Tracing',
          states: {
            app: 'Gave wrong hours!',
            trace: rec ? 'Recorded all steps ✓' : 'Recorded nothing',
            eval: check ? 'Checking answer…' : 'Off',
          },
          active: ['app', 'trace'],
          dashboardTitle: 'Langfuse · Live Chat Log',
          metrics: [
            { label: 'Steps saved', value: rec ? '3 steps ✓' : '0 (blind)', tone: rec ? 'good' : 'bad' },
            { label: 'Speed', value: rec ? '1.2 seconds' : 'Unknown' },
            { label: 'Cost', value: rec ? '$0.001' : 'Unknown' },
          ],
          logs: rec
            ? [
                '• Step 1: Chatbot read an outdated 2023 webpage ("Open Sundays")',
                '• Step 2: Chatbot replied "Yes, open until 9pm!"',
              ]
            : ['• Chatbot replied, but nothing was saved. You have no idea why it said 9pm.'],
          codeSnippet: code,
        },
        {
          title: 'Spotting and fixing the mistake',
          say:
            rec && check
              ? 'Langfuse automatically flags the bad answer and shows you the outdated 2023 page it read—you fix it in 30 seconds!'
              : !rec
              ? 'Without recording, you cannot see what the chatbot read or why it lied.'
              : 'The mistake is logged, but without Auto fact-check you won’t notice until an angry shopper shows up at a closed door.',
          sourceUrl: 'https://langfuse.com/docs/scores/model-based-evals',
          sourceLabel: 'Langfuse docs: Auto-evals',
          states: {
            app: 'Live',
            trace: rec ? 'Found outdated page ✓' : 'Mystery',
            eval: check ? 'Alert sent! ✓' : 'Unnoticed',
          },
          active: ['trace', 'eval'],
          dashboardTitle: 'Langfuse · Quality Alert',
          metrics: [
            { label: 'Caught mistake?', value: check ? 'Yes — alerted! ✓' : 'Missed ✗', tone: check ? 'good' : 'bad' },
            { label: 'Found why?', value: rec ? 'Old 2023 page ✓' : 'No clue ✗', tone: rec ? 'good' : 'bad' },
            { label: 'Time to fix', value: rec && check ? '30 seconds' : 'Days', tone: rec && check ? 'good' : 'bad' },
          ],
          logs: [
            check ? '✓ Alert: Chatbot answer contradicted current store hours!' : '! No alert — mistake went unnoticed',
            rec ? '✓ Root cause visible: delete outdated 2023 hours page' : '! Turn on Tracing to see what the chatbot read',
          ],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Try it: Catch the wrong Sunday hours automatically AND see which outdated page caused it.',
      hint: 'Turn both Flight recorder (Tracing) and Auto fact-check (Evals) ON.',
      check: (v) => v.tracing === 'on' && v.evals === 'on',
      successMessage: 'Exactly right! Tracing shows you WHY something broke, and Evals warn you BEFORE customers complain.',
    },
  },

  vercel: {
    toolId: 'vercel',
    title: 'Example: Publish a new headline on your website',
    subtitle: 'See how Vercel gives every edit a private Preview Link so you can check it before visitors see it.',
    actionLabel: 'Save & publish',
    simplification: 'Condenses the build step into 3 clear moments so you can see Preview Links vs Live Production.',
    actors: [
      { id: 'git', label: 'GitHub', sublabel: 'Saves your edit' },
      { id: 'build', label: 'Vercel', sublabel: 'Builds website' },
      { id: 'edge', label: 'Live Link', sublabel: 'Opens in browser' },
    ],
    controls: [
      {
        id: 'branch',
        label: 'Where to publish',
        hint: 'Private preview vs public main site',
        defaultValue: 'feature',
        options: [
          { value: 'feature', label: 'Private preview link' },
          { value: 'main', label: 'Straight to live site' },
        ],
      },
      {
        id: 'env',
        label: 'Secret API key',
        hint: 'Stored safely in Vercel settings (never in code)',
        defaultValue: 'missing',
        options: [
          { value: 'missing', label: 'Forgot to add key' },
          { value: 'set', label: 'Saved in Vercel settings' },
        ],
      },
    ],
    buildSteps: (v) => {
      const prod = v.branch === 'main';
      const ok = v.env === 'set';
      const url = prod ? 'https://myshop.com' : 'https://myshop-preview-12.vercel.app';
      const code = `# You just save your edit to GitHub:
git push

# Vercel automatically builds & publishes it to:
${url}`;

      return [
        {
          title: 'You save your new headline to GitHub',
          say: 'The second you (or Devin) save a change to GitHub, Vercel notices automatically—no manual uploading.',
          sourceUrl: 'https://vercel.com/docs/deployments/preview-deployments',
          sourceLabel: 'Vercel docs: Preview links',
          states: { git: 'Edit saved', build: 'Starting build…', edge: 'Old headline' },
          active: ['git', 'build'],
          dashboardTitle: 'Vercel · Building Website',
          metrics: [
            { label: 'Destination', value: prod ? 'Public site' : 'Private preview', tone: prod ? 'warn' : 'good' },
            { label: 'Secret key', value: ok ? 'Saved ✓' : 'Missing ✗', tone: ok ? 'good' : 'bad' },
            { label: 'Setup needed', value: 'Zero' },
          ],
          logs: ['• New edit detected on GitHub', '• Vercel started building your website...'],
          codeSnippet: code,
        },
        {
          title: 'Vercel builds your website',
          say: ok
            ? 'Vercel builds your site in 15 seconds using your secret API key safely behind the scenes.'
            : 'The build stops because your secret API key wasn’t added in Vercel Settings—your existing live website stays completely safe!',
          sourceUrl: 'https://vercel.com/docs/environment-variables',
          sourceLabel: 'Vercel docs: Secret settings',
          states: { git: ok ? 'Green check ✓' : 'Red X ✗', build: ok ? 'Built in 15s ✓' : 'Stopped (missing key)', edge: ok ? 'Updating…' : 'Still safe' },
          active: ['build'],
          dashboardTitle: 'Vercel · Build Check',
          metrics: [
            { label: 'Build', value: ok ? 'Success ✓' : 'Stopped ✗', tone: ok ? 'good' : 'bad' },
            { label: 'Old live site', value: 'Never broken ✓', tone: 'good' },
            { label: 'Cost', value: '$0 (Free tier)', tone: 'good' },
          ],
          logs: ok
            ? ['✓ Website built in 15 seconds']
            : ['! Stopped: Missing secret API key in Vercel Settings', '✓ Your current live site was NOT affected'],
          codeSnippet: code,
        },
        {
          title: ok ? 'Your clickable link is ready!' : 'Add the key & try again',
          say: ok
            ? prod
              ? `Everyone visiting ${url} now sees your new headline immediately.`
              : `Vercel gives you a private link (${url}) so you can test the new headline on your phone before customers see it!`
            : 'Save your API key once in Vercel Project Settings, and every future push publishes automatically.',
          sourceUrl: 'https://vercel.com/docs/deployments/overview',
          sourceLabel: 'Vercel docs: Overview',
          states: { git: ok ? 'Link posted ✓' : 'Waiting', build: ok ? 'Done' : 'Needs key', edge: ok ? url : 'Not published' },
          active: ok ? ['edge'] : ['build'],
          dashboardTitle: 'Vercel · Result',
          metrics: [
            { label: 'Shareable link', value: ok ? 'Ready ✓' : 'None', tone: ok ? 'good' : 'bad' },
            { label: 'Safe to preview?', value: ok && !prod ? 'Yes (private) ✓' : ok ? 'Live to all' : 'No', tone: ok ? 'good' : 'warn' },
            { label: 'HTTPS lock', value: ok ? 'Automatic ✓' : '—', tone: 'good' },
          ],
          logs: ok ? [`✓ Ready at ${url}`] : ['• Tip: Switch Secret API key to "Saved in Vercel settings" and re-run'],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Try it: Publish a private Preview Link you can check on your phone without changing the live public site yet.',
      hint: 'Keep "Where to publish" on Private preview link AND set Secret API key to Saved in Vercel settings.',
      check: (v) => v.branch === 'feature' && v.env === 'set',
      successMessage: 'Awesome! Preview links let you click through every change safely before a single customer sees it.',
    },
  },

  'devin-on-modal': {
    toolId: 'devin',
    title: 'Example: Devin builds a voice-note transcriber on Modal',
    subtitle: 'Watch how Devin writes the code and Modal runs the cloud GPU—without you touching a server.',
    actionLabel: 'Watch them work together',
    simplification: 'Shows one simple 4-step handoff from your plain-English idea to a working live link.',
    actors: [
      { id: 'you', label: 'You', sublabel: 'Plain-English idea' },
      { id: 'devin', label: 'Devin', sublabel: 'Writes & tests Python' },
      { id: 'github', label: 'GitHub', sublabel: 'Your approval gate' },
      { id: 'modal', label: 'Modal', sublabel: 'Runs GPU & sleeps ($0)' },
    ],
    controls: [
      {
        id: 'mode',
        label: 'Approval step',
        hint: 'Review on GitHub before publishing?',
        defaultValue: 'pr-first',
        options: [
          { value: 'pr-first', label: 'Review on GitHub first (safer)' },
          { value: 'direct', label: 'Publish immediately' },
        ],
      },
    ],
    buildSteps: (v) => {
      const safe = v.mode === 'pr-first';
      const code = `import modal

app = modal.App("voice-notes")

@app.function(gpu="T4", min_containers=0)
@modal.fastapi_endpoint(method="POST")
def transcribe(audio_url: str):
    return {"text": "Remember to buy coffee beans!"}`;

      return [
        {
          title: 'You describe the goal',
          say: 'You tell Devin: "Build a link where I can send a voice memo and get back the text. Use Modal so it costs $0 when I’m not using it."',
          sourceUrl: 'https://modal.com/docs/guide/webhooks',
          sourceLabel: 'Modal docs: Web links',
          states: { you: 'Sent idea', devin: 'Planning', github: 'Waiting', modal: 'Asleep ($0)' },
          active: ['you', 'devin'],
          dashboardTitle: 'Devin + Modal · Step 1',
          metrics: [
            { label: 'Who writes code', value: 'Devin', tone: 'good' },
            { label: 'Who runs GPU', value: 'Modal', tone: 'good' },
            { label: 'Your laptop GPU', value: 'Not needed', tone: 'good' },
          ],
          logs: ['> You: "Build a voice-note transcriber on Modal that sleeps at $0 when idle."'],
          codeSnippet: code,
        },
        {
          title: 'Devin writes & tests on a real Modal GPU',
          say: 'Devin writes 10 lines of Python and tests it with a sample voice clip on Modal’s cloud GPU to make sure it works.',
          sourceUrl: 'https://modal.com/docs/guide/cli',
          sourceLabel: 'Modal docs: Testing',
          states: { you: 'Hands-free', devin: 'Testing clip', github: 'Draft ready', modal: 'Ran 3s GPU test' },
          active: ['devin', 'modal'],
          dashboardTitle: 'Devin + Modal · Step 2',
          metrics: [
            { label: 'Test result', value: 'Transcribed! ✓', tone: 'good' },
            { label: 'Test cost', value: '< $0.01', tone: 'good' },
            { label: 'Code length', value: '10 lines' },
          ],
          logs: ['• Devin ran test on sample.mp3', '✓ Modal replied: "Remember to buy coffee beans!"'],
          codeSnippet: code,
        },
        {
          title: safe ? 'You approve the Pull Request on GitHub' : 'Devin publishes straight to Modal',
          say: safe
            ? 'Devin shows you the 10 lines of code and test result on GitHub. You glance at it and click Approve.'
            : 'Devin skips GitHub review and publishes right away—faster, but you don’t get to check it first.',
          sourceUrl: 'https://docs.devin.ai/product-guides/pull-requests',
          sourceLabel: 'Devin docs: Reviews',
          states: {
            you: safe ? 'Approved ✓' : 'Notified after',
            devin: 'Done',
            github: safe ? 'Approved ✓' : 'Skipped',
            modal: safe ? 'Publishing…' : 'Published',
          },
          active: safe ? ['github', 'you'] : ['devin', 'modal'],
          dashboardTitle: 'Devin + Modal · Step 3',
          metrics: [
            { label: 'Human check', value: safe ? 'Yes ✓' : 'Skipped', tone: safe ? 'good' : 'warn' },
            { label: 'Secrets safe?', value: 'Yes ✓', tone: 'good' },
            { label: 'Ready', value: 'Almost live' },
          ],
          logs: safe
            ? ['• GitHub PR opened with test proof', '✓ You clicked Approve']
            : ['• Published directly to Modal without PR review'],
          codeSnippet: code,
        },
        {
          title: 'Your voice-note link is live!',
          say: 'Modal gives you a permanent HTTPS link. Send a voice note anytime—Modal wakes up, transcribes it, and goes back to $0.',
          sourceUrl: 'https://modal.com/docs/guide/managing-deployments',
          sourceLabel: 'Modal docs: Live apps',
          states: { you: 'Has live link ✓', devin: 'Finished', github: 'Saved', modal: 'Live · $0 idle' },
          active: ['modal', 'you'],
          dashboardTitle: 'Modal · voice-notes (Live)',
          metrics: [
            { label: 'Status', value: 'Live HTTPS ✓', tone: 'good' },
            { label: 'Idle cost', value: '$0.00', tone: 'good' },
            { label: 'Total time', value: '~10 minutes', tone: 'good' },
          ],
          logs: ['✓ Live at https://you--voice-notes.modal.run', '• Sleeping at $0.00 until your next voice note'],
          codeSnippet: code,
        },
      ];
    },
    challenge: {
      prompt: 'Try it: Run the full Devin + Modal handoff with a safe GitHub review step before going live.',
      hint: 'Keep Approval step on "Review on GitHub first (safer)" and step to the end.',
      check: (v) => v.mode === 'pr-first',
      successMessage: 'Great! Letting Devin code, GitHub hold the approval gate, and Modal run GPUs is one of the cleanest AI stacks you can build.',
    },
  },
};
