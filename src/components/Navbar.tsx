import React, { useState, useEffect } from 'react';
import { DeveloperProfile } from '../types.js';
import { 
  Code2, 
  Sparkles, 
  Terminal, 
  FileText, 
  Layers, 
  Cpu, 
  Send, 
  Cloud, 
  ShieldCheck, 
  Menu, 
  X,
  ExternalLink
} from 'lucide-react';

interface NavbarProps {
  profile: DeveloperProfile | null;
  onOpenAIModal: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  adminMode: boolean;
  onToggleAdminMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  onOpenAIModal,
  onOpenTerminal,
  onOpenResume,
  adminMode,
  onToggleAdminMode
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects', icon: Layers },
    { name: 'Skills', href: '#skills', icon: Cpu },
    { name: 'Experience', href: '#experience', icon: Code2 },
    { name: 'Deployment Hub', href: '#deployment', icon: Cloud },
    { name: 'Contact', href: '#contact', icon: Send },
  ];

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/40 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Status */}
        <div className="flex items-center gap-4">
          <a 
            href="#" 
            id="brand-logo-link"
            className="flex items-center gap-2.5 group text-slate-100"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 p-[1px] shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <span className="font-mono font-bold text-indigo-400 text-lg">&lt;/&gt;</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-base font-display flex items-center gap-1.5">
                {profile?.name || 'Alex Morgan'}
                <span className="text-xs text-indigo-400 font-mono font-normal">.dev</span>
              </span>
              <span className="text-[11px] text-slate-400 font-medium">Full-Stack Engineer</span>
            </div>
          </a>

          {/* Availability Pill */}
          <div 
            id="availability-indicator"
            className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/50 text-emerald-300 text-xs font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{profile?.availability || 'Available for Hire'}</span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                <Icon className="w-4 h-4 text-slate-400" />
                <span>{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Interactive Action Buttons */}
        <div className="flex items-center gap-2">
          {/* AI Copilot Trigger */}
          <button
            onClick={onOpenAIModal}
            id="btn-ai-copilot"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-950/70 border border-indigo-700/60 hover:bg-indigo-900/60 text-indigo-200 text-xs font-medium transition-all shadow-sm shadow-indigo-900/20 hover:scale-[1.02]"
            title="Ask AI Assistant about portfolio & experience"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span className="hidden sm:inline">AI Copilot</span>
          </button>

          {/* Interactive Terminal Trigger */}
          <button
            onClick={onOpenTerminal}
            id="btn-open-terminal"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-mono transition-colors"
            title="Open Interactive CLI Terminal"
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>CLI</span>
          </button>

          {/* Resume Modal Trigger */}
          <button
            onClick={onOpenResume}
            id="btn-open-resume"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 text-xs font-medium transition-colors"
            title="View Developer Resume"
          >
            <FileText className="w-3.5 h-3.5 text-slate-300" />
            <span className="hidden sm:inline">Resume</span>
          </button>

          {/* Admin Mode Toggle */}
          <button
            onClick={onToggleAdminMode}
            id="btn-toggle-admin-mode"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
              adminMode
                ? 'bg-amber-950/70 border-amber-600/70 text-amber-300'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-300'
            }`}
            title="Toggle Database Project CRUD Controls"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden lg:inline">{adminMode ? 'Admin (CRUD On)' : 'CRUD Mode'}</span>
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="btn-mobile-menu-toggle"
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 font-medium text-sm"
              >
                <Icon className="w-4 h-4 text-indigo-400" />
                <span>{link.name}</span>
              </a>
            );
          })}
          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAIModal(); }}
              className="flex-1 py-2 px-3 rounded-lg bg-indigo-900/50 border border-indigo-700 text-indigo-200 text-xs font-medium flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Copilot</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenTerminal(); }}
              className="flex-1 py-2 px-3 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-mono flex items-center justify-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>CLI Terminal</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
              className="flex-1 py-2 px-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
