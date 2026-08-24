import { ExperienceItem } from '../types/portfolio';

/**
 * ============================================================================
 * WORK EXPERIENCE CONFIGURATION
 * Edit your career timeline, roles, dates, and responsibilities here.
 * ============================================================================
 */
export const experienceData: ExperienceItem[] = [
  {
    id: 'annalect-india',
    role: 'Senior Software Engineer',
    company: 'Annalect India',
    period: 'Current Role', // e.g. "2023 - Present"
    location: 'India', // e.g. "Gurugram / Bengaluru, India"
    isCurrent: true,
    summary:
      'Leading engineering initiatives, building enterprise-scale applications, integrating modern workflow automations, and architecting resilient software solutions.',
    achievements: [
      'Architecting and delivering scalable full-stack web solutions and high-throughput backend services.',
      'Collaborating with cross-functional product, data, and design teams to translate complex business requirements into production systems.',
      'Mentoring junior engineers, conducting technical code reviews, and upholding engineering best practices.',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Cloud Services', 'System Design'],
  },
  {
    id: 'hcl-technologies',
    role: 'Software Engineer', // e.g. "Lead Engineer / Software Engineer"
    company: 'HCL Technologies',
    period: 'Previous Role', // e.g. "2021 - 2023"
    location: 'India',
    isCurrent: false,
    summary:
      'Engineered core business modules, developed robust APIs, and collaborated with global engineering teams on enterprise software deployments.',
    achievements: [
      'Engineered full-stack features and API integrations with a focus on performance and maintainability.',
      'Participated in agile sprints, technical architecture discussions, and continuous integration workflows.',
      'Contributed to code refactoring and bug resolution to ensure high availability and stability.',
    ],
    techStack: ['Full Stack', 'JavaScript / TypeScript', 'Backend APIs', 'Databases', 'Git'],
  },
  {
    id: 'prospecta-software',
    role: 'Software Engineer', // e.g. "Software Developer"
    company: 'Prospecta Software',
    period: 'Previous Role', // e.g. "2019 - 2021"
    location: 'India',
    isCurrent: false,
    summary:
      'Focused on enterprise product engineering, data management solutions, and responsive user interface development.',
    achievements: [
      'Developed interactive UI modules and integrated backend endpoints for enterprise data workflows.',
      'Optimized database queries and front-end state management to improve page load times and user responsiveness.',
      'Coordinated with QA and product teams to validate and deploy software releases.',
    ],
    techStack: ['Frontend Frameworks', 'Web Development', 'SQL / Databases', 'API Integration'],
  },
  {
    id: 'ikm',
    role: 'Associate Software Engineer / Developer', // e.g. "Associate Developer"
    company: 'IKM',
    period: 'Early Career', // e.g. "2018 - 2019"
    location: 'India',
    isCurrent: false,
    summary:
      'Built a strong foundation in core software engineering, web application development, algorithms, and collaborative team delivery.',
    achievements: [
      'Implemented front-end interfaces, client validation rules, and backend data processing scripts.',
      'Gained deep hands-on expertise in software lifecycles, debugging, and unit testing practices.',
      'Collaborated closely with senior mentors to continuously refine problem-solving skills.',
    ],
    techStack: ['JavaScript', 'HTML5 / CSS3', 'Backend Basics', 'Version Control'],
  },
];
