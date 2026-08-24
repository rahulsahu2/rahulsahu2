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
    name: 'Bitchat',
    description: 'BitChat Mesh is a completely offline, decentralized Flutter chat application that uses Bluetooth Low Energy (BLE) Mesh Networks to securely transmit messages and files.',
    html_url: 'https://github.com/rahulsahu2/Bitchat',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Dart',
    topics: ['bluetooth', 'flutter', 'mesh-network', 'chat-application', 'decentralized'],
    updated_at: '2026-08-20T10:00:00Z',
  },
  {
    id: 102,
    name: 'whatsapp-engine',
    description: 'WhatsApp engine for Laravel project that helps users scan WhatsApp for bulk messaging and automation.',
    html_url: 'https://github.com/rahulsahu2/whatsapp-engine',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    topics: ['nodejs', 'whatsapp', 'laravel', 'automation', 'webhooks'],
    updated_at: '2026-08-15T14:30:00Z',
  },
  {
    id: 103,
    name: 'ultimate-n8n-ai-workflows',
    description: 'The largest high-quality open-source library of +3400 n8n AI workflows – ready to use, extend, and contribute.',
    html_url: 'https://github.com/rahulsahu2/ultimate-n8n-ai-workflows',
    stargazers_count: 1,
    forks_count: 0,
    language: 'TypeScript',
    topics: ['n8n', 'ai-workflows', 'automation', 'llm', 'agents'],
    updated_at: '2026-08-10T09:15:00Z',
  },
  {
    id: 104,
    name: 'YouTube-Automation-Bot',
    description: 'An automated YouTube bot to fully automate the process of finding, creating, and uploading YouTube videos.',
    html_url: 'https://github.com/rahulsahu2/YouTube-Automation-Bot',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Python',
    topics: ['youtube-api', 'automation', 'bot', 'video-processing'],
    updated_at: '2026-08-01T16:45:00Z',
  },
  {
    id: 105,
    name: 'Auto_Jobs_Applier_AI_Agent',
    description: 'AI Agent that automates the job application process with personalized resume and profile matching.',
    html_url: 'https://github.com/rahulsahu2/Auto_Jobs_Applier_AI_Agent',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Python',
    topics: ['ai-agent', 'job-search', 'automation', 'career'],
    updated_at: '2026-07-28T12:00:00Z',
  },
  {
    id: 106,
    name: 'trello-clone',
    description: 'Next.js project management application built with TypeScript, Chakra UI, and MongoDB backend.',
    html_url: 'https://github.com/rahulsahu2/trello-clone',
    stargazers_count: 0,
    forks_count: 0,
    language: 'TypeScript',
    topics: ['nextjs', 'typescript', 'chakra-ui', 'mongodb', 'kanban'],
    updated_at: '2026-07-20T11:00:00Z',
  },
];
