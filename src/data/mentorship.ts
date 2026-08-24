import { MentorshipPillar } from '../types/portfolio';

/**
 * ============================================================================
 * HELPING PEOPLE GROW / MENTORSHIP CONFIGURATION
 * Genuine guidance for job seekers, aspiring engineers, and peers.
 * ============================================================================
 */
export const mentorshipPillars: MentorshipPillar[] = [
  {
    title: 'Resume & Portfolio Feedback',
    description:
      'Helping developers translate their technical experience into clear, impactful stories that highlight real problem-solving rather than keyword stuffing.',
    points: [
      'Structuring projects to show problem, approach, and measurable outcomes',
      'Eliminating generic bullet points and highlighting technical ownership',
      'Ensuring clear GitHub documentation and live project demonstrations',
    ],
    icon: 'FileText',
  },
  {
    title: 'Technical Interview Preparation',
    description:
      'Conducting realistic mock discussions focusing on core fundamentals, system design clarity, and structured problem-solving under pressure.',
    points: [
      'Deconstructing full-stack system architecture questions into structured steps',
      'Articulating tradeoffs (e.g., latency vs. storage, SQL vs. NoSQL)',
      'Practicing clean live coding habits and communicative debugging',
    ],
    icon: 'MessageSquareCode',
  },
  {
    title: 'Career Navigation & Confidence',
    description:
      'Providing grounded, empathetic advice for candidates navigating job transitions, imposter syndrome, and career progression.',
    points: [
      'Demystifying what engineering teams actually look for in candidates',
      'Building sustainable self-study habits without burning out',
      'Navigating salary negotiations and offer evaluations with clarity',
    ],
    icon: 'Compass',
  },
  {
    title: 'Hands-on Code & Architecture Guidance',
    description:
      'Reviewing real code, suggesting architecture refactoring, and teaching how to read production codebases effectively.',
    points: [
      'Encouraging modular folder structure and strong typing from day one',
      'Sharing pragmatic API design and database modeling practices',
      'Teaching debugging techniques using network tabs, profilers, and logs',
    ],
    icon: 'Terminal',
  },
];
