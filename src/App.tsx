import React, { useState, useEffect } from 'react';
import { 
  Project, 
  Skill, 
  ExperienceItem, 
  EducationItem, 
  DeveloperProfile, 
  DeploymentGuide 
} from './types.js';
import { api } from './lib/api.js';

// Components
import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { ProjectsSection } from './components/ProjectsSection.js';
import { SkillsSection } from './components/SkillsSection.js';
import { ExperienceSection } from './components/ExperienceSection.js';
import { DeployGuideSection } from './components/DeployGuideSection.js';
import { ContactSection } from './components/ContactSection.js';
import { Footer } from './components/Footer.js';

// Modals & Interactive Tools
import { ArchitectureModal } from './components/ArchitectureModal.js';
import { LiveDemoSimulator } from './components/LiveDemoSimulator.js';
import { ProjectFormModal } from './components/ProjectFormModal.js';
import { InteractiveTerminal } from './components/InteractiveTerminal.js';
import { AIAssistantModal } from './components/AIAssistantModal.js';
import { ResumeModal } from './components/ResumeModal.js';

import { Sparkles, Terminal as TerminalIcon, AlertCircle, RefreshCw } from 'lucide-react';

export function App() {
  // Data State
  const [profile, setProfile] = useState<DeveloperProfile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [guides, setGuides] = useState<DeploymentGuide[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // App & Modal States
  const [adminMode, setAdminMode] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedArchProject, setSelectedArchProject] = useState<Project | null>(null);
  const [selectedDemoProject, setSelectedDemoProject] = useState<Project | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Fetch initial data from backend API
  const loadPortfolioData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [
        profileData,
        projectsData,
        skillsData,
        expData,
        guidesData
      ] = await Promise.all([
        api.getProfile(),
        api.getProjects(),
        api.getSkills(),
        api.getExperience(),
        api.getDeploymentGuides()
      ]);

      setProfile(profileData);
      setProjects(projectsData);
      setSkills(skillsData);
      setExperience(expData.experience);
      setEducation(expData.education);
      setGuides(guidesData);
    } catch (err: any) {
      console.error("Failed to load portfolio database:", err);
      setError("Unable to connect to backend server. Make sure server is running on port 3000.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolioData();
  }, []);

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'skills', 'experience', 'deployment', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(s);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handlers
  const handleLikeProject = async (projectId: string) => {
    try {
      const res = await api.likeProject(projectId);
      setProjects(prev => prev.map(p => p.id === projectId ? { ...p, stars: res.stars } : p));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveProject = async (projectData: Partial<Project>) => {
    if (editingProject) {
      const updated = await api.updateProject(editingProject.id, projectData);
      setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
    } else {
      const created = await api.createProject(projectData);
      setProjects(prev => [created, ...prev]);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    if (!window.confirm("Are you sure you want to delete this project from the database?")) return;
    try {
      await api.deleteProject(projectId);
      setProjects(prev => prev.filter(p => p.id !== projectId));
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetDatabase = async () => {
    if (!window.confirm("Reset all project records in database to sample defaults?")) return;
    try {
      await api.resetSampleData();
      await loadPortfolioData();
    } catch (e) {
      console.error(e);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-300 space-y-4">
        <div className="w-10 h-10 rounded-xl bg-indigo-950 border border-indigo-600/60 flex items-center justify-center animate-pulse">
          <RefreshCw className="w-5 h-5 text-indigo-400 animate-spin" />
        </div>
        <p className="font-mono text-xs text-slate-400">
          Connecting to Express API on Port 3000 & Initializing Database...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white relative">
      {/* Navigation Header */}
      <Navbar
        profile={profile}
        activeSection={activeSection}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        adminMode={adminMode}
        onToggleAdmin={() => setAdminMode(!adminMode)}
      />

      {/* Main Content Flow */}
      <main className="relative z-10">
        {error && (
          <div className="max-w-4xl mx-auto px-4 pt-24">
            <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
              <button
                onClick={loadPortfolioData}
                className="px-3 py-1 rounded bg-rose-900 hover:bg-rose-800 text-white font-medium"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <Hero
          profile={profile}
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenAI={() => setIsAIOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* Projects Section (Databases, Stack, Architecture, Live Demos) */}
        <ProjectsSection
          projects={projects}
          onOpenArchitecture={(p) => setSelectedArchProject(p)}
          onOpenDemo={(p) => setSelectedDemoProject(p)}
          onLike={handleLikeProject}
          adminMode={adminMode}
          onAddNewProject={() => { setEditingProject(null); setIsProjectFormOpen(true); }}
          onEditProject={(p) => { setEditingProject(p); setIsProjectFormOpen(true); }}
          onDeleteProject={handleDeleteProject}
          onResetDatabase={handleResetDatabase}
        />

        {/* Technical Skills & Competencies Matrix */}
        <SkillsSection skills={skills} />

        {/* Career Experience & Education Timeline */}
        <ExperienceSection experience={experience} education={education} />

        {/* Deployment & Hosting Hub (Heroku, Netlify, Vercel, Cloud Run) */}
        <DeployGuideSection guides={guides} />

        {/* Contact & Inquiry Section with Real-Time Database Inbox */}
        <ContactSection profile={profile} />
      </main>

      {/* Footer */}
      <Footer
        profile={profile}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />

      {/* Floating Action Pill for Quick AI / Terminal Launch */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        <button
          onClick={() => setIsTerminalOpen(true)}
          id="btn-floating-terminal"
          className="p-3.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-emerald-400 shadow-xl backdrop-blur-md transition-all hover:scale-110"
          title="Open CLI Terminal"
        >
          <TerminalIcon className="w-5 h-5" />
        </button>

        <button
          onClick={() => setIsAIOpen(true)}
          id="btn-floating-ai"
          className="flex items-center gap-2 px-4 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-xs shadow-xl shadow-indigo-600/30 transition-all hover:scale-105"
          title="Open AI Portfolio Copilot"
        >
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="hidden sm:inline">Ask AI Assistant</span>
        </button>
      </div>

      {/* MODALS */}
      {/* System Architecture Deep Dive */}
      <ArchitectureModal
        project={selectedArchProject}
        onClose={() => setSelectedArchProject(null)}
        onOpenDemo={(p) => {
          setSelectedArchProject(null);
          setSelectedDemoProject(p);
        }}
      />

      {/* Live Interactive Sandbox / Simulator */}
      <LiveDemoSimulator
        project={selectedDemoProject}
        onClose={() => setSelectedDemoProject(null)}
      />

      {/* Project Database CRUD Modal */}
      <ProjectFormModal
        project={editingProject}
        isOpen={isProjectFormOpen}
        onClose={() => { setIsProjectFormOpen(false); setEditingProject(null); }}
        onSave={handleSaveProject}
      />

      {/* Interactive CLI Terminal Window */}
      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        profile={profile}
        projects={projects}
        skills={skills}
        onOpenProjectDemo={(p) => {
          setIsTerminalOpen(false);
          setSelectedDemoProject(p);
        }}
      />

      {/* AI Assistant Powered by Gemini 3.7 */}
      <AIAssistantModal
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        profile={profile}
      />

      {/* Printable Resume / CV Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        profile={profile}
        experience={experience}
        education={education}
        skills={skills}
        projects={projects}
      />
    </div>
  );
}
export default App;
