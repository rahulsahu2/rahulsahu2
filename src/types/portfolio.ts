export interface ProfileConfig {
  name: string;
  headline: string;
  subHeadline: string;
  statusText: string;
  statusAvailable: boolean;
  bio: {
    intro: string;
    engineering: string;
    mindset: string;
    community: string;
  };
  location: string;
  email: string;
  github: string;
  linkedin: string;
  website: string;
  currentRole: {
    title: string;
    company: string;
    companyUrl?: string;
  };
  previousCompanies: string[];
  engineeringPillars: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  summary: string;
  achievements: string[];
  techStack: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    level?: 'Advanced' | 'Proficient' | 'Exploring';
    tag?: string;
    highlight?: boolean;
  }[];
}

export interface ThingsIBuildItem {
  id: string;
  title: string;
  category: string;
  description: string;
  capabilities: string[];
  techHighlights: string[];
  icon: string;
  accentColor?: string;
}

export interface ProjectCaseStudy {
  problem: string;
  approach: string;
  architecture: {
    summary: string;
    components: {
      layer: string;
      description: string;
      tech: string[];
    }[];
  };
  keyFeatures: string[];
  technicalChallenges: string[];
  outcomes: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'AI' | 'SaaS' | 'Web Apps' | 'Automation' | 'Developer Tools' | 'Other';
  featured: boolean;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  stars?: number;
  caseStudy?: ProjectCaseStudy;
}

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics?: string[];
  updated_at: string;
}

export interface BuildLogItem {
  id: string;
  date: string;
  title: string;
  category: 'Experiment' | 'Deep Dive' | 'Tooling' | 'Learning' | 'Open Source';
  summary: string;
  takeaways: string[];
  techStack?: string[];
  link?: string;
}

export interface MentorshipPillar {
  title: string;
  description: string;
  points: string[];
  icon: string;
}

export interface SocialWorkItem {
  id: string;
  title: string;
  theme: string;
  description: string;
  impactPoints: string[];
  reflection: string;
  icon: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  url: string;
  tags: string[];
  isExternal?: boolean;
}
