import React, { useState, useEffect } from 'react';
import { DeveloperProfile } from '../types.js';
import { 
  ArrowRight, 
  Terminal, 
  Sparkles, 
  Github, 
  Linkedin, 
  Twitter, 
  Database, 
  Server, 
  Cpu, 
  Activity, 
  CheckCircle2,
  Download
} from 'lucide-react';

interface HeroProps {
  profile: DeveloperProfile | null;
  onOpenAIModal: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

const ROLES = [
  "Senior Full-Stack Software Engineer",
  "Distributed Systems Architect",
  "PostgreSQL & Database Optimization Specialist",
  "Node.js & Express API Engineer",
  "Generative AI & Agent Workflow Developer"
];

const TECH_PILLS = [
  { name: "Node.js / Express", color: "border-emerald-500/40 text-emerald-300 bg-emerald-950/40" },
  { name: "PostgreSQL & pgvector", color: "border-blue-500/40 text-blue-300 bg-blue-950/40" },
  { name: "Redis In-Memory", color: "border-rose-500/40 text-rose-300 bg-rose-950/40" },
  { name: "React 19 & TypeScript", color: "border-cyan-500/40 text-cyan-300 bg-cyan-950/40" },
  { name: "Docker & Cloud Run", color: "border-indigo-500/40 text-indigo-300 bg-indigo-950/40" },
  { name: "Gemini 3.7 AI SDK", color: "border-purple-500/40 text-purple-300 bg-purple-950/40" }
];

export const Hero: React.FC<HeroProps> = ({
  profile,
  onOpenAIModal,
  onOpenTerminal,
  onOpenResume
}) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="hero-section"
      className="relative pt-32 pb-20 md:pt-38 md:pb-28 overflow-hidden"
    >
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] bg-emerald-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content (Col 1-7) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status & Intro badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 text-xs font-mono shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Full-Stack Architecture & Database Engineering</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-indigo-300">{profile?.name || 'Alex Morgan'}</span>
              </h1>
              
              {/* Dynamic Role Line */}
              <div className="h-10 sm:h-12 flex items-center">
                <p className="text-xl sm:text-2xl font-semibold text-indigo-400 font-display">
                  {ROLES[roleIndex]}
                </p>
              </div>
            </div>

            {/* Bio summary */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {profile?.headline || 'Architecting high-throughput backend services, resilient database systems & reactive web interfaces.'}
            </p>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {TECH_PILLS.map((pill) => (
                <span
                  key={pill.name}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium border ${pill.color}`}
                >
                  {pill.name}
                </span>
              ))}
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <a
                href="#projects"
                id="cta-explore-projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
              >
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenAIModal}
                id="cta-ask-ai"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-indigo-500/40 text-indigo-200 text-sm font-medium transition-colors"
              >
                <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span>Ask AI Copilot</span>
              </button>

              <button
                onClick={onOpenTerminal}
                id="cta-open-cli"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-sm font-mono transition-colors"
              >
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>CLI Mode</span>
              </button>
            </div>

            {/* Social Links & Quick Contact */}
            <div className="flex items-center gap-4 pt-3 text-slate-400 text-sm">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Connect:</span>
              <a 
                href={profile?.github || "https://github.com"} 
                target="_blank" 
                rel="noreferrer"
                id="social-github-link"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href={profile?.linkedin || "https://linkedin.com"} 
                target="_blank" 
                rel="noreferrer"
                id="social-linkedin-link"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href={profile?.twitter || "https://x.com"} 
                target="_blank" 
                rel="noreferrer"
                id="social-twitter-link"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="Twitter Profile"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <button
                onClick={onOpenResume}
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 ml-2 font-medium"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Interactive Metric Showcase Cards (Col 8-12) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Terminal Preview Card */}
            <div 
              onClick={onOpenTerminal}
              className="cursor-pointer group relative rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-xl hover:border-indigo-500/50 transition-all"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Terminal className="w-3 h-3 text-emerald-400" />
                  <span>bash — devfolio-cli</span>
                </span>
              </div>

              <div className="font-mono text-xs space-y-2 text-left">
                <p className="text-slate-400">
                  <span className="text-indigo-400">alex@server</span>:<span className="text-emerald-400">~</span>$ curl https://api.devfolio.internal/profile/summary
                </p>
                <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 text-slate-300 space-y-1">
                  <p className="text-indigo-300 font-semibold">{`{`}</p>
                  <p className="pl-3 text-emerald-300">"status": "Production Ready",</p>
                  <p className="pl-3 text-amber-300">"core_stack": ["Node.js", "PostgreSQL", "React", "Redis"],</p>
                  <p className="pl-3 text-blue-300">"scale": "45,000 req/sec telemetry pipeline"</p>
                  <p className="text-indigo-300 font-semibold">{`}`}</p>
                </div>
                <p className="text-slate-500 text-[11px] flex items-center justify-between pt-1">
                  <span>Click to interact with terminal</span>
                  <span className="text-indigo-400 font-medium group-hover:translate-x-1 transition-transform">Run command →</span>
                </p>
              </div>
            </div>

            {/* 4-Stat Metric Bento Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Server className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-medium">Experience</span>
                </div>
                <div className="text-2xl font-bold text-white font-display">
                  {profile?.yearsExperience || 6}+ Years
                </div>
                <div className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Full-Stack & Systems</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-medium">Production Deploys</span>
                </div>
                <div className="text-2xl font-bold text-white font-display">
                  {profile?.productionDeploys || 340}+
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  <span>Zero-Downtime Releases</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Database className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-medium">Global Users</span>
                </div>
                <div className="text-2xl font-bold text-white font-display">
                  {profile?.globalUsersServed || "1.2M+"}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  <span>Worldwide Scale</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-medium">Open Source</span>
                </div>
                <div className="text-2xl font-bold text-white font-display">
                  {profile?.githubContributions || 2480}+
                </div>
                <div className="text-[11px] text-indigo-400 mt-0.5">
                  <span>Commits & PRs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
