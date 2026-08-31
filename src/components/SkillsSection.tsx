import React, { useState } from 'react';
import { Skill } from '../types.js';
import { 
  Server, 
  Database, 
  Layout, 
  Cloud, 
  Sparkles, 
  Network, 
  Code2, 
  Cpu, 
  Layers, 
  Zap, 
  HardDrive, 
  Palette, 
  Workflow, 
  Eye, 
  Box, 
  Compass, 
  GitBranch, 
  Terminal,
  CheckCircle2
} from 'lucide-react';

interface SkillsSectionProps {
  skills: Skill[];
}

const ICON_MAP: Record<string, React.ElementType> = {
  Server,
  Database,
  Layout,
  Cloud,
  Sparkles,
  Network,
  Code2,
  Cpu,
  Layers,
  Zap,
  HardDrive,
  Palette,
  Workflow,
  Eye,
  Box,
  Compass,
  GitBranch,
  Terminal
};

const CATEGORIES = [
  'All',
  'Backend',
  'Databases',
  'Frontend',
  'Cloud & DevOps',
  'AI & ML',
  'Architecture & Tools'
] as const;

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const filteredSkills = selectedCat === 'All'
    ? skills
    : skills.filter(s => s.category === selectedCat);

  return (
    <section id="skills" className="py-20 md:py-28 bg-slate-950/60 border-t border-b border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6 text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/50">
              <Cpu className="w-3.5 h-3.5" />
              <span>Technical Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              Skills & Engineering Matrix
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl">
              Specialized in high-concurrency Node.js microservices, PostgreSQL query optimization, in-memory Redis caching, and reactive React architecture.
            </p>
          </div>

          {/* Database Focus Pill */}
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3">
            <Database className="w-5 h-5 text-indigo-400 flex-shrink-0" />
            <div className="text-xs text-left">
              <span className="text-white font-semibold block">Databases Supported:</span>
              <span className="text-slate-400 font-mono text-[11px]">PostgreSQL • Redis • MongoDB • MySQL</span>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedCat === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill) => {
            const Icon = ICON_MAP[skill.iconName] || Code2;
            return (
              <div
                key={skill.id}
                id={`skill-card-${skill.id}`}
                className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700 text-left space-y-3 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 text-indigo-400 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-display">
                        {skill.name}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400">
                        {skill.category} • {skill.experienceYears}y exp
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
                    {skill.level}%
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {skill.description}
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
