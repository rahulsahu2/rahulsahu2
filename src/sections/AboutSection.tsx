import React from 'react';
import { Layers, Cpu, Boxes, HeartHandshake, User, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profile';
import { SectionHeading } from '../components/common/SectionHeading';

const iconMap: Record<string, React.ElementType> = {
  Layers,
  Cpu,
  Boxes,
  HeartHandshake,
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Engineering & Philosophy"
          title="About Me"
          subtitle="Software engineer, system builder, continuous learner, and community mentor."
        />

        {/* Narrative & Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Story column */}
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-4">
              <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-400" />
                <span>The Story & Perspective</span>
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                {profileData.bio.intro}
              </p>
              <p className="text-zinc-400 leading-relaxed">
                {profileData.bio.engineering}
              </p>
              <p className="text-zinc-400 leading-relaxed">
                {profileData.bio.mindset}
              </p>
              <p className="text-zinc-400 leading-relaxed">
                {profileData.bio.community}
              </p>
            </div>

            {/* Quick Facts list */}
            <div className="p-5 rounded-2xl bg-zinc-900/20 border border-zinc-800/60">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-3">
                Core Principles I Value
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-300">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Simplicity over clever over-engineering</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Deterministic schemas & type safety</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                  <span>Automating manual operational toil</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Paying mentorship & knowledge forward</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pillars Cards column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-2">
              How I Approach Software
            </h3>
            {profileData.engineeringPillars.map((pillar, idx) => {
              const Icon = iconMap[pillar.icon] || Layers;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-800/40 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/40 group-hover:text-emerald-300 transition-all flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm sm:text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
