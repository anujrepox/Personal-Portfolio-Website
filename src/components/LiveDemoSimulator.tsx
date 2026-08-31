import React, { useState, useEffect } from 'react';
import { Project } from '../types.js';
import { 
  X, 
  Play, 
  RotateCcw, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  Database, 
  Server, 
  Terminal, 
  Cpu,
  Layers
} from 'lucide-react';

interface LiveDemoSimulatorProps {
  project: Project | null;
  onClose: () => void;
}

export const LiveDemoSimulator: React.FC<LiveDemoSimulatorProps> = ({
  project,
  onClose
}) => {
  if (!project) return null;

  // Simulator States
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<'interactive' | 'logs' | 'metrics'>('interactive');
  
  // Specific simulators
  // CloudPulse simulator state
  const [traces, setTraces] = useState<Array<{ id: string; service: string; span: string; duration: number; status: '200' | '201' | '500'; timestamp: string }>>([]);
  const [reqPerSec, setReqPerSec] = useState(12500);

  // HyperStore simulator state
  const [stock, setStock] = useState(50);
  const [concurrentUsers, setConcurrentUsers] = useState(250);
  const [checkoutResults, setCheckoutResults] = useState<{ successful: number; rejected: number; oversold: number; avgLatency: number } | null>(null);

  // NeuralFlow simulator state
  const [promptInput, setPromptInput] = useState("Generate an architecture review for a high-concurrency Node.js API with PostgreSQL and Redis.");
  const [pipelineSteps, setPipelineSteps] = useState<Array<{ name: string; status: 'pending' | 'running' | 'done'; output?: string }>>([]);

  // ZeroTrust simulator state
  const [jwtToken, setJwtToken] = useState("eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzQ4MjkiLCJyb2xlIjoiU2VuaW9yRW5naW5lZXIifQ");
  const [tokenStatus, setTokenStatus] = useState<'valid' | 'revoked' | 'unverified'>('valid');

  // Logs stream
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 40)]);
  };

  // Run CloudPulse simulation
  const runCloudPulseSim = () => {
    setIsRunning(true);
    addLog(`[INGEST] Spawning 200 distributed OpenTelemetry trace spans`);
    
    const sampleServices = ["api-gateway", "auth-service", "orders-db", "redis-cache", "payment-service", "notifications-worker"];
    const generated: typeof traces = [];

    for (let i = 0; i < 6; i++) {
      const dur = Math.floor(Math.random() * 85) + 8;
      generated.push({
        id: `sp-${Math.random().toString(36).substring(2, 8)}`,
        service: sampleServices[i % sampleServices.length],
        span: `HTTP GET /api/v1/${sampleServices[i % sampleServices.length]}`,
        duration: dur,
        status: dur > 80 ? '500' : '200',
        timestamp: new Date().toLocaleTimeString()
      });
    }

    setTraces(generated);
    setReqPerSec(Math.floor(Math.random() * 15000) + 38000);
    addLog(`[POSTGRES] Batched 6,400 spans flushed to partition table public.traces_2025_08`);
    addLog(`[REDIS] Sliding window rate-limiter: 0 drops detected, p95 latency: 34ms`);

    setTimeout(() => setIsRunning(false), 800);
  };

  // Run HyperStore simulation
  const runHyperStoreSim = () => {
    setIsRunning(true);
    addLog(`[STRESS_TEST] Launching ${concurrentUsers} concurrent checkout requests against PostgreSQL...`);

    setTimeout(() => {
      const purchased = Math.min(stock, concurrentUsers);
      const remaining = Math.max(0, stock - purchased);
      const rejected = concurrentUsers - purchased;

      setStock(remaining);
      setCheckoutResults({
        successful: purchased,
        rejected,
        oversold: 0,
        avgLatency: 11.4
      });

      addLog(`[TRANSACTION] PostgreSQL row-level locks acquired with SELECT FOR UPDATE.`);
      addLog(`[SUCCESS] ${purchased} orders placed. 0 oversold items. Remaining inventory: ${remaining}`);
      setIsRunning(false);
    }, 900);
  };

  // Run NeuralFlow simulation
  const runNeuralFlowSim = () => {
    setIsRunning(true);
    setPipelineSteps([
      { name: "1. Intent & Token Analysis", status: 'running' },
      { name: "2. Vector Context Retrieval (pgvector)", status: 'pending' },
      { name: "3. Server-Side Model Inference (Gemini 3.7)", status: 'pending' },
      { name: "4. Markdown Output Formatting", status: 'pending' }
    ]);
    addLog(`[AGENT] Starting workflow pipeline execution`);

    setTimeout(() => {
      setPipelineSteps(prev => [
        { name: "1. Intent & Token Analysis", status: 'done', output: "Extracted: High-concurrency system architecture" },
        { name: "2. Vector Context Retrieval (pgvector)", status: 'running' },
        ...prev.slice(2)
      ]);
      addLog(`[PGVECTOR] Found 4 relevant architecture blueprints in 3.8ms (cosine sim: 0.94)`);
    }, 500);

    setTimeout(() => {
      setPipelineSteps(prev => [
        prev[0],
        { name: "2. Vector Context Retrieval (pgvector)", status: 'done', output: "4 embeddings retrieved (cosine sim: 0.94)" },
        { name: "3. Server-Side Model Inference (Gemini 3.7)", status: 'running' },
        prev[3]
      ]);
      addLog(`[GEMINI] Model inference initiated via server-side GoogleGenAI SDK`);
    }, 1100);

    setTimeout(() => {
      setPipelineSteps(prev => [
        prev[0],
        prev[1],
        { name: "3. Server-Side Model Inference (Gemini 3.7)", status: 'done', output: "Generated 3-tier partitioned database proposal" },
        { name: "4. Markdown Output Formatting", status: 'done', output: "Streaming complete (TTFT: 240ms)" }
      ]);
      addLog(`[STREAM] Output streamed to client successfully in 280ms`);
      setIsRunning(false);
    }, 1800);
  };

  useEffect(() => {
    if (project.slug === 'cloudpulse-apm') {
      runCloudPulseSim();
    } else if (project.slug === 'hyperstore-engine') {
      runHyperStoreSim();
    } else if (project.slug === 'neuralflow-studio') {
      runNeuralFlowSim();
    } else {
      addLog(`[INIT] Loaded interactive simulation environment for ${project.title}`);
    }
  }, [project.slug]);

  return (
    <div 
      id="live-demo-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div 
        id="live-demo-modal-content"
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-left my-8 max-h-[92vh] overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          id="btn-close-demo-modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1 border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-950/70 border border-emerald-700/60 text-emerald-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Interactive Sandbox
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Powered by Express & PostgreSQL Simulator
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white font-display">
            {project.title} — Live Demo
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm">
            {project.summary}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
          <button
            onClick={() => setActiveTab('interactive')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'interactive' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Interactive Controls
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'logs' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Server Logs ({logs.length})
          </button>
        </div>

        {/* Dynamic Simulator Workspace */}
        <div className="flex-1 space-y-4">
          {activeTab === 'interactive' && (
            <>
              {/* CLOUDPULSE APM SIMULATOR */}
              {project.slug === 'cloudpulse-apm' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="space-y-1">
                      <div className="text-xs text-slate-400">Current Ingest Load</div>
                      <div className="text-2xl font-bold font-mono text-emerald-400">
                        {reqPerSec.toLocaleString()} <span className="text-xs text-slate-400">events/sec</span>
                      </div>
                    </div>

                    <button
                      onClick={runCloudPulseSim}
                      disabled={isRunning}
                      className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-2 shadow-md transition-all"
                    >
                      <Play className="w-4 h-4" />
                      <span>{isRunning ? "Simulating Ingest..." : "Simulate 50k Request Spike"}</span>
                    </button>
                  </div>

                  {/* Waterfall Traces */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                      <span>Live Request Flamegraph & Trace Waterfall</span>
                      <span className="text-[11px] text-emerald-400 font-mono">PostgreSQL Partitioned Flush OK</span>
                    </div>

                    <div className="space-y-2">
                      {traces.map((trace) => (
                        <div key={trace.id} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs font-mono">
                          <div className="flex items-center gap-3">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              trace.status === '200' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-rose-950 text-rose-300 border border-rose-800'
                            }`}>
                              {trace.status}
                            </span>
                            <span className="text-indigo-300 font-semibold">{trace.service}</span>
                            <span className="text-slate-400 hidden sm:inline">{trace.span}</span>
                          </div>

                          <div className="flex items-center gap-3">
                            {/* Latency Bar */}
                            <div className="w-24 sm:w-36 bg-slate-800 rounded-full h-2 overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${trace.duration > 50 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                                style={{ width: `${Math.min(100, (trace.duration / 85) * 100)}%` }}
                              />
                            </div>
                            <span className="text-slate-200 font-bold w-12 text-right">{trace.duration}ms</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* HYPERSTORE CONCURRENCY SIMULATOR */}
              {project.slug === 'hyperstore-engine' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Available Inventory</div>
                      <div className="text-3xl font-bold font-mono text-indigo-300 my-1">{stock}</div>
                      <div className="text-[10px] text-slate-500">PostgreSQL Strict Table</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Concurrent Buyers</div>
                      <div className="text-3xl font-bold font-mono text-amber-300 my-1">{concurrentUsers}</div>
                      <div className="text-[10px] text-slate-500">Simulated Flash Sale</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Oversold Count</div>
                      <div className="text-3xl font-bold font-mono text-emerald-400 my-1">0</div>
                      <div className="text-[10px] text-emerald-500">ACID Locks Enforced</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="flex items-center gap-3">
                      <label className="text-xs text-slate-300">Simulate Buyers:</label>
                      <input 
                        type="range" 
                        min="20" 
                        max="500" 
                        value={concurrentUsers}
                        onChange={(e) => setConcurrentUsers(Number(e.target.value))}
                        className="w-32 accent-indigo-500"
                      />
                      <span className="text-xs font-mono text-indigo-300 font-bold">{concurrentUsers}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { setStock(50); setCheckoutResults(null); addLog("[RESET] Stock reset to 50"); }}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1"
                        title="Restock inventory"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Restock</span>
                      </button>

                      <button
                        onClick={runHyperStoreSim}
                        disabled={isRunning || stock === 0}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md"
                      >
                        <Play className="w-4 h-4" />
                        <span>{isRunning ? "Running Locks..." : "Fire Concurrent Checkouts"}</span>
                      </button>
                    </div>
                  </div>

                  {checkoutResults && (
                    <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-xs font-mono space-y-1">
                      <div className="text-emerald-300 font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Transaction Batch Completed with Zero Deadlocks</span>
                      </div>
                      <p className="text-slate-300">Successful Purchases: <span className="text-emerald-400 font-bold">{checkoutResults.successful}</span></p>
                      <p className="text-slate-300">Politely Rejected (Sold Out): <span className="text-amber-400 font-bold">{checkoutResults.rejected}</span></p>
                      <p className="text-slate-300">Average Pipeline Latency: <span className="text-cyan-400 font-bold">{checkoutResults.avgLatency}ms</span></p>
                    </div>
                  )}
                </div>
              )}

              {/* NEURALFLOW STUDIO SIMULATOR */}
              {project.slug === 'neuralflow-studio' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                    <label className="text-xs font-semibold text-slate-300 block">
                      Agent Goal / Prompt Trigger:
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={promptInput}
                        onChange={(e) => setPromptInput(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                      />
                      <button
                        onClick={runNeuralFlowSim}
                        disabled={isRunning}
                        className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Execute Pipeline</span>
                      </button>
                    </div>
                  </div>

                  {/* Pipeline Steps View */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
                    <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Orchestrator Execution Graph
                    </div>
                    {pipelineSteps.map((step, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs font-mono">
                        <div className="flex items-center gap-2">
                          {step.status === 'done' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : step.status === 'running' ? (
                            <div className="w-4 h-4 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-slate-600" />
                          )}
                          <span className="text-slate-200 font-medium">{step.name}</span>
                        </div>
                        {step.output && (
                          <span className="text-indigo-300 text-[11px] truncate max-w-xs">{step.output}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DEFAULT PROJECT SIMULATOR */}
              {project.slug !== 'cloudpulse-apm' && project.slug !== 'hyperstore-engine' && project.slug !== 'neuralflow-studio' && (
                <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-950 border border-indigo-700/60 text-indigo-400 flex items-center justify-center mx-auto">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">{project.title} Live Simulator</h3>
                    <p className="text-xs text-slate-300 max-w-md mx-auto">
                      All system endpoints are active and synchronized with the Express backend database.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-left font-mono text-xs max-w-md mx-auto space-y-1">
                    <p className="text-emerald-400 font-bold">GET /api/projects/{project.slug}</p>
                    <p className="text-slate-400">HTTP 200 OK • Response Time: 4.8ms</p>
                    <p className="text-indigo-300">Category: {project.category}</p>
                    <p className="text-indigo-300">Tech Stack: {project.techStack.join(', ')}</p>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'logs' && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5 max-h-64 overflow-y-auto text-left">
              {logs.map((log, idx) => (
                <div key={idx} className="text-slate-300 flex items-start gap-2">
                  <span className="text-emerald-400 select-none">&gt;</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <Server className="w-3.5 h-3.5 text-indigo-400" />
            <span>Port 3000 Active</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors"
          >
            Close Sandbox
          </button>
        </div>
      </div>
    </div>
  );
};
