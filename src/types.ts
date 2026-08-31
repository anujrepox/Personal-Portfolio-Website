export type ProjectCategory = 'Full-Stack' | 'AI & ML' | 'Distributed Systems' | 'Cloud & DevOps' | 'Mobile & Web';

export interface ProjectMetric {
  label: string;
  value: string;
  trend?: string;
}

export interface ProjectArchitecture {
  summary: string;
  database: string;
  backend: string;
  frontend: string;
  cacheOrQueue?: string;
  diagramSteps?: string[];
  keyDecisions?: string[];
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  techStack: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  architecture: ProjectArchitecture;
  githubUrl: string;
  liveDemoUrl?: string;
  demoType?: 'interactive' | 'external' | 'api';
  imageUrl: string;
  stars: number;
  featured: boolean;
  status: 'Production' | 'Beta' | 'Open Source' | 'Enterprise';
  date: string;
  createdAt: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Databases' | 'Cloud & DevOps' | 'AI & ML' | 'Architecture & Tools';
  level: number; // 0 to 100
  experienceYears: number;
  featured: boolean;
  iconName: string;
  description: string;
  relatedProjects?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Open-Source Lead';
  description: string;
  achievements: string[];
  techUsed: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: 'unread' | 'read' | 'replied';
  ip?: string;
}

export interface DeveloperProfile {
  name: string;
  title: string;
  headline: string;
  bio: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  blogUrl?: string;
  availability: 'Available for Hire' | 'Open to Consulting' | 'In Discussions';
  yearsExperience: number;
  productionDeploys: number;
  githubContributions: number;
  globalUsersServed: string;
  resumeDownloadUrl?: string;
}

export interface DeploymentGuide {
  id: string;
  platform: 'Vercel' | 'Netlify' | 'Heroku' | 'Google Cloud Run' | 'Docker';
  title: string;
  badge: string;
  description: string;
  deployTime: string;
  configFilename: string;
  configContent: string;
  cliCommands: string[];
  steps: string[];
  pros: string[];
}

export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  suggestedQuestions?: string[];
}
