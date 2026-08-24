import { SkillCategory } from '../types/portfolio';

/**
 * ============================================================================
 * TECHNICAL EXPERTISE CONFIGURATION
 * Organized by category. Easily add, modify, or remove skills here.
 * ============================================================================
 */
export const skillsData: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    icon: 'Layout',
    description: 'Modern, reactive, accessible, and performant user interface engineering.',
    skills: [
      { name: 'React', level: 'Advanced', highlight: true },
      { name: 'TypeScript', level: 'Advanced', highlight: true },
      { name: 'JavaScript (ES6+)', level: 'Advanced', highlight: true },
      { name: 'Tailwind CSS', level: 'Advanced', highlight: true },
      { name: 'HTML5 & Semantic Web', level: 'Advanced' },
      { name: 'CSS3 / Modern CSS', level: 'Advanced' },
      { name: 'Next.js / Vite', level: 'Proficient' },
      { name: 'State Management (Redux / Zustand)', level: 'Proficient' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & Systems',
    icon: 'Server',
    description: 'Robust server-side logic, microservices, background queues, and system architecture.',
    skills: [
      { name: 'Node.js', level: 'Advanced', highlight: true },
      { name: 'Express.js', level: 'Advanced', highlight: true },
      { name: 'RESTful Architecture', level: 'Advanced', highlight: true },
      { name: 'TypeScript Backend', level: 'Advanced' },
      { name: 'System Design', level: 'Proficient', highlight: true },
      { name: 'Authentication & Security (OAuth/JWT)', level: 'Proficient' },
      { name: 'Serverless Functions', level: 'Proficient' },
    ],
  },
  {
    id: 'database',
    name: 'Database & Storage',
    icon: 'Database',
    description: 'Relational and NoSQL schemas, query optimization, indexing, and persistence.',
    skills: [
      { name: 'PostgreSQL', level: 'Proficient', highlight: true },
      { name: 'MySQL', level: 'Proficient' },
      { name: 'MongoDB', level: 'Proficient', highlight: true },
      { name: 'Redis (Caching)', level: 'Proficient' },
      { name: 'ORM / Query Builders (Prisma/TypeORM)', level: 'Proficient' },
      { name: 'Database Indexing & Modeling', level: 'Proficient' },
    ],
  },
  {
    id: 'ai-automation',
    name: 'AI & Automation',
    icon: 'Bot',
    description: 'LLM integration, automated workflows, intelligent agents, and task orchestration.',
    skills: [
      { name: 'LLM Integrations (OpenAI, Gemini APIs)', level: 'Proficient', highlight: true },
      { name: 'Workflow Automation', level: 'Advanced', highlight: true },
      { name: 'AI Prompt Engineering & Tool Calling', level: 'Proficient' },
      { name: 'Webhook Pipelines', level: 'Advanced' },
      { name: 'Task Scheduling & Queues', level: 'Proficient' },
    ],
  },
  {
    id: 'apis-integrations',
    name: 'APIs & Integrations',
    icon: 'Webhook',
    description: 'Third-party integrations, communication protocols, and event-driven data flows.',
    skills: [
      { name: 'WhatsApp Business API', level: 'Proficient', highlight: true },
      { name: 'Payment Gateways', level: 'Proficient' },
      { name: 'Third-Party SaaS APIs', level: 'Advanced', highlight: true },
      { name: 'Webhooks & Event Handlers', level: 'Advanced' },
      { name: 'GraphQL Basics', level: 'Exploring' },
    ],
  },
  {
    id: 'cloud-infra',
    name: 'Cloud & Infrastructure',
    icon: 'Cloud',
    description: 'Deployment pipelines, hosting, containerization, and static asset distribution.',
    skills: [
      { name: 'Docker / Containers', level: 'Proficient' },
      { name: 'CI/CD (GitHub Actions)', level: 'Proficient', highlight: true },
      { name: 'Cloud Platforms (AWS / GCP / Vercel)', level: 'Proficient' },
      { name: 'Nginx / Reverse Proxies', level: 'Proficient' },
      { name: 'CDN & Static Web Hosting', level: 'Advanced' },
    ],
  },
  {
    id: 'tools-engineering',
    name: 'Tools & Engineering Practice',
    icon: 'Wrench',
    description: 'Developer tooling, version control, code quality, and testing methodologies.',
    skills: [
      { name: 'Git & GitHub Collaboration', level: 'Advanced', highlight: true },
      { name: 'Vite / Webpack / Build Tools', level: 'Advanced' },
      { name: 'Postman / API Testing', level: 'Advanced' },
      { name: 'Linting & Formatting (ESLint/Prettier)', level: 'Advanced' },
      { name: 'Agile / Scrum Delivery', level: 'Advanced' },
    ],
  },
];
