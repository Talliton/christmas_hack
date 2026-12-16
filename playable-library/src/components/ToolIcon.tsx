import React from 'react';

interface ToolIconProps {
  toolId: string;
  className?: string;
}

/**
 * Custom architectural geometric marks for all 32 landscape tools.
 * Crisp monochrome vector iconography—each symbol hints at the tool's job.
 */
export const ToolIcon: React.FC<ToolIconProps> = ({ toolId, className = 'w-5 h-5' }) => {
  switch (toolId) {
    // 01 Models
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'gpt':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="7.5" />
          <ellipse cx="12" cy="12" rx="3.2" ry="7.5" />
          <path d="M4.8 12h14.4" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c1.6 5.2 3.8 7.4 9 9-5.2 1.6-7.4 3.8-9 9-1.6-5.2-3.8-7.4-9-9 5.2-1.6 7.4-3.8 9-9z" />
        </svg>
      );
    case 'elevenlabs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.85" strokeLinecap="round">
          <path d="M5 10v4M9 6v12M13 8v8M17 5v14M21 10v4" />
        </svg>
      );
    case 'llama':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 3 21 8 21 16 12 21 3 16 3 8 12 3" />
          <path d="M12 21V12M21 8l-9 4-9-4" />
        </svg>
      );
    case 'whisper':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0014 0M12 18v3M9 21h6" />
        </svg>
      );
    case 'flux':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
          <circle cx="9" cy="9.5" r="1.5" />
          <path d="M20.5 15.5l-4.5-4.5-6.5 6.5" />
        </svg>
      );

    // 02 Agents
    case 'devin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="14" rx="2.5" />
          <path d="M7.5 9.5l2.5 2-2.5 2" />
          <path d="M12.5 13.5h4" />
          <path d="M8 21h8M12 18v3" />
        </svg>
      );
    case 'cursor':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 4l14 7-6.5 2L10 19.5 5 4z" />
          <path d="M15 15l4 4" />
        </svg>
      );
    case 'claude-code':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 7l5 5-5 5" />
          <path d="M12 17h7" />
          <path d="M17 5v4M15 7h4" />
        </svg>
      );
    case 'lovable':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20s-7-4.4-7-10a4.2 4.2 0 017-3.1A4.2 4.2 0 0119 10c0 5.6-7 10-7 10z" />
        </svg>
      );
    case 'n8n':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="12" cy="6" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
          <circle cx="12" cy="18" r="2.2" />
          <path d="M7 10.6l3.2-3.2M14 7.4l3.2 3.2M7 13.4l3.2 3.2M14 16.6l3.2-3.2" />
        </svg>
      );
    case 'langgraph':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="6" height="6" rx="1.5" />
          <rect x="15" y="4" width="6" height="6" rx="1.5" />
          <rect x="9" y="14" width="6" height="6" rx="1.5" />
          <path d="M9 7h6M6 10v2a2 2 0 002 2h1M18 10v2a2 2 0 01-2 2h-1" />
        </svg>
      );

    // 03 Compute
    case 'modal':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="4" width="7" height="7" rx="1.5" />
          <rect x="3" y="13" width="7" height="7" rx="1.5" />
          <path d="M14 16.5h7M17.5 13v7" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4L21 19H3L12 4z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="9" r="2.2" />
          <path d="M6 8.2v7.6M18 11.2c0 3.5-2.5 5-12 5" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="11" width="4" height="4" rx="0.6" />
          <rect x="10" y="11" width="4" height="4" rx="0.6" />
          <rect x="16" y="11" width="4" height="4" rx="0.6" />
          <rect x="10" y="5" width="4" height="4" rx="0.6" />
          <path d="M3 17.5c2 1.8 6 2.5 9.5 2.5 4.2 0 7.5-1.5 8.5-4.5" />
        </svg>
      );
    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 18h11a3.5 3.5 0 00.5-6.96A5.5 5.5 0 007.3 9.5 4 4 0 006.5 18z" />
        </svg>
      );
    case 'fly':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 3L10 14" />
          <path d="M21 3l-7 18-4-7-7-4 18-7z" />
        </svg>
      );
    case 'e2b':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3" strokeDasharray="3 2" />
          <path d="M9 10l2.5 2L9 14M13 14h2.5" />
        </svg>
      );

    // 04 Data
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
          <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
        </svg>
      );
    case 'pinecone':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2" />
          <circle cx="6" cy="13" r="2" />
          <circle cx="18" cy="13" r="2" />
          <circle cx="12" cy="19" r="2" />
          <path d="M10.8 6.6L7.2 11.4M13.2 6.6l3.6 4.8M7.6 14.3l2.8 3.3M16.4 14.3l-2.8 3.3M8 13h8" />
        </svg>
      );
    case 'notion':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="3.5" width="16" height="17" rx="2" />
          <path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" />
        </svg>
      );
    case 'postgres':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M3.5 9.5h17M9.5 9.5v10" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 3L5 13h6l-1 8 9-11h-6l0-7z" />
        </svg>
      );
    case 's3':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 7l8-4 8 4-8 4-8-4z" />
          <path d="M4 12l8 4 8-4M4 17l8 4 8-4" />
        </svg>
      );

    // 05 Monitoring
    case 'langfuse':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6h16M4 12h10M8 18h12" />
          <circle cx="17" cy="12" r="2" />
        </svg>
      );
    case 'sentry':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 4v5c0 4.8-3.4 8.2-8 9-4.6-.8-8-4.2-8-9V7l8-4z" />
          <path d="M12 8v4M12 15.5h.01" />
        </svg>
      );
    case 'braintrust':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12l2 2 4-4" />
          <rect x="4" y="4" width="16" height="16" rx="3" />
        </svg>
      );
    case 'posthog':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19h16M7 15v-4M12 15V7M17 15v-6" />
        </svg>
      );
    case 'datadog':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      );
    case 'helicone':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7.5v9M9.5 10.5c0-1.1 1.1-1.8 2.5-1.8s2.5.7 2.5 1.8c0 2-5 1-5 3 0 1.1 1.1 1.8 2.5 1.8s2.5-.7 2.5-1.8" />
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
