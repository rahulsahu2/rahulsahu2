import React from 'react';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { experienceData } from '../data/experience';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-28 relative border-t border-zinc-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Career Journey"
          title="Work Experience"
          subtitle="A track record of engineering full-stack products, leading development initiatives, and solving complex problems."
        />

        {/* Timeline container */}
        <div className="relative pl-6 sm:pl-10 space-y-12 before:absolute before:left-2.5 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-zinc-800">
          {experienceData.map((item) => {
            return (
              <div key={item.id} className="relative group">
                {/* Timeline node marker */}
                <div
                  className={`absolute -left-[30px] sm:-left-[38px] top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    item.isCurrent
                      ? 'bg-zinc-950 border-emerald-500 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.5)]'
                      : 'bg-zinc-950 border-zinc-700 text-zinc-500 group-hover:border-zinc-500'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      item.isCurrent ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-600'
                    }`}
                  />
                </div>

                {/* Experience Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/90 hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all space-y-4">
                  {/* Header info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                          {item.role}
                        </h3>
                        {item.isCurrent && (
                          <Badge variant="emerald" size="sm">
                            Current Role
                          </Badge>
                        )}
                      </div>
                      <div className="text-emerald-400 font-semibold text-sm sm:text-base mt-0.5">
                        {item.company}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-2 pt-1">
                    {item.achievements.map((ach, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400">
                        <ChevronRight className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded bg-zinc-800/80 text-zinc-300 border border-zinc-700/60"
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
