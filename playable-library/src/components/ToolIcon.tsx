import React from 'react';

interface ToolIconProps {
  toolId: string;
  className?: string;
}

/**
 * Custom architectural geometric marks inspired by museum iconography.
 * Zero borrowed vendor logos—each mark visually encodes what the tool does.
 */
export const ToolIcon: React.FC<ToolIconProps> = ({ toolId, className = 'w-5 h-5' }) => {
  switch (toolId) {
    case 'modal':
      // Stacked serverless compute blocks that scale
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="4" width="7" height="7" rx="1.5" />
          <rect x="3" y="13" width="7" height="7" rx="1.5" />
          <path d="M14 16.5h7M17.5 13v7" />
        </svg>
      );
    case 'devin':
      // Autonomous agent loop / sandbox node
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="14" rx="2.5" />
          <path d="M7.5 9.5l2.5 2-2.5 2" />
          <path d="M12.5 13.5h4" />
          <path d="M8 21h8M12 18v3" />
        </svg>
      );
    case 'claude':
      // Radiant sunburst reasoning star
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'gpt':
      // Interlocking orbital rings
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="7.5" />
          <ellipse cx="12" cy="12" rx="3.2" ry="7.5" />
          <path d="M4.8 12h14.4" />
        </svg>
      );
    case 'elevenlabs':
      // Minimal acoustic bars
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.85" strokeLinecap="round">
          <path d="M5 10v4M9 6v12M13 8v8M17 5v14M21 10v4" />
        </svg>
      );
    case 'llama':
      // Open-weight prism / local weights
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 3 21 8 21 16 12 21 3 16 3 8 12 3" />
          <path d="M12 21V12M21 8l-9 4-9-4" />
        </svg>
      );
    case 'cursor':
      // Precision cursor / editor chevron
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 4l14 7-6.5 2L10 19.5 5 4z" />
          <path d="M15 15l4 4" />
        </svg>
      );
    case 'claude-code':
      // Command line prompt + spark
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 7l5 5-5 5" />
          <path d="M12 17h7" />
          <path d="M17 5v4M15 7h4" />
        </svg>
      );
    case 'vercel':
      // Crisp deployment delta triangle
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4L21 19H3L12 4z" />
        </svg>
      );
    case 'github':
      // Branch & merge graph
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="9" r="2.2" />
          <path d="M6 8.2v7.6M18 11.2c0 3.5-2.5 5-12 5" />
        </svg>
      );
    case 'supabase':
      // Layered database + bolt
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
          <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
        </svg>
      );
    case 'pinecone':
      // Vector lattice points
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2" />
          <circle cx="6" cy="13" r="2" />
          <circle cx="18" cy="13" r="2" />
          <circle cx="12" cy="19" r="2" />
          <path d="M10.8 6.6L7.2 11.4M13.2 6.6l3.6 4.8M7.6 14.3l2.8 3.3M16.4 14.3l-2.8 3.3M8 13h8" />
        </svg>
      );
    case 'langfuse':
      // Trace waterfall spans
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6h16M4 12h10M8 18h12" />
          <circle cx="17" cy="12" r="2" />
        </svg>
      );
    case 'sentry':
      // Radar / alert shield
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 4v5c0 4.8-3.4 8.2-8 9-4.6-.8-8-4.2-8-9V7l8-4z" />
          <path d="M12 8v4M12 15.5h.01" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
};
