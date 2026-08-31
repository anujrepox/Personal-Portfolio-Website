import React, { useState } from 'react';
import { Project } from '../types.js';
import { 
  Star, 
  Layers, 
  Zap, 
  Github, 
  ExternalLink, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Database,
  ArrowUpRight
} from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onOpenArchitecture: (project: Project) => void;
  onOpenDemo: (project: Project) => void;
  onLike: (projectId: string) => Promise<void>;
  adminMode: boolean;
  onEdit: (project: Project) => void;
  onDelete: (projectId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenArchitecture,
  onOpenDemo,
  onLike,
  adminMode,
  onEdit,
  onDelete
}) => {
  const [isLiking, setIsLiking] = useState(false);
  const [starsCount, setStarsCount] = useState(project.stars || 0);

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiking) return;
    try {
      setIsLiking(true);
      setStarsCount(prev => prev + 1);
      await onLike(project.id);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <div 
      id={`project-card-${project.slug}`}
      className="group relative flex flex-col rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 overflow-hidden"
    >
      {/* Image Header with Category Badge */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-950">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-950/85 backdrop-blur-md border border-slate-700/80 text-indigo-300 shadow-sm">
            {project.category}
          </span>

          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium border ${
            project.status === 'Production'
              ? 'bg-emerald-950/85 text-emerald-300 border-emerald-700/60'
              : project.status === 'Enterprise'
              ? 'bg-purple-950/85 text-purple-300 border-purple-700/60'
              : 'bg-blue-950/85 text-blue-300 border-blue-700/60'
          }`}>
            {project.status}
          </span>
        </div>

        {/* Admin CRUD Overlay */}
        {adminMode && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(project); }}
              className="p-1.5 rounded-lg bg-amber-950/90 border border-amber-600 text-amber-300 hover:bg-amber-900 transition-colors"
              title="Edit in Database"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(project.id); }}
              className="p-1.5 rounded-lg bg-rose-950/90 border border-rose-600 text-rose-300 hover:bg-rose-900 transition-colors"
              title="Delete from Database"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex-1 p-5 flex flex-col justify-between text-left space-y-4">
        <div className="space-y-2.5">
          {/* Title & Star Counter */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors font-display">
              {project.title}
            </h3>

            <button
              onClick={handleLike}
              className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-slate-400 hover:text-amber-400 text-xs font-mono transition-colors"
              title="Star this project"
            >
              <Star className={`w-3.5 h-3.5 ${starsCount > 0 ? 'text-amber-400 fill-amber-400' : ''}`} />
              <span>{starsCount}</span>
            </button>
          </div>

          {/* Summary */}
          <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
            {project.summary}
          </p>

          {/* Live Metrics Grid */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-2 py-1">
              {project.metrics.slice(0, 2).map((m, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 font-medium">{m.label}</div>
                  <div className="text-xs font-bold text-slate-100 font-mono">{m.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950 border border-slate-800 text-slate-300"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-400 bg-slate-950 border border-slate-800">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Card Actions Footer */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
          {/* Architecture Deep Dive */}
          <button
            onClick={() => onOpenArchitecture(project)}
            id={`btn-arch-${project.slug}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-medium transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>Architecture</span>
          </button>

          {/* Live Sandbox Launcher */}
          <button
            onClick={() => onOpenDemo(project)}
            id={`btn-demo-${project.slug}`}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600/90 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition-all hover:scale-[1.02]"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Live Demo</span>
          </button>

          {/* GitHub Source Link */}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            title="GitHub Repository"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
