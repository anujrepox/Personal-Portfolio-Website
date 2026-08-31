import React from 'react';
import { Project } from '../types.js';
import { 
  X, 
  Database, 
  Server, 
  Layout, 
  Workflow, 
  CheckCircle, 
  Layers, 
  ExternalLink,
  Github,
  Zap
} from 'lucide-react';

interface ArchitectureModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenDemo: (project: Project) => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({
  project,
  onClose,
  onOpenDemo
}) => {
  if (!project) return null;

  const arch = project.architecture;

  return (
    <div 
      id="architecture-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div 
        id="architecture-modal-content"
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-left my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          id="btn-close-arch-modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-indigo-950/70 border border-indigo-700/60 text-indigo-300">
              {project.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Architecture & System Design
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
            {project.title}
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            {arch?.summary || project.summary}
          </p>
        </div>

        {/* 3-Tier Layer Architecture Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          {/* Frontend Layer */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="flex items-center gap-2 text-cyan-400 mb-2 font-semibold text-sm">
              <Layout className="w-4 h-4" />
              <span>Frontend Client</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">
              {arch?.frontend || "React 19 SPA with Tailwind CSS & Motion"}
            </p>
          </div>

          {/* Backend API Layer */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="flex items-center gap-2 text-indigo-400 mb-2 font-semibold text-sm">
              <Server className="w-4 h-4" />
              <span>Backend Services</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">
              {arch?.backend || "Node.js / Express with TypeScript REST APIs"}
            </p>
          </div>

          {/* Database & Storage Layer */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="flex items-center gap-2 text-emerald-400 mb-2 font-semibold text-sm">
              <Database className="w-4 h-4" />
              <span>Database & Cache</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">
              {arch?.database || "PostgreSQL with indexing and Redis caching"}
            </p>
          </div>
        </div>

        {/* Data Flow Diagram Steps */}
        {arch?.diagramSteps && arch.diagramSteps.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Workflow className="w-4 h-4 text-indigo-400" />
              <span>Request Lifecycle & Data Flow</span>
            </h3>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2.5">
              {arch.diagramSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 font-mono">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-900/60 border border-indigo-700/60 text-indigo-300 text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Engineering Decisions */}
        {arch?.keyDecisions && arch.keyDecisions.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>Key Architectural Trade-offs</span>
            </h3>
            <div className="space-y-2">
              {arch.keyDecisions.map((dec, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-950/50 border border-slate-800 text-xs sm:text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{dec}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance Metrics Summary */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/60 text-center">
              <div className="text-xs text-slate-400 mb-1">{metric.label}</div>
              <div className="text-base sm:text-lg font-bold text-white font-mono">{metric.value}</div>
              {metric.trend && (
                <div className="text-[10px] text-emerald-400 font-medium">{metric.trend}</div>
              )}
            </div>
          ))}
        </div>

        {/* Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View Source Code</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenDemo(project);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-[1.02]"
            >
              <Zap className="w-4 h-4" />
              <span>Launch Interactive Simulator</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
