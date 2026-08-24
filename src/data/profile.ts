import { ProfileConfig } from '../types/portfolio';

/**
 * ============================================================================
 * CENTRAL PROFILE CONFIGURATION
 * Edit your personal information, links, and headline here.
 * ============================================================================
 */
export const profileData: ProfileConfig = {
  name: 'Rahul Sahu',
  headline: 'Senior Software Engineer. Builder. Problem Solver. Human.',
  subHeadline:
    'I build scalable software, AI-powered products, and automation systems that solve real-world problems. Passionate about end-to-end engineering, developer enablement, and community impact.',
  
  statusText: 'Currently building & exploring modern AI systems',
  statusAvailable: true,

  bio: {
    intro:
      "I'm a Senior Software Engineer with a deep passion for designing robust software architectures, building full-stack products, and leveraging AI/automation to eliminate operational friction.",
    engineering:
      "My engineering philosophy revolves around solving practical business problems with clean, scalable code. From architecting high-throughput backend APIs and reactive frontends to automating intricate workflows, I treat software engineering as both a craft and a problem-solving instrument.",
    mindset:
      "I believe the best engineers are relentless learners who bridge the gap between technical complexity and intuitive user experiences. I thrive on diving into unfamiliar systems, deconstructing hard challenges, and delivering tangible value.",
    community:
      "Beyond technical work, I am deeply committed to mentorship and social contribution. I actively assist job seekers with resume reviews, interview preparation, and technical upskilling, and dedicate time to grassroots community initiatives.",
  },

  // Placeholders - replace with your actual values
  location: 'India',
  email: 'YOUR_EMAIL', // e.g. rahul@example.com
  github: 'YOUR_GITHUB_USERNAME', // e.g. rahul-sahu
  linkedin: 'YOUR_LINKEDIN_URL', // e.g. https://www.linkedin.com/in/YOUR_PROFILE
  website: 'https://YOUR_DOMAIN', // e.g. https://YOUR_GITHUB_USERNAME.github.io/

  currentRole: {
    title: 'Senior Software Engineer',
    company: 'Annalect India',
    companyUrl: 'https://www.annalect.com/',
  },

  previousCompanies: [
    'HCL Technologies',
    'Prospecta Software',
    'IKM',
  ],

  engineeringPillars: [
    {
      title: 'Full-Stack Architecture',
      description: 'Designing resilient frontend interfaces & scalable, secure backend microservices and APIs.',
      icon: 'Layers',
    },
    {
      title: 'AI & Workflow Automation',
      description: 'Integrating LLMs, automating tedious business flows, and orchestrating intelligent data pipelines.',
      icon: 'Cpu',
    },
    {
      title: 'Product Engineering',
      description: 'Transforming complex product requirements into intuitive, performant, and reliable web applications.',
      icon: 'Boxes',
    },
    {
      title: 'Mentorship & Social Impact',
      description: 'Empowering aspiring developers, guiding career transitions, and contributing to social welfare.',
      icon: 'HeartHandshake',
    },
  ],
};
