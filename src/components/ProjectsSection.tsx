import React, { useState, useMemo } from 'react';
import { Project, ProjectCategory } from '../types.js';
import { ProjectCard } from './ProjectCard.js';
import { 
  Search, 
  Filter, 
  Plus, 
  RotateCcw, 
  Layers, 
  Database, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface ProjectsSectionProps {
  projects: Project[];
  onOpenArchitecture: (project: Project) => void;
  onOpenDemo: (project: Project) => void;
  onLike: (projectId: string) => Promise<void>;
  adminMode: boolean;
  onAddNewProject: () => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
  onResetDatabase: () => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'AI & ML',
  'Distributed Systems',
  'Cloud & DevOps',
  'Mobile & Web'
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onOpenArchitecture,
  onOpenDemo,
  onLike,
  adminMode,
  onAddNewProject,
  onEditProject,
  onDeleteProject,
  onResetDatabase
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Extract all unique tags
  const allTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach(p => {
      p.tags.forEach(t => set.add(t));
      p.techStack.forEach(ts => set.add(ts));
    });
    return Array.from(set).slice(0, 10);
  }, [projects]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      // Category check
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }
      // Tag check
      if (selectedTag) {
        const matchesTag = p.tags.some(t => t.toLowerCase() === selectedTag.toLowerCase()) ||
          p.techStack.some(ts => ts.toLowerCase().includes(selectedTag.toLowerCase()));
        if (!matchesTag) return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery = 
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.techStack.some(t => t.toLowerCase().includes(q)) ||
          p.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }
      return true;
    });
  }, [projects, selectedCategory, selectedTag, searchQuery]);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6 text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono text-indigo-400 bg-indigo-950/60 border border-indigo-800/50">
              <Layers className="w-3.5 h-3.5" />
              <span>Production Architecture & Code</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              Featured Projects & Systems
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl">
              Engineered with PostgreSQL, Node.js/Express, Redis, and React. Explore system designs, live interactive sandboxes, and production metrics.
            </p>
          </div>

          {/* Database Actions */}
          <div className="flex items-center gap-2">
            {adminMode && (
              <button
                onClick={onAddNewProject}
                id="btn-add-project-admin"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project to DB</span>
              </button>
            )}

            <button
              onClick={onResetDatabase}
              id="btn-reset-db"
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-medium transition-colors"
              title="Reset to default seeded sample projects"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Sample DB</span>
            </button>
          </div>
        </div>

        {/* Filter Controls: Category Tabs & Search */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-900/80 border border-slate-800">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search stack, title, or metrics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          {/* Quick Tag Pills */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 font-mono text-[11px]">Filter by Tag:</span>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors border ${
                    selectedTag === tag
                      ? 'bg-indigo-950 text-indigo-300 border-indigo-600'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  #{tag}
                </button>
              ))}
              {selectedTag && (
                <button
                  onClick={() => setSelectedTag(null)}
                  className="text-[11px] text-rose-400 hover:text-rose-300 underline font-mono ml-1"
                >
                  Clear Tag Filter
                </button>
              )}
            </div>
          )}
        </div>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenArchitecture={onOpenArchitecture}
                onOpenDemo={onOpenDemo}
                onLike={onLike}
                adminMode={adminMode}
                onEdit={onEditProject}
                onDelete={onDeleteProject}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-2xl bg-slate-900/50 border border-slate-800 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
              <Filter className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-white">No matching projects found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Try adjusting your search query, selecting another category, or clearing active tag filters.
            </p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setSelectedTag(null); }}
              className="px-4 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium hover:bg-slate-700 transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
