import { GitHubRepoItem } from '../types/portfolio';

/**
 * ============================================================================
 * GITHUB REPOSITORIES FALLBACK DATA
 * Used when the GitHub public API rate-limits or is offline.
 * ============================================================================
 */
export const fallbackGitHubRepos: GitHubRepoItem[] = [
  {
    id: 101,
    name: 'ai-automation-engine',
    description: 'Event-driven automation hub with structured LLM JSON synthesis and webhook queues.',
    html_url: 'https://github.com/YOUR_GITHUB_USERNAME/ai-automation-engine',
    stargazers_count: 14,
    forks_count: 3,
    language: 'TypeScript',
    topics: ['ai', 'automation', 'llm', 'webhooks', 'typescript'],
    updated_at: '2026-08-15T10:00:00Z',
  },
  {
    id: 102,
    name: 'whatsapp-gateway',
    description: 'Centralized messaging gateway and webhook listener for WhatsApp Cloud API integration.',
    html_url: 'https://github.com/YOUR_GITHUB_USERNAME/whatsapp-gateway',
    stargazers_count: 18,
    forks_count: 5,
    language: 'TypeScript',
    topics: ['nodejs', 'whatsapp-api', 'webhooks', 'api-gateway'],
    updated_at: '2026-08-10T14:30:00Z',
  },
  {
    id: 103,
    name: 'dev-scaffold-cli',
    description: 'Extensible CLI scaffolding tool for rapid full-stack project initialization and API clients.',
    html_url: 'https://github.com/YOUR_GITHUB_USERNAME/dev-scaffold-cli',
    stargazers_count: 22,
    forks_count: 6,
    language: 'TypeScript',
    topics: ['cli', 'scaffolding', 'devtools', 'productivity'],
    updated_at: '2026-08-01T09:15:00Z',
  },
  {
    id: 104,
    name: 'fullstack-architecture-patterns',
    description: 'Curated architectural patterns, state management strategies, and system design notes.',
    html_url: 'https://github.com/YOUR_GITHUB_USERNAME/fullstack-architecture-patterns',
    stargazers_count: 31,
    forks_count: 8,
    language: 'Markdown',
    topics: ['system-design', 'architecture', 'best-practices'],
    updated_at: '2026-07-28T16:45:00Z',
  },
];
