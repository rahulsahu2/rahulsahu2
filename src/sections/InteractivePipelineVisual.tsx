import React, { useState } from 'react';
import { Code2, Bot, Cpu, Layers, CheckCircle2 } from 'lucide-react';

interface Stage {
  id: string;
  name: string;
  sub: string;
  icon: React.ElementType;
  color: string;
  bgLight: string;
  borderActive: string;
  summary: string;
  details: string[];
  snippet: string;
}

export const InteractivePipelineVisual: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('code');

  const stages: Stage[] = [
    {
      id: 'code',
      name: 'Clean Code',
      sub: 'TypeScript & Architecture',
      icon: Code2,
      color: 'text-emerald-400',
      bgLight: 'bg-emerald-500/10',
      borderActive: 'border-emerald-500 shadow-emerald-500/20',
      summary: 'Solid full-stack architecture with strict type safety, modular design, and robust API endpoints.',
      details: ['Strict TypeScript interfaces', 'Decoupled service layers', 'Zero runtime schema mismatches'],
      snippet: `interface Pipeline<T> {\n  source: EventStream<T>;\n  enrich: (payload: T) => Promise<AIResult>;\n  dispatch: (res: AIResult) => void;\n}`,
    },
    {
      id: 'ai',
      name: 'AI Augmentation',
      sub: 'LLMs & Intelligence',
      icon: Bot,
      color: 'text-cyan-400',
      bgLight: 'bg-cyan-500/10',
      borderActive: 'border-cyan-500 shadow-cyan-500/20',
      summary: 'Transforming unstructured natural data into deterministic structured schemas using LLM function calling.',
      details: ['Contextual prompt engineering', 'Strict JSON schema extraction', 'Sub-second inference routing'],
      snippet: `const schema = z.object({\n  intent: z.enum(["automate", "analyze"]),\n  entities: z.array(z.string()),\n  confidence: z.number().min(0.95)\n});`,
    },
    {
      id: 'automation',
      name: 'Automation',
      sub: 'Queues & Webhooks',
      icon: Cpu,
      color: 'text-violet-400',
      bgLight: 'bg-violet-500/10',
      borderActive: 'border-violet-500 shadow-violet-500/20',
      summary: 'Event-driven workers, idempotent webhook processors, and self-healing asynchronous background queues.',
      details: ['Idempotency key deduplication', 'Exponential backoff retries', 'WhatsApp & third-party hooks'],
      snippet: `await queue.add('process-event', payload, {\n  attempts: 3,\n  backoff: { type: 'exponential', delay: 1000 },\n  removeOnComplete: true\n});`,
    },
    {
      id: 'product',
      name: 'Shipped Product',
      sub: 'Resilient User Value',
      icon: Layers,
      color: 'text-amber-400',
      bgLight: 'bg-amber-500/10',
      borderActive: 'border-amber-500 shadow-amber-500/20',
      summary: 'High-performance, intuitive web applications that eliminate friction and deliver tangible business outcomes.',
      details: ['Sub-second response times', 'Accessible & responsive UI', 'Instant user feedback'],
      snippet: `// Shipped to Production 🚀\nreturn {\n  status: "success",\n  latencyMs: 142,\n  businessImpact: "Manual friction eliminated"\n};`,
    },
  ];

  const currentStage = stages.find((s) => s.id === activeStageId) || stages[0];

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 p-6 sm:p-8 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-zinc-800/80 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              Interactive Engineering Flow
            </span>
          </div>
          <h3 className="text-lg font-bold text-zinc-100 mt-1">
            From First Line of Code to Reliable Production Value
          </h3>
        </div>
        <span className="text-xs font-mono text-zinc-500 hidden sm:inline-block">
          Click any stage to inspect
        </span>
      </div>

      {/* Nodes visual */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
        {stages.map((stage, idx) => {
          const isActive = stage.id === activeStageId;
          const Icon = stage.icon;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              className={`p-4 rounded-xl border text-left transition-all duration-300 relative group focus:outline-none ${
                isActive
                  ? `${stage.bgLight} ${stage.borderActive} shadow-lg scale-[1.02]`
                  : 'bg-zinc-900/50 border-zinc-800/80 hover:bg-zinc-800/50 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`w-8 h-8 rounded-lg ${stage.bgLight} flex items-center justify-center ${stage.color}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-zinc-500">0{idx + 1}</span>
              </div>
              <div className="font-semibold text-sm text-zinc-100 group-hover:text-emerald-400 transition-colors">
                {stage.name}
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5 truncate">
                {stage.sub}
              </div>
              {isActive && (
                <div
                  className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-transparent via-current to-transparent ${stage.color}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Stage Inspection Inspector */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
        <div className="md:col-span-6 space-y-3">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-mono font-bold ${currentStage.color}`}>
              [Stage Inspection]
            </span>
            <span className="text-sm font-semibold text-zinc-200">{currentStage.name}</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            {currentStage.summary}
          </p>
          <div className="space-y-1.5 pt-1">
            {currentStage.details.map((detail, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                <CheckCircle2 className={`w-3.5 h-3.5 ${currentStage.color} flex-shrink-0`} />
                <span>{detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/90 font-mono text-[11px] text-zinc-300 overflow-x-auto">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 text-[10px] text-zinc-500">
              <span>stage_{currentStage.id}.ts</span>
              <span className="text-emerald-400">● LIVE</span>
            </div>
            <pre className="text-emerald-300/90 leading-relaxed whitespace-pre font-mono">
              {currentStage.snippet}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
