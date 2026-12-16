// Our own simple drawings. No company logos.
const p: Record<string, string> = {
  claude: 'M12 3v18M3 12h18M6 6l12 12M18 6L6 18', gpt: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 8l4 2.2v4.4L12 17l-4-2.4v-4.4z', gemini: 'M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z',
  'claude-code': 'M4 6l6 6-6 6M12 18h8', codex: 'M8 5L2 12l6 7M16 5l6 7-6 7', devin: 'M5 8h14v10H5zM12 8V4M9 12v2M15 12v2M2 12v3M22 12v3',
  vercel: 'M12 4l9 16H3z', cloudflare: 'M6 18a4 4 0 010-8 6 6 0 0111-1 4.500 4.500 0 011 9z', modal: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  supabase: 'M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0zM4 6c0 4 16 4 16 0M4 12c0 4 16 4 16 0', github: 'M7 4v16M7 14c0-5 10-2 10-8M17 6m-2.500 0a2.500 2.500 0 105 0 2.500 2.500 0 10-5 0', pinecone: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5M8 11h6',
  sentry: 'M12 3l10 18H2zM12 10v5M12 18v.1', langfuse: 'M4 19V5M4 19h16M8 15l4-5 3 3 5-7', wandb: 'M4 20V10M10 20V4M16 20v-7M22 20V8',
};
export default function Glyph({ id }: { id: string }) {
  return <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p[id]} /></svg>;
}
