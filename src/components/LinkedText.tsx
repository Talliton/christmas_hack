import React from 'react';
import { GLOSSARY } from '../data/glossary';

interface LinkedTextProps {
  text: string;
  onOpenGlossary?: (termId: string) => void;
  className?: string;
  dark?: boolean;
}

// Ordered longest-first so multi-word terms match before shorter substrings
const TERM_PATTERNS: Array<{ phrase: string; termId: string }> = [
  { phrase: 'Large Language Models', termId: 'llm' },
  { phrase: 'Large Language Model', termId: 'llm' },
  { phrase: 'Retrieval-Augmented Generation', termId: 'rag' },
  { phrase: 'Environment Variables', termId: 'env-var' },
  { phrase: 'Environment Variable', termId: 'env-var' },
  { phrase: 'environment variables', termId: 'env-var' },
  { phrase: 'environment variable', termId: 'env-var' },
  { phrase: 'Vector Databases', termId: 'vector-db' },
  { phrase: 'Vector Database', termId: 'vector-db' },
  { phrase: 'vector database', termId: 'vector-db' },
  { phrase: 'vector search', termId: 'vector-db' },
  { phrase: 'Context Window', termId: 'context-window' },
  { phrase: 'context window', termId: 'context-window' },
  { phrase: 'Pull Requests', termId: 'pull-request' },
  { phrase: 'Pull Request', termId: 'pull-request' },
  { phrase: 'pull requests', termId: 'pull-request' },
  { phrase: 'pull request', termId: 'pull-request' },
  { phrase: 'Cold Starts', termId: 'cold-start' },
  { phrase: 'Cold Start', termId: 'cold-start' },
  { phrase: 'cold starts', termId: 'cold-start' },
  { phrase: 'cold start', termId: 'cold-start' },
  { phrase: 'AI agents', termId: 'ai-agent' },
  { phrase: 'AI agent', termId: 'ai-agent' },
  { phrase: 'Autoscaling', termId: 'autoscaling' },
  { phrase: 'autoscaling', termId: 'autoscaling' },
  { phrase: 'Deployments', termId: 'deployment' },
  { phrase: 'Deployment', termId: 'deployment' },
  { phrase: 'deployments', termId: 'deployment' },
  { phrase: 'deployment', termId: 'deployment' },
  { phrase: 'Repositories', termId: 'repository' },
  { phrase: 'Repository', termId: 'repository' },
  { phrase: 'repositories', termId: 'repository' },
  { phrase: 'repository', termId: 'repository' },
  { phrase: 'Temperature', termId: 'temperature' },
  { phrase: 'temperature', termId: 'temperature' },
  { phrase: 'Serverless', termId: 'serverless' },
  { phrase: 'serverless', termId: 'serverless' },
  { phrase: 'Containers', termId: 'container' },
  { phrase: 'Container', termId: 'container' },
  { phrase: 'containers', termId: 'container' },
  { phrase: 'container', termId: 'container' },
  { phrase: 'Embeddings', termId: 'embedding' },
  { phrase: 'Embedding', termId: 'embedding' },
  { phrase: 'embeddings', termId: 'embedding' },
  { phrase: 'embedding', termId: 'embedding' },
  { phrase: 'Evaluations', termId: 'eval' },
  { phrase: 'Evaluation', termId: 'eval' },
  { phrase: 'evaluations', termId: 'eval' },
  { phrase: 'evaluation', termId: 'eval' },
  { phrase: 'Sandboxes', termId: 'sandbox' },
  { phrase: 'Sandbox', termId: 'sandbox' },
  { phrase: 'sandboxes', termId: 'sandbox' },
  { phrase: 'sandbox', termId: 'sandbox' },
  { phrase: 'Endpoints', termId: 'endpoint' },
  { phrase: 'Endpoint', termId: 'endpoint' },
  { phrase: 'endpoints', termId: 'endpoint' },
  { phrase: 'endpoint', termId: 'endpoint' },
  { phrase: 'pgvector', termId: 'vector-db' },
  { phrase: 'vectors', termId: 'embedding' },
  { phrase: 'vector', termId: 'embedding' },
  { phrase: 'Prompts', termId: 'prompt' },
  { phrase: 'Prompt', termId: 'prompt' },
  { phrase: 'prompts', termId: 'prompt' },
  { phrase: 'prompt', termId: 'prompt' },
  { phrase: 'Secrets', termId: 'secret' },
  { phrase: 'Secret', termId: 'secret' },
  { phrase: 'secrets', termId: 'secret' },
  { phrase: 'secret', termId: 'secret' },
  { phrase: 'Tokens', termId: 'tokens' },
  { phrase: 'Token', termId: 'tokens' },
  { phrase: 'tokens', termId: 'tokens' },
  { phrase: 'token', termId: 'tokens' },
  { phrase: 'Traces', termId: 'trace' },
  { phrase: 'Trace', termId: 'trace' },
  { phrase: 'traces', termId: 'trace' },
  { phrase: 'trace', termId: 'trace' },
  { phrase: 'Evals', termId: 'eval' },
  { phrase: 'Eval', termId: 'eval' },
  { phrase: 'evals', termId: 'eval' },
  { phrase: 'eval', termId: 'eval' },
  { phrase: 'repos', termId: 'repository' },
  { phrase: 'repo', termId: 'repository' },
  { phrase: 'LLMs', termId: 'llm' },
  { phrase: 'LLM', termId: 'llm' },
  { phrase: 'GPUs', termId: 'gpu' },
  { phrase: 'GPU', termId: 'gpu' },
  { phrase: 'APIs', termId: 'api' },
  { phrase: 'API', termId: 'api' },
  { phrase: 'RAG', termId: 'rag' },
  { phrase: 'PRs', termId: 'pull-request' },
  { phrase: 'PR', termId: 'pull-request' },
];

const PHRASE_TO_ID = new Map<string, string>(
  TERM_PATTERNS.map((p) => [p.phrase.toLowerCase(), p.termId])
);

const ESCAPED = TERM_PATTERNS.map((p) =>
  p.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
);

const MATCH_REGEX = new RegExp(`\\b(${ESCAPED.join('|')})\\b`, 'g');

export const LinkedText: React.FC<LinkedTextProps> = ({
  text,
  onOpenGlossary,
  className,
  dark = false,
}) => {
  if (!onOpenGlossary) {
    return <span className={className}>{text}</span>;
  }

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(MATCH_REGEX.source, 'g');

  while ((match = regex.exec(text)) !== null) {
    const start = match.index;
    const matchedWord = match[0];

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    const termId = PHRASE_TO_ID.get(matchedWord.toLowerCase());
    const entry = termId ? GLOSSARY[termId] : undefined;

    if (termId && entry) {
      parts.push(
        <button
          key={`${start}-${termId}`}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenGlossary(termId);
          }}
          title={`${entry.term}: ${entry.short}`}
          className={`inline font-medium border-b border-dotted transition-colors cursor-pointer ${
            dark
              ? 'text-white border-zinc-400 hover:border-white hover:text-emerald-300'
              : 'text-zinc-900 border-zinc-400 hover:border-zinc-950 hover:text-zinc-950'
          }`}
        >
          {matchedWord}
        </button>
      );
    } else {
      parts.push(matchedWord);
    }

    lastIndex = start + matchedWord.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <span className={className}>{parts}</span>;
};
