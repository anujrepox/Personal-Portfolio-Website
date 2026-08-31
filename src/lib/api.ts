import { Project, Skill, ExperienceItem, EducationItem, ContactMessage, DeveloperProfile, DeploymentGuide } from '../types.js';

export const api = {
  // Health
  getHealth: async () => {
    const res = await fetch('/api/health');
    return res.json();
  },

  // Profile
  getProfile: async (): Promise<DeveloperProfile> => {
    const res = await fetch('/api/profile');
    if (!res.ok) throw new Error('Failed to fetch profile');
    return res.json();
  },

  updateProfile: async (data: Partial<DeveloperProfile>): Promise<DeveloperProfile> => {
    const res = await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update profile');
    return res.json();
  },

  // Projects
  getProjects: async (params?: { category?: string; tag?: string; search?: string }): Promise<Project[]> => {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'All') query.set('category', params.category);
    if (params?.tag) query.set('tag', params.tag);
    if (params?.search) query.set('search', params.search);

    const res = await fetch(`/api/projects?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch projects');
    return res.json();
  },

  getProjectById: async (id: string): Promise<Project> => {
    const res = await fetch(`/api/projects/${id}`);
    if (!res.ok) throw new Error('Failed to fetch project');
    return res.json();
  },

  createProject: async (project: Partial<Project>): Promise<Project> => {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project),
    });
    if (!res.ok) throw new Error('Failed to create project');
    return res.json();
  },

  updateProject: async (id: string, updates: Partial<Project>): Promise<Project> => {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error('Failed to update project');
    return res.json();
  },

  deleteProject: async (id: string): Promise<{ message: string }> => {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete project');
    return res.json();
  },

  likeProject: async (id: string): Promise<{ stars: number }> => {
    const res = await fetch(`/api/projects/${id}/like`, {
      method: 'POST',
    });
    if (!res.ok) throw new Error('Failed to like project');
    return res.json();
  },

  // Skills
  getSkills: async (): Promise<Skill[]> => {
    const res = await fetch('/api/skills');
    if (!res.ok) throw new Error('Failed to fetch skills');
    return res.json();
  },

  // Experience & Education
  getExperience: async (): Promise<{ experience: ExperienceItem[]; education: EducationItem[] }> => {
    const res = await fetch('/api/experience');
    if (!res.ok) throw new Error('Failed to fetch experience');
    return res.json();
  },

  getEducation: async (): Promise<EducationItem[]> => {
    const res = await fetch('/api/experience');
    if (!res.ok) throw new Error('Failed to fetch education');
    const data = await res.json();
    return data.education || [];
  },

  // Deployment Guides
  getDeploymentGuides: async (): Promise<DeploymentGuide[]> => {
    const res = await fetch('/api/deployment-guides');
    if (!res.ok) throw new Error('Failed to fetch deployment guides');
    return res.json();
  },

  // Contact
  sendMessage: async (data: { name: string; email: string; subject?: string; message: string }): Promise<{ success: boolean; message: string; savedMessage: ContactMessage }> => {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Failed to send message');
    return result;
  },

  getMessages: async (): Promise<ContactMessage[]> => {
    const res = await fetch('/api/contact/messages');
    if (!res.ok) throw new Error('Failed to fetch messages');
    return res.json();
  },

  deleteMessage: async (id: string): Promise<{ message: string }> => {
    const res = await fetch(`/api/contact/messages/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete message');
    return res.json();
  },

  // AI Portfolio Assistant
  askAI: async (question: string, history: Array<{ role: 'user' | 'assistant'; content: string }> = []): Promise<{ answer: string }> => {
    const res = await fetch('/api/ai/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history }),
    });
    if (!res.ok) throw new Error('Failed to get AI answer');
    return res.json();
  },

  // Reset Data
  resetData: async () => {
    const res = await fetch('/api/reset-data', { method: 'POST' });
    return res.json();
  },

  resetSampleData: async () => {
    const res = await fetch('/api/reset-data', { method: 'POST' });
    return res.json();
  }
};
