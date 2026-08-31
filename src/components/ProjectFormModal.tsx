import React, { useState, useEffect } from 'react';
import { Project, ProjectCategory } from '../types.js';
import { X, Save, Plus, Trash2, Database, Layers } from 'lucide-react';

interface ProjectFormModalProps {
  project: Project | null; // null if creating
  isOpen: boolean;
  onClose: () => void;
  onSave: (projectData: Partial<Project>) => Promise<void>;
}

const CATEGORIES: ProjectCategory[] = [
  'Full-Stack',
  'AI & ML',
  'Distributed Systems',
  'Cloud & DevOps',
  'Mobile & Web'
];

export const ProjectFormModal: React.FC<ProjectFormModalProps> = ({
  project,
  isOpen,
  onClose,
  onSave
}) => {
  const isEditing = Boolean(project);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Full-Stack');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [techStackInput, setTechStackInput] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [status, setStatus] = useState<'Production' | 'Beta' | 'Open Source' | 'Enterprise'>('Production');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Architecture fields
  const [archSummary, setArchSummary] = useState('');
  const [database, setDatabase] = useState('');
  const [backend, setBackend] = useState('');
  const [frontend, setFrontend] = useState('');

  // Key metrics
  const [metric1Label, setMetric1Label] = useState('Throughput');
  const [metric1Val, setMetric1Val] = useState('10k req/s');
  const [metric2Label, setMetric2Label] = useState('Latency');
  const [metric2Val, setMetric2Val] = useState('24ms p95');

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setCategory(project.category);
      setSummary(project.summary);
      setDescription(project.description || project.summary);
      setTechStackInput(project.techStack.join(', '));
      setTagsInput(project.tags.join(', '));
      setGithubUrl(project.githubUrl || '');
      setLiveDemoUrl(project.liveDemoUrl || '');
      setImageUrl(project.imageUrl || '');
      setStatus(project.status || 'Production');
      setArchSummary(project.architecture?.summary || '');
      setDatabase(project.architecture?.database || 'PostgreSQL');
      setBackend(project.architecture?.backend || 'Node.js / Express');
      setFrontend(project.architecture?.frontend || 'React 19');

      if (project.metrics?.[0]) {
        setMetric1Label(project.metrics[0].label);
        setMetric1Val(project.metrics[0].value);
      }
      if (project.metrics?.[1]) {
        setMetric2Label(project.metrics[1].label);
        setMetric2Val(project.metrics[1].value);
      }
    } else {
      // Reset defaults
      setTitle('');
      setCategory('Full-Stack');
      setSummary('');
      setDescription('');
      setTechStackInput('Node.js, Express, PostgreSQL, React 19, TypeScript');
      setTagsInput('Node.js, PostgreSQL, React, Express');
      setGithubUrl('https://github.com');
      setLiveDemoUrl('');
      setImageUrl('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80');
      setStatus('Production');
      setArchSummary('Modern microservice-ready full-stack architecture with Express API backend and PostgreSQL database.');
      setDatabase('PostgreSQL');
      setBackend('Node.js / Express');
      setFrontend('React 19 + Tailwind');
      setMetric1Label('Latency');
      setMetric1Val('35ms');
      setMetric2Label('Throughput');
      setMetric2Val('15k req/s');
    }
  }, [project, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setError('Please provide a project title and summary.');
      return;
    }

    try {
      setIsSaving(true);
      setError(null);

      const techStack = techStackInput
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

      const tags = tagsInput
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

      const metrics = [
        { label: metric1Label, value: metric1Val },
        { label: metric2Label, value: metric2Val }
      ].filter(m => m.label && m.value);

      const payload: Partial<Project> = {
        title: title.trim(),
        category,
        summary: summary.trim(),
        description: description.trim() || summary.trim(),
        techStack: techStack.length > 0 ? techStack : ['Node.js', 'React'],
        tags: tags.length > 0 ? tags : ['Full-Stack'],
        githubUrl: githubUrl.trim() || 'https://github.com',
        liveDemoUrl: liveDemoUrl.trim() || undefined,
        imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        status,
        metrics,
        architecture: {
          summary: archSummary || 'Full-stack architecture with Express backend and PostgreSQL storage.',
          database: database || 'PostgreSQL',
          backend: backend || 'Node.js / Express',
          frontend: frontend || 'React 19',
          diagramSteps: [
            "Client Interface → Express Backend Gateway",
            `Backend Services → ${database || 'PostgreSQL'} Persistence`,
            "API Response → Reactive React Frontend"
          ]
        }
      };

      await onSave(payload);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save project');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div 
      id="project-form-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div 
        id="project-form-modal-content"
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-left my-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          id="btn-close-project-form"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 mb-1">
            <Database className="w-4 h-4" />
            <span>Database CRUD Operation</span>
          </div>
          <h2 className="text-2xl font-bold text-white font-display">
            {isEditing ? `Edit Project: ${project?.title}` : 'Add New Portfolio Project'}
          </h2>
          <p className="text-xs text-slate-400">
            Changes are persisted directly to the Express backend database.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-950/60 border border-rose-800 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Project Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Distributed Stream Engine"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 text-xs"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary */}
          <div>
            <label className="block text-slate-300 font-medium mb-1">Short Summary (1-2 sentences) *</label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="High-throughput event streaming platform with PostgreSQL & Redis."
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 text-xs"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-slate-300 font-medium mb-1">Deep Technical Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the architectural decisions, bottlenecks overcome, and business impact..."
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 text-xs leading-relaxed"
            />
          </div>

          {/* Tech Stack & Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Tech Stack (comma-separated)</label>
              <input
                type="text"
                value={techStackInput}
                onChange={(e) => setTechStackInput(e.target.value)}
                placeholder="Node.js, Express, PostgreSQL, Redis, React"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Search Tags (comma-separated)</label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="PostgreSQL, Redis, TypeScript, Docker"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 text-xs font-mono"
              />
            </div>
          </div>

          {/* Architecture Section */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>3-Tier Architecture Configuration</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Database Layer</label>
                <input
                  type="text"
                  value={database}
                  onChange={(e) => setDatabase(e.target.value)}
                  placeholder="PostgreSQL / MongoDB"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Backend Layer</label>
                <input
                  type="text"
                  value={backend}
                  onChange={(e) => setBackend(e.target.value)}
                  placeholder="Node.js / Express"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Frontend Layer</label>
                <input
                  type="text"
                  value={frontend}
                  onChange={(e) => setFrontend(e.target.value)}
                  placeholder="React 19 SPA"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs"
                />
              </div>
            </div>
          </div>

          {/* URLs & Image */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-medium mb-1">GitHub Repo URL</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/alexmorgan/project"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Cover Image URL</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 text-xs font-mono"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Writing to Database...' : isEditing ? 'Update in Database' : 'Save to Database'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
