import React, { useState } from 'react';
import { DeploymentGuide } from '../types.js';
import { 
  Cloud, 
  Copy, 
  Check, 
  Terminal, 
  FileCode, 
  CheckCircle2, 
  ExternalLink,
  Shield,
  Zap
} from 'lucide-react';

interface DeployGuideSectionProps {
  guides: DeploymentGuide[];
}

export const DeployGuideSection: React.FC<DeployGuideSectionProps> = ({ guides }) => {
  const [activeGuideId, setActiveGuideId] = useState<string>(guides[0]?.id || 'deploy-vercel');
  const [copiedFile, setCopiedFile] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState<number | null>(null);

  const currentGuide = guides.find(g => g.id === activeGuideId) || guides[0];

  const handleCopyFile = () => {
    if (!currentGuide) return;
    navigator.clipboard.writeText(currentGuide.configContent);
    setCopiedFile(true);
    setTimeout(() => setCopiedFile(false), 2000);
  };

  const handleCopyCmd = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(idx);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section id="deployment" className="py-20 md:py-28 bg-slate-950/70 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-left border-b border-slate-800 pb-6 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/50">
            <Cloud className="w-3.5 h-3.5" />
            <span>DevOps & Production Hosting</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
            Hosting & Deployment Guide
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Production deployment blueprints for Heroku, Netlify, Vercel, Google Cloud Run, and Docker. Copy instant configurations and launch with zero downtime.
          </p>
        </div>

        {/* Platform Tabs */}
        <div className="flex flex-wrap gap-2">
          {guides.map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveGuideId(g.id)}
              id={`tab-deploy-${g.platform.toLowerCase().replace(/\s+/g, '-')}`}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
                activeGuideId === g.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <Cloud className="w-4 h-4" />
              <span>{g.platform}</span>
            </button>
          ))}
        </div>

        {/* Guide Content Display */}
        {currentGuide && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
            {/* Steps & Overview (Col 1-7) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white font-display">
                      {currentGuide.title}
                    </h3>
                    <p className="text-xs text-indigo-400 font-mono mt-0.5">
                      {currentGuide.badge} • Deploy Time: {currentGuide.deployTime}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentGuide.description}
                </p>

                {/* Step-by-Step Checklist */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Deployment Steps:
                  </div>
                  {currentGuide.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-950 border border-indigo-700/60 text-indigo-300 text-xs font-bold flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                {/* Platform Pros */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Platform Key Benefits:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {currentGuide.pros.map((pro, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{pro}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CLI Command Block */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    CLI Quick Start Script
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">Terminal ready</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800/80 font-mono text-xs text-slate-200 space-y-2">
                  {currentGuide.cliCommands.map((cmd, idx) => (
                    <div key={idx} className="flex items-center justify-between group">
                      <span className={cmd.startsWith('#') ? 'text-slate-500 italic' : 'text-emerald-400'}>
                        {cmd}
                      </span>
                      {cmd && !cmd.startsWith('#') && (
                        <button
                          onClick={() => handleCopyCmd(cmd, idx)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-white transition-opacity"
                          title="Copy command"
                        >
                          {copiedCmd === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Copyable Config File (Col 8-12) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <FileCode className="w-4 h-4 text-indigo-400" />
                    <span className="font-bold text-white">{currentGuide.configFilename}</span>
                  </div>

                  <button
                    onClick={handleCopyFile}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/90 hover:bg-indigo-500 text-white text-xs font-medium transition-colors"
                  >
                    {copiedFile ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Config</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto max-h-[380px]">
                  <pre>{currentGuide.configContent}</pre>
                </div>

                <div className="text-[11px] text-slate-400 space-y-1 pt-1">
                  <p className="flex items-center gap-1.5 text-indigo-300 font-medium">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Drop this file at your repository root to configure automatic builds.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
