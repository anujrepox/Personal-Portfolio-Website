import React from 'react';
import { DeveloperProfile } from '../types.js';
import { Terminal, Github, Linkedin, Twitter, Heart, ArrowUp, Database, Server } from 'lucide-react';

interface FooterProps {
  profile: DeveloperProfile | null;
  onOpenTerminal: () => void;
  onOpenAI: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  profile,
  onOpenTerminal,
  onOpenAI
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 sm:py-16 text-slate-400 text-xs text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-900 pb-8">
          {/* Brand & Stack Info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-bold font-display text-base sm:text-lg">
                {profile?.name || 'Alex Morgan'}
              </span>
              <span className="text-slate-600">/</span>
              <span className="font-mono text-xs text-indigo-400">Full-Stack Portfolio Engine</span>
            </div>
            <p className="text-slate-500 text-xs max-w-md">
              Constructed with Express (Node.js), PostgreSQL Data Storage, React 19, Tailwind CSS, and Gemini 3.7 AI Copilot.
            </p>
          </div>

          {/* Quick Shortcuts */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenTerminal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white font-mono transition-colors"
            >
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>CLI Terminal</span>
            </button>

            <button
              onClick={onOpenAI}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-950 hover:bg-indigo-900 border border-indigo-800 text-indigo-300 font-mono transition-colors"
            >
              <span>AI Copilot</span>
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Credits & Social */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Server className="w-3 h-3 text-indigo-400" />
              <span>Port 3000 Active</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Database className="w-3 h-3 text-emerald-400" />
              <span>Database Connected</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <a href={profile?.github || "https://github.com"} target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={profile?.linkedin || "https://linkedin.com"} target="_blank" rel="noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href={profile?.twitter || "https://x.com"} target="_blank" rel="noreferrer" className="hover:text-white">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
