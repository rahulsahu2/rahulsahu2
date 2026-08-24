import { BuildLogItem } from '../types/portfolio';

/**
 * ============================================================================
 * OPEN SOURCE / BUILD LOG CONFIGURATION
 * A technical lab notebook where you share experiments, insights, and learnings.
 * ============================================================================
 */
export const buildLogData: BuildLogItem[] = [
  {
    id: 'log-01',
    date: 'August 2026',
    title: 'Evaluating Function Calling & Structured JSON Extraction in Large Language Models',
    category: 'Experiment',
    summary:
      'Investigating reliability and latency tradeoffs when forcing LLM outputs into strict Zod schemas compared to standard prompt parsing.',
    takeaways: [
      'Schema-first validation drastically reduces retry counts in multi-step agent pipelines.',
      'Providing concise JSON schemas in system messages preserves context window tokens.',
    ],
    techStack: ['LLMs', 'JSON Schema', 'TypeScript', 'Zod'],
  },
  {
    id: 'log-02',
    date: 'July 2026',
    title: 'Designing Resilient Webhook Ingestion with Idempotency Keys',
    category: 'Deep Dive',
    summary:
      'Building robust message deduplication pipelines for third-party webhook providers that retry payloads unpredictably.',
    takeaways: [
      'Using SHA-256 payload hashes combined with Redis TTLs provides lightweight sub-millisecond deduplication.',
      'Returning an immediate 200 OK before queueing prevents third-party timeout re-triggers.',
    ],
    techStack: ['Node.js', 'Redis', 'Webhooks', 'Distributed Systems'],
  },
  {
    id: 'log-03',
    date: 'June 2026',
    title: 'Zero-Runtime Tailwind & Pure CSS Variable Token Architecture',
    category: 'Tooling',
    summary:
      'Refining dark/light theme tokens and layout primitives to eliminate theme flash (FOUC) while maintaining 100 Lighthouse performance.',
    takeaways: [
      'CSS custom properties bound to the HTML root enable instantaneous theme transitions without JavaScript re-renders.',
      'Keeping animations GPU-accelerated (transform/opacity only) eliminates layout reflows.',
    ],
    techStack: ['CSS Variables', 'Tailwind CSS', 'Vite', 'Web Performance'],
  },
  {
    id: 'log-04',
    date: 'May 2026',
    title: 'Refining Developer Onboarding & Mentorship Frameworks',
    category: 'Learning',
    summary:
      'Developing structured templates and practical code-reading exercises for early-career developers tackling complex codebases.',
    takeaways: [
      'Interactive architecture diagrams accelerate mental model formation much faster than long documentation.',
      'Encouraging early debugging with breakpoints builds deeper confidence than copy-pasting solutions.',
    ],
    techStack: ['Mentorship', 'Developer Productivity', 'Code Review'],
  },
];
