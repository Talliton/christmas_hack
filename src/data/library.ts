export type Layer = { id: string; name: string; what: string };
export type Tool = { id: string; name: string; layer: string; line: string; href?: string };
export type Link = { a: string; b: string; why: string; source?: string };

export const layers: Layer[] = [
  { id: 'models', name: 'Models', what: 'The brains. They read and write text, code and images, but do nothing until something calls them.' },
  { id: 'agents', name: 'Agents that do work', what: 'They use a model to take real steps: reading files, running commands and checking results.' },
  { id: 'compute', name: 'Places where code runs', what: 'Computers you rent by the second, so code and models have somewhere to run.' },
  { id: 'data', name: 'Data and memory', what: 'Where code, files and facts are kept, so nothing is lost when a program stops.' },
  { id: 'checks', name: 'Checking and monitoring', what: 'They show what happened, what broke and what it cost.' },
];

// Three per layer, in the order they sit on the map.
export const tools: Tool[] = [
  { id: 'claude', name: 'Claude', layer: 'models', line: 'Anthropic’s family of AI models.' },
  { id: 'gpt', name: 'GPT', layer: 'models', line: 'OpenAI’s family of AI models.' },
  { id: 'gemini', name: 'Gemini', layer: 'models', line: 'Google’s family of AI models.' },
  { id: 'claude-code', name: 'Claude Code', layer: 'agents', line: 'A coding agent from Anthropic that works in your project.' },
  { id: 'codex', name: 'Codex', layer: 'agents', line: 'A coding agent from OpenAI.' },
  { id: 'devin', name: 'Devin', layer: 'agents', line: 'Takes a coding task, works in its own computer and hands back a pull request.', href: '/tools/devin/' },
  { id: 'vercel', name: 'Vercel', layer: 'compute', line: 'Puts websites online and keeps them running.' },
  { id: 'cloudflare', name: 'Cloudflare', layer: 'compute', line: 'Runs small programs close to the people using them.' },
  { id: 'modal', name: 'Modal', layer: 'compute', line: 'Runs your Python in the cloud, starting computers when needed and stopping them after.', href: '/tools/modal/' },
  { id: 'supabase', name: 'Supabase', layer: 'data', line: 'A ready-made database, with sign-in and file storage.' },
  { id: 'github', name: 'GitHub', layer: 'data', line: 'Stores code, its history and proposed changes.' },
  { id: 'pinecone', name: 'Pinecone', layer: 'data', line: 'A database that finds text with a similar meaning.' },
  { id: 'sentry', name: 'Sentry', layer: 'checks', line: 'Tells you when your app breaks, and where.' },
  { id: 'langfuse', name: 'Langfuse', layer: 'checks', line: 'Records what your AI app asked and what came back.' },
  { id: 'wandb', name: 'Weights & Biases', layer: 'checks', line: 'Tracks experiments when you train a model.' },
];

export const links: Link[] = [
  { a: 'devin', b: 'modal', why: 'Devin can work inside a Modal sandbox, so it can use rented GPUs.', source: 'https://modal.com/blog/devin-outposts-run-devin-in-modal-sandoxes' },
  { a: 'devin', b: 'github', why: 'Devin reads your repository and opens pull requests in it.', source: 'https://docs.devin.ai/get-started/first-run' },
  { a: 'devin', b: 'sentry', why: 'Devin can look into errors that Sentry reports.', source: 'https://docs.devin.ai/essential-guidelines/when-to-use-devin' },
  { a: 'devin', b: 'cloudflare', why: 'Devin can also work inside a Cloudflare sandbox.', source: 'https://developers.cloudflare.com/sandbox/tutorials/devin-outposts/' },
  { a: 'claude', b: 'claude-code', why: 'Claude Code uses Claude models to do its thinking.' },
  { a: 'gpt', b: 'codex', why: 'Codex uses OpenAI’s models to do its thinking.' },
  { a: 'claude-code', b: 'github', why: 'It can work on code you keep in GitHub.' },
  { a: 'codex', b: 'github', why: 'It can work on code you keep in GitHub.' },
  { a: 'vercel', b: 'supabase', why: 'A website on Vercel can keep its data in Supabase.' },
  { a: 'vercel', b: 'github', why: 'Vercel can publish a site straight from a GitHub repository.' },
  { a: 'gpt', b: 'langfuse', why: 'Langfuse can record calls made to the model.' },
  { a: 'modal', b: 'wandb', why: 'A training job on Modal can report its progress to Weights & Biases.' },
  { a: 'gemini', b: 'pinecone', why: 'Pinecone can find facts to give the model before it answers.' },
];
