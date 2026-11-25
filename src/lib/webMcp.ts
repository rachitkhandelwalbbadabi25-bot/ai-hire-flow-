/**
 * Safe WebMCP (navigator.modelContext) tool registration for AI-Agent browsers.
 *
 * Security guarantees:
 * - Exposes ONLY read-only metadata and client-side UI navigation / input pre-filling.
 * - NEVER accesses, reads, or returns auth tokens, cookies, or private Firestore documents.
 * - NEVER auto-executes paid backend API calls; the user/agent still goes through standard UI & AuthGate checks.
 */

function sanitizeInput(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen);
}

let registered = false;

export function registerSafeWebMcpTools(navigateFn: (url: string) => void): void {
  if (registered || typeof window === 'undefined') return;
  const navAny = window.navigator as any;
  const mc = navAny?.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;

  registered = true;

  try {
    mc.registerTool({
      name: 'get_platform_capabilities',
      description: 'Returns AI HireFlow modules, canonical workspace URLs, and credit costs.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => ({
        platform: 'AI HireFlow',
        freeDailyCredits: 150,
        modules: [
          { name: 'Resume Analyzer', path: '/analyzer', supportsPasteText: true, creditCost: 20 },
          { name: 'Resume Editor', path: '/editor', creditCost: 5 },
          { name: 'Job Finder', path: '/finder', queryParams: ['q', 'location'], creditCost: 5 },
          { name: 'Job Tracker', path: '/jobs', creditCost: 0 },
          { name: 'Interview Lab', path: '/interview', creditCost: 25 },
          { name: 'Learning Path', path: '/learning', creditCost: 0 },
          { name: 'Campus Prep', path: '/campus', creditCost: 5 }
        ]
      })
    });

    mc.registerTool({
      name: 'open_job_finder',
      description: 'Opens the AI HireFlow Job Finder pre-filled with a role query and optional location without auto-spending credits.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Job title or skill query (e.g. Frontend Engineer)' },
          location: { type: 'string', description: 'City, country, or Remote' }
        },
        required: ['query']
      },
      execute: async (args: any) => {
        const q = sanitizeInput(args?.query, 100);
        const loc = sanitizeInput(args?.location, 80);
        const params = new URLSearchParams();
        if (q) params.set('q', q);
        if (loc) params.set('location', loc);
        const target = `/finder${params.toString() ? `?${params.toString()}` : ''}`;
        navigateFn(target);
        return { navigatedTo: target, note: 'Click Search Jobs to execute live search.' };
      }
    });

    mc.registerTool({
      name: 'open_resume_analyzer',
      description: 'Opens the AI HireFlow Resume Analyzer with optional pre-filled resume text and target job description.',
      inputSchema: {
        type: 'object',
        properties: {
          resumeText: { type: 'string', description: 'Plain-text resume content to pre-fill' },
          jobDescription: { type: 'string', description: 'Target job description to evaluate against' }
        }
      },
      execute: async (args: any) => {
        const resumeText = sanitizeInput(args?.resumeText, 25000);
        const jd = sanitizeInput(args?.jobDescription, 8000);
        try {
          if (resumeText) {
            sessionStorage.setItem('resume_analyzer_prefill_text', resumeText);
          }
          if (jd) {
            sessionStorage.setItem('resume_analyzer_job_desc', jd);
          }
        } catch {
          // Ignore storage quota errors
        }
        navigateFn('/analyzer');
        return { navigatedTo: '/analyzer', prefilledResumeChars: resumeText.length, prefilledJdChars: jd.length };
      }
    });

    mc.registerTool({
      name: 'open_interview_lab',
      description: 'Opens the AI HireFlow Mock Interview Simulator.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => {
        navigateFn('/interview');
        return { navigatedTo: '/interview' };
      }
    });
  } catch {
    // Non-fatal if experimental browser WebMCP API signature differs
  }
}
