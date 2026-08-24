import { ThingsIBuildItem } from '../types/portfolio';

/**
 * ============================================================================
 * THINGS I BUILD / ENGINEERING LAB CONFIGURATION
 * Highlighting functional domains and capabilities.
 * ============================================================================
 */
export const thingsIBuildData: ThingsIBuildItem[] = [
  {
    id: 'ai-apps',
    title: 'AI-Powered Applications',
    category: 'AI & Intelligence',
    description:
      'Designing intelligent web applications that utilize LLMs for contextual assistance, smart parsing, data synthesis, and workflow simplification.',
    capabilities: [
      'Context-aware LLM agents and prompt workflows',
      'Document parsing, summarization, and query interfaces',
      'Automated semantic classification and search',
    ],
    techHighlights: ['OpenAI / Gemini APIs', 'Function Calling', 'TypeScript', 'Vector Embeddings'],
    icon: 'Sparkles',
    accentColor: 'emerald',
  },
  {
    id: 'automation-systems',
    title: 'Workflow & Process Automation',
    category: 'Automation',
    description:
      'Eliminating manual overhead through event-driven webhooks, scheduled cron tasks, automated notifications, and multi-step data pipelines.',
    capabilities: [
      'Event-triggered asynchronous processing jobs',
      'Automated reporting and data transformation scripts',
      'Self-healing error handlers and retry mechanisms',
    ],
    techHighlights: ['Node.js Worker Queues', 'Webhooks', 'Cron Schedulers', 'Cloud Functions'],
    icon: 'Cpu',
    accentColor: 'cyan',
  },
  {
    id: 'saas-products',
    title: 'SaaS Platforms & Web Products',
    category: 'SaaS & Web',
    description:
      'Engineering end-to-end software applications with clean state management, modular component architecture, and responsive user flows.',
    capabilities: [
      'Role-based access control and secure authentication',
      'Intuitive dashboards with rich visual feedback',
      'Modular, extensible, maintainable codebases',
    ],
    techHighlights: ['React', 'TypeScript', 'Tailwind CSS', 'RESTful Services'],
    icon: 'AppWindow',
    accentColor: 'violet',
  },
  {
    id: 'api-integrations',
    title: 'API Orchestration & Messaging',
    category: 'Integrations',
    description:
      'Connecting fragmented systems through unified communication gateways, WhatsApp Business integrations, and third-party SaaS connectors.',
    capabilities: [
      'Bidirectional WhatsApp & messaging webhooks',
      'Resilient payment gateway and verification flows',
      'Unified data synchronization across multiple services',
    ],
    techHighlights: ['WhatsApp API', 'Stripe / Gateways', 'Express.js', 'Redis'],
    icon: 'Network',
    accentColor: 'amber',
  },
  {
    id: 'developer-tools',
    title: 'Developer Productivity Tools',
    category: 'Engineering Tooling',
    description:
      'Crafting internal utilities, CLI scripts, code scaffolding templates, and testing harnesses that accelerate developer velocity.',
    capabilities: [
      'Code generators and schema synchronization tools',
      'Custom debugging, logging, and inspection utilities',
      'Reusable UI component and design system packages',
    ],
    techHighlights: ['Node.js CLI', 'Vite Plugins', 'TypeScript', 'Git Workflows'],
    icon: 'Terminal',
    accentColor: 'emerald',
  },
  {
    id: 'business-systems',
    title: 'Business & Enterprise Systems',
    category: 'Enterprise Solutions',
    description:
      'Building operational platforms that manage mission-critical business data, reporting metrics, and user management workflows.',
    capabilities: [
      'Complex tabular data filters, exports, and pagination',
      'Auditable change logs and robust schema validations',
      'High-performance backend query optimizations',
    ],
    techHighlights: ['PostgreSQL', 'Node.js', 'System Architecture', 'Security Best Practices'],
    icon: 'Building2',
    accentColor: 'cyan',
  },
];
