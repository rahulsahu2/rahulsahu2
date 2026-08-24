import { ArticleItem } from '../types/portfolio';

/**
 * ============================================================================
 * TECHNICAL WRITING & ARTICLES CONFIGURATION
 * Add links to your blog posts, technical deep dives, and articles.
 * ============================================================================
 */
export const articlesData: ArticleItem[] = [
  {
    id: 'article-01',
    title: 'Architecting Resilient Webhook Ingestion in Node.js & TypeScript',
    date: '2026',
    readTime: '6 min read',
    category: 'Architecture',
    excerpt:
      'A deep dive into idempotency keys, HMAC signature validation, Redis rate-limiting, and error queues for production-grade webhook listeners.',
    url: 'https://YOUR_DOMAIN/blog/resilient-webhook-ingestion',
    tags: ['Node.js', 'TypeScript', 'Webhooks', 'Redis'],
    isExternal: true,
  },
  {
    id: 'article-02',
    title: 'Building Production WhatsApp Integrations with Meta Cloud API',
    date: '2026',
    readTime: '8 min read',
    category: 'APIs & Integrations',
    excerpt:
      'Practical engineering lessons from integrating WhatsApp Cloud API: template management, session window handling, and real-time delivery callbacks.',
    url: 'https://YOUR_DOMAIN/blog/whatsapp-cloud-api-guide',
    tags: ['WhatsApp API', 'Webhooks', 'System Integration'],
    isExternal: true,
  },
  {
    id: 'article-03',
    title: 'Pragmatic State Management in React 18+: Beyond Over-Engineering',
    date: '2026',
    readTime: '5 min read',
    category: 'Frontend',
    excerpt:
      'How to evaluate when your application actually needs global state versus URL params, React context, or lightweight stores like Zustand.',
    url: 'https://YOUR_DOMAIN/blog/pragmatic-react-state',
    tags: ['React', 'TypeScript', 'Performance'],
    isExternal: true,
  },
  {
    id: 'article-04',
    title: 'Full-Stack Performance: Database Indexing to Zero-Layout-Shift UIs',
    date: '2026',
    readTime: '7 min read',
    category: 'Performance',
    excerpt:
      'Connecting backend database query optimization with frontend Core Web Vitals to deliver sub-second perceived response times.',
    url: 'https://YOUR_DOMAIN/blog/fullstack-performance-guide',
    tags: ['Databases', 'Web Vitals', 'Optimization'],
    isExternal: true,
  },
];
