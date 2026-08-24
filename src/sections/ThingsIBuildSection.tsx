import React from 'react';
import {
  Sparkles,
  Cpu,
  AppWindow,
  Network,
  Terminal,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import { thingsIBuildData } from '../data/thingsIBuild';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Cpu,
  AppWindow,
  Network,
  Terminal,
  Building2,
};

export const ThingsIBuildSection: React.FC = () => {
  return (
    <section id="things-i-build" className="py-20 md:py-28 relative border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Engineering Capabilities"
          title="Things I Build"
          subtitle="Specialized software systems, automation pipelines, and engineering areas I actively build and architect."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {thingsIBuildData.map((item) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/80 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant="cyan" size="sm">
                      {item.category}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Capabilities */}
                  <div className="space-y-2 pt-2 border-t border-zinc-800/60">
                    <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400">
                      Key Capabilities:
                    </h4>
                    {item.capabilities.map((cap, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Highlights Footer */}
                <div className="mt-6 pt-4 border-t border-zinc-800/60">
                  <div className="flex flex-wrap gap-1.5">
                    {item.techHighlights.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-300 border border-zinc-700/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
