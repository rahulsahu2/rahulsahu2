import React from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import { buildLogData } from '../data/buildLog';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';

export const BuildLogSection: React.FC = () => {
  return (
    <section id="build-log" className="py-20 md:py-28 relative border-t border-zinc-800/80 bg-zinc-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Engineering Notes"
          title="Build Log & Experiments"
          subtitle="A transparent record of technical explorations, architectural deep dives, and what I'm actively researching."
        />

        <div className="space-y-6">
          {buildLogData.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/90 hover:bg-zinc-900/60 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Badge variant="cyan" size="sm">
                    {item.category}
                  </Badge>
                  <h3 className="text-base sm:text-lg font-bold text-zinc-100">
                    {item.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {item.summary}
              </p>

              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400">
                  Key Insights:
                </div>
                {item.takeaways.map((takeaway, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-zinc-400">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>

              {item.techStack && (
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800/60">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
