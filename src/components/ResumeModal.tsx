import React from 'react';
import { DeveloperProfile, ExperienceItem, EducationItem, Skill, Project } from '../types.js';
import { X, Printer, Download, Mail, MapPin, Globe, Github, Linkedin, CheckCircle2 } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: DeveloperProfile | null;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: Skill[];
  projects: Project[];
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  profile,
  experience,
  education,
  skills,
  projects
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div 
        id="resume-modal-content"
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-10 text-left my-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Actions Bar (Screen only) */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono text-xs">
              CV / Resume View
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Ready for Download & Print
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              id="btn-print-resume"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Container */}
        <div className="bg-slate-950 p-6 sm:p-8 rounded-xl border border-slate-800 text-slate-200 space-y-6">
          {/* Header */}
          <div className="border-b border-slate-800 pb-5 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {profile?.name || 'Alex Morgan'}
            </h1>
            <p className="text-sm font-semibold text-indigo-400">
              {profile?.title || 'Staff Full-Stack & Systems Engineer'}
            </p>
            
            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                {profile?.email}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                {profile?.location}
              </span>
              <span className="flex items-center gap-1">
                <Github className="w-3.5 h-3.5 text-slate-300" />
                github.com/alexmorgan
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-300 font-mono">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {profile?.about}
            </p>
          </div>

          {/* Technical Skills Matrix */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-300 font-mono">
              Technical Core Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">Backend & Languages:</span>
                <span className="text-slate-200">TypeScript, Node.js, Express, Python, Go, REST APIs, GraphQL, gRPC</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">Databases & Caching:</span>
                <span className="text-slate-200">PostgreSQL (Partitions, Indexes, Locks), Redis, MongoDB, MySQL</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">Frontend Engineering:</span>
                <span className="text-slate-200">React 19, Tailwind CSS, Motion, D3.js / Recharts, Vite SPA</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">Cloud & Infrastructure:</span>
                <span className="text-slate-200">Docker, Kubernetes, AWS, Google Cloud Run, Heroku, Vercel, CI/CD</span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-300 font-mono">
              Work Experience
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono">
                    <span className="text-white font-bold text-sm">{exp.role} — <span className="text-indigo-400">{exp.company}</span></span>
                    <span className="text-slate-400">{exp.period} | {exp.location}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{exp.description}</p>
                  <div className="space-y-1 pt-1">
                    {exp.achievements.map((ach, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-300 font-mono">
              Education & Certifications
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start text-xs font-mono">
                <div>
                  <span className="text-white font-bold block">{edu.degree}</span>
                  <span className="text-slate-400">{edu.institution} • {edu.location}</span>
                </div>
                <span className="text-slate-400">{edu.period}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
