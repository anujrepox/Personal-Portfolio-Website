import React, { useState, useRef, useEffect } from 'react';
import { Project, Skill, DeveloperProfile } from '../types.js';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft } from 'lucide-react';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: DeveloperProfile | null;
  projects: Project[];
  skills: Skill[];
  onOpenProjectDemo: (project: Project) => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  isOpen,
  onClose,
  profile,
  projects,
  skills,
  onOpenProjectDemo
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isMaximized, setIsMaximized] = useState(false);
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: 'init-1',
      command: 'devfolio-cli --version',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-emerald-400 font-bold">DevFolio CLI v3.4.0 (Express + Node.js Port 3000)</p>
          <p className="text-xs text-slate-400">Type <span className="text-amber-300 font-bold">help</span> to view all available commands, or explore projects with <span className="text-indigo-300 font-bold">projects</span>.</p>
        </div>
      ),
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, logs]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr: string) => {
    const raw = cmdStr.trim();
    if (!raw) return;

    setHistory(prev => [...prev, raw]);
    setHistoryIndex(-1);

    const parts = raw.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').trim();

    let outputNode: React.ReactNode = null;

    switch (mainCmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-indigo-300 font-bold mb-1">Available Terminal Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
              <p><span className="text-emerald-400">projects</span> — List all projects & categories</p>
              <p><span className="text-emerald-400">cat &lt;slug&gt;</span> — Inspect project architecture</p>
              <p><span className="text-emerald-400">skills</span> — Display technical skill proficiency</p>
              <p><span className="text-emerald-400">profile</span> — Print developer bio & contact</p>
              <p><span className="text-emerald-400">curl /api/health</span> — Ping live backend Express API</p>
              <p><span className="text-emerald-400">deploy &lt;target&gt;</span> — Show Heroku/Vercel/Netlify guide</p>
              <p><span className="text-emerald-400">clear</span> — Clear terminal window</p>
              <p><span className="text-emerald-400">exit</span> — Close terminal</p>
            </div>
          </div>
        );
        break;

      case 'projects':
      case 'ls':
        outputNode = (
          <div className="space-y-2 text-xs font-mono">
            <p className="text-slate-400">Total Projects in Database: {projects.length}</p>
            <div className="space-y-1">
              {projects.map(p => (
                <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 p-1.5 rounded bg-slate-950/60 border border-slate-800">
                  <div>
                    <span className="text-indigo-300 font-bold">{p.slug}</span>
                    <span className="text-slate-500 ml-2">[{p.category}]</span>
                  </div>
                  <span className="text-emerald-400">★ {p.stars} stars • {p.status}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 pt-1">Tip: Run <span className="text-amber-300">cat cloudpulse-apm</span> to see full architecture specs.</p>
          </div>
        );
        break;

      case 'cat':
        if (!arg) {
          outputNode = <p className="text-rose-400">Usage: cat &lt;project-slug&gt; (e.g. cat cloudpulse-apm)</p>;
        } else {
          const target = projects.find(p => p.slug.toLowerCase() === arg.toLowerCase() || p.id === arg);
          if (target) {
            outputNode = (
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono space-y-2 text-slate-300">
                <p className="text-emerald-400 font-bold text-sm">{target.title} ({target.category})</p>
                <p className="text-slate-300">{target.summary}</p>
                <div className="text-indigo-300">
                  <p>Database: {target.architecture?.database}</p>
                  <p>Backend: {target.architecture?.backend}</p>
                  <p>Frontend: {target.architecture?.frontend}</p>
                </div>
                <div className="flex gap-3 text-[11px] text-slate-400 pt-1">
                  {target.metrics?.map((m, i) => (
                    <span key={i} className="text-amber-300">{m.label}: {m.value}</span>
                  ))}
                </div>
              </div>
            );
          } else {
            outputNode = <p className="text-rose-400">Project not found: '{arg}'. Run 'projects' to see list.</p>;
          }
        }
        break;

      case 'skills':
        outputNode = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
            {skills.slice(0, 10).map(s => (
              <div key={s.id} className="p-2 rounded bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-200">{s.name}</span>
                <span className="text-emerald-400 font-bold">{s.level}% ({s.experienceYears}y)</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'profile':
      case 'whoami':
        outputNode = (
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono space-y-1.5 text-slate-300">
            <p className="text-indigo-400 font-bold text-sm">{profile?.name} — {profile?.title}</p>
            <p className="text-slate-400">{profile?.headline}</p>
            <p className="text-emerald-400">Availability: {profile?.availability}</p>
            <p className="text-slate-400">Location: {profile?.location}</p>
            <p className="text-indigo-300">Email: {profile?.email}</p>
          </div>
        );
        break;

      case 'curl':
        if (arg.includes('/api/health') || arg.includes('health')) {
          outputNode = (
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
              <p>{`HTTP/1.1 200 OK`}</p>
              <p>{`Content-Type: application/json`}</p>
              <pre className="text-slate-300 mt-1">{JSON.stringify({
                status: "ok",
                server: "Express / Node.js 22",
                port: 3000,
                database: "PostgreSQL Data Store",
                activeProjects: projects.length,
                health: "100% Operational"
              }, null, 2)}</pre>
            </div>
          );
        } else {
          outputNode = (
            <div className="text-xs font-mono text-slate-300">
              <p className="text-emerald-400">Simulating GET {arg || '/api/projects'}...</p>
              <p className="text-slate-400">Returned {projects.length} project records in 4.2ms.</p>
            </div>
          );
        }
        break;

      case 'deploy':
        outputNode = (
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono space-y-2">
            <p className="text-amber-300 font-bold">Deployment Options Supported:</p>
            <p className="text-slate-300">• <span className="text-indigo-400 font-bold">Vercel:</span> `vercel --prod` (Frontend & Serverless)</p>
            <p className="text-slate-300">• <span className="text-indigo-400 font-bold">Netlify:</span> `netlify deploy --prod --dir=dist`</p>
            <p className="text-slate-300">• <span className="text-indigo-400 font-bold">Heroku:</span> `git push heroku main` (Node.js & PostgreSQL Dynos)</p>
            <p className="text-slate-300">• <span className="text-indigo-400 font-bold">Google Cloud Run:</span> `gcloud run deploy --port 3000`</p>
            <p className="text-[11px] text-slate-400">Scroll down to the Deployment Hub section for copyable configs.</p>
          </div>
        );
        break;

      case 'clear':
        setLogs([]);
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      default:
        outputNode = (
          <p className="text-rose-400 text-xs font-mono">
            command not found: {mainCmd}. Type <span className="text-amber-300 font-bold">help</span> for a list of commands.
          </p>
        );
    }

    setLogs(prev => [
      ...prev,
      {
        id: `cmd-${Date.now()}`,
        command: raw,
        output: outputNode,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      if (history.length > 0) {
        const nextIdx = historyIndex + 1 < history.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <div 
      id="terminal-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-hidden"
      onClick={onClose}
    >
      <div 
        id="terminal-window"
        className={`relative bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col transition-all duration-200 overflow-hidden ${
          isMaximized ? 'w-full h-full max-w-none rounded-none' : 'w-full max-w-4xl h-[580px]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 select-none">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <button onClick={onClose} className="w-3 h-3 rounded-full bg-rose-500 hover:opacity-80 transition-opacity" />
              <button onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-amber-500 hover:opacity-80 transition-opacity" />
              <button onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-emerald-500 hover:opacity-80 transition-opacity" />
            </div>
            <span className="text-xs font-mono text-slate-300 ml-3 flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>alex@devfolio-server: ~/portfolio</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="p-1 rounded text-slate-400 hover:text-white"
            >
              {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Screen Body */}
        <div 
          className="flex-1 p-4 sm:p-6 overflow-y-auto text-left font-mono text-xs space-y-4"
          onClick={() => inputRef.current?.focus()}
        >
          {logs.map((log) => (
            <div key={log.id} className="space-y-1.5">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-emerald-400">alex@server</span>
                <span className="text-slate-600">:</span>
                <span className="text-indigo-400">~</span>
                <span className="text-slate-400">$</span>
                <span className="text-white font-bold">{log.command}</span>
                <span className="text-[10px] text-slate-600 ml-auto">{log.timestamp}</span>
              </div>
              <div className="pl-3 border-l border-slate-800/80">
                {log.output}
              </div>
            </div>
          ))}

          {/* Active Input Line */}
          <div className="flex items-center gap-2 text-slate-400 pt-1">
            <span className="text-emerald-400">alex@server</span>
            <span className="text-slate-600">:</span>
            <span className="text-indigo-400">~</span>
            <span className="text-slate-400">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none caret-emerald-400"
              autoFocus
              placeholder="type 'help' or command..."
            />
          </div>

          <div ref={bottomRef} />
        </div>

        {/* Terminal Footer Bar */}
        <div className="px-4 py-2 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span>PORT: 3000</span>
            <span>NODE_ENV: production</span>
            <span>SHELL: /bin/bash</span>
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <span>Press</span>
            <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-300">Enter</kbd>
            <span>to execute</span>
          </div>
        </div>
      </div>
    </div>
  );
};
