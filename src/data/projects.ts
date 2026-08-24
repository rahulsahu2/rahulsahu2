import { ProjectItem } from '../types/portfolio';

/**
 * ============================================================================
 * PROJECTS & CASE STUDIES CONFIGURATION
 * Add, edit, or customize your projects here.
 * Featured projects include a comprehensive technical case study modal.
 * ============================================================================
 */
export const projectsData: ProjectItem[] = [
  {
    id: 'ai-workflow-automation-engine',
    title: 'AI Workflow & Event Automation Hub',
    tagline: 'Intelligent event-driven orchestration system for automated data synthesis and webhook workflows.',
    description:
      'A modular automation platform designed to ingest webhooks from disparate SaaS services, run LLM-powered data extraction, and dispatch enriched actions to downstream endpoints.',
    category: 'AI',
    featured: true,
    techStack: ['TypeScript', 'Node.js', 'React', 'OpenAI API', 'Tailwind CSS', 'Redis'],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/ai-automation-engine',
    liveUrl: 'https://YOUR_GITHUB_USERNAME.github.io/ai-automation-engine',
    caseStudy: {
      problem:
        'Modern businesses receive unstructured incoming data across multiple channels (emails, webhooks, form submissions). Processing these manually created significant operational delays and data entry errors.',
      approach:
        'Architected a decoupled, event-driven engine that receives payload events, queues them in Redis, processes data with structured LLM JSON mode schemas, and delivers validated results to target webhooks.',
      architecture: {
        summary: 'Layered architecture separating ingestion, AI inference, queue processing, and UI monitoring.',
        components: [
          {
            layer: 'Client & Dashboard',
            description: 'Interactive management interface with live pipeline visualization, error telemetry, and node triggers.',
            tech: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
          },
          {
            layer: 'API Gateway & Ingestion',
            description: 'High-throughput endpoint router handling validation, rate limiting, and webhook signatures.',
            tech: ['Node.js', 'Express', 'JWT / HMAC'],
          },
          {
            layer: 'AI Transformation Layer',
            description: 'Prompt engineering and schema enforcement using LLM function calling for guaranteed JSON parsing.',
            tech: ['LLM APIs', 'Zod Schema Validation'],
          },
          {
            layer: 'Job Queue & Storage',
            description: 'Asynchronous workers with automated exponential backoff and persistent event history.',
            tech: ['Redis', 'PostgreSQL / SQLite'],
          },
        ],
      },
      keyFeatures: [
        'Configurable visual node pipeline from raw webhook to enriched action',
        'Strict schema enforcement preventing malformed downstream payloads',
        'Real-time logs, audit trail, and payload replay debugging',
        'Automatic retry queues with dead-letter notifications',
      ],
      technicalChallenges: [
        'Handling unpredictable LLM response latency without blocking the incoming webhook gateway.',
        'Enforcing deterministic output typing on non-deterministic generative models using runtime schema validators.',
      ],
      outcomes: [
        'Eliminated manual copy-pasting and data formatting across integrated workflows.',
        'Sub-second ingestion response times with asynchronous background completion.',
      ],
    },
  },
  {
    id: 'whatsapp-business-connector',
    title: 'Enterprise WhatsApp Messaging Gateway',
    tagline: 'Scalable webhook listener and conversational notification engine built for WhatsApp Cloud API.',
    description:
      'A resilient messaging gateway built to handle interactive templates, customer verification flows, and instant alerts with automated delivery receipt tracking.',
    category: 'Automation',
    featured: true,
    techStack: ['Node.js', 'Express', 'TypeScript', 'WhatsApp Cloud API', 'Webhooks', 'Docker'],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/whatsapp-gateway',
    liveUrl: 'https://YOUR_GITHUB_USERNAME.github.io/whatsapp-gateway',
    caseStudy: {
      problem:
        'Directly integrating WhatsApp Cloud API into multiple business microservices resulted in duplicate webhook handlers, inconsistent status tracking, and fragile token handling.',
      approach:
        'Built a centralized gateway microservice providing a unified REST API for internal services, while orchestrating template verification, rate limiting, and webhook deduplication.',
      architecture: {
        summary: 'Stateless messaging proxy with message queue buffering and secure webhook verification.',
        components: [
          {
            layer: 'Webhook Consumer',
            description: 'Verifies Meta HMAC signatures, deduplicates message IDs, and routes delivery receipts.',
            tech: ['Node.js', 'Crypto', 'Express'],
          },
          {
            layer: 'Internal Dispatch API',
            description: 'Clean REST endpoints for transactional messages, interactive buttons, and template catalogs.',
            tech: ['TypeScript', 'REST'],
          },
          {
            layer: 'Delivery Tracker',
            description: 'Tracks Sent, Delivered, Read, and Failed states with real-time status broadcasting.',
            tech: ['Event Bus', 'PostgreSQL'],
          },
        ],
      },
      keyFeatures: [
        'Automated token refresh and Meta Graph API handshake',
        'Interactive button and quick-reply flow builders',
        'Granular delivery telemetry with failure diagnostic codes',
      ],
      technicalChallenges: [
        'Preventing duplicate event processing from Meta webhook retries during high-concurrency bursts.',
      ],
      outcomes: [
        'Unified multi-service messaging into one reliable, maintainable integration layer.',
        'High deliverability rate with instant error surfacing.',
      ],
    },
  },
  {
    id: 'dev-productivity-suite',
    title: 'Full-Stack Developer Scaffolding Toolkit',
    tagline: 'Modern CLI and code generator designed to standardize project architecture, linting, and API clients.',
    description:
      'An extensible developer CLI tool that scaffolds type-safe full-stack projects, generates API endpoints with Zod validations, and configures modern CI/CD pipelines.',
    category: 'Developer Tools',
    featured: true,
    techStack: ['TypeScript', 'Node.js CLI', 'Vite', 'React', 'Tailwind CSS'],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/dev-scaffold-cli',
    liveUrl: 'https://YOUR_GITHUB_USERNAME.github.io/dev-scaffold-cli',
    caseStudy: {
      problem:
        'Starting new frontend/backend services often required hours of boilerplate setup for TypeScript configs, Tailwind themes, API clients, and linting rules.',
      approach:
        'Engineered an interactive CLI wizard that templates production-ready project structures with strict typing, zero bloat, and automated git hooks out of the box.',
      architecture: {
        summary: 'Modular CLI architecture with customizable template engines and interactive terminal UI.',
        components: [
          {
            layer: 'CLI Interface',
            description: 'Interactive terminal prompts for selecting stack components, features, and configurations.',
            tech: ['Commander', 'Inquirer / Enquirer', 'Chalk'],
          },
          {
            layer: 'Template Engine',
            description: 'Dynamic AST and template file synthesis with variable replacement.',
            tech: ['TypeScript', 'FS Modules'],
          },
        ],
      },
      keyFeatures: [
        'One-command project scaffolding with customizable tech stack presets',
        'Automatic generation of type-safe REST/API client SDKs',
        'Pre-configured GitHub Actions CI workflows for linting and testing',
      ],
      technicalChallenges: [
        'Ensuring cross-platform file path compatibility between Windows and POSIX shells.',
      ],
      outcomes: [
        'Sped up initial project bootstrap time from hours to under 60 seconds.',
      ],
    },
  },
  {
    id: 'scalable-saas-starter',
    title: 'Enterprise SaaS Dashboard & Admin Portal',
    tagline: 'Clean, accessible SaaS application shell with role-based auth, metrics dashboard, and theme switching.',
    description:
      'A production-ready SaaS dashboard featuring granular permissions, data tables with server-like filtering, dark/light theme switching, and modular layout primitives.',
    category: 'SaaS',
    featured: false,
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide React', 'Vite'],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/saas-dashboard-shell',
    liveUrl: 'https://YOUR_GITHUB_USERNAME.github.io/saas-dashboard-shell',
  },
  {
    id: 'api-performance-benchmarker',
    title: 'API Latency & Health Diagnostic Monitor',
    tagline: 'Lightweight client-side diagnostic tool for testing endpoint response times and CORS headers.',
    description:
      'An interactive developer tool to test REST endpoints, measure DNS lookup/TTFB times, inspect header payloads, and generate cURL snippets directly in the browser.',
    category: 'Developer Tools',
    featured: false,
    techStack: ['React', 'TypeScript', 'Web Performance API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/api-health-monitor',
    liveUrl: 'https://YOUR_GITHUB_USERNAME.github.io/api-health-monitor',
  },
  {
    id: 'smart-resume-matcher',
    title: 'Candidate Skill & Resume Alignment Tool',
    tagline: 'Community tool helping job seekers analyze job descriptions and optimize their skill alignment.',
    description:
      'A client-side utility built for mentees and job seekers to cross-reference their resume keywords against technical job postings with actionable suggestions.',
    category: 'Web Apps',
    featured: false,
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Browser Storage'],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/resume-skill-aligner',
    liveUrl: 'https://YOUR_GITHUB_USERNAME.github.io/resume-skill-aligner',
  },
];
