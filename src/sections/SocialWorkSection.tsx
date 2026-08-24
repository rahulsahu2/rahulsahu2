import React from 'react';
import { Heart, Users, Sun, Quote } from 'lucide-react';
import { socialWorkData } from '../data/socialWork';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';

const iconMap: Record<string, React.ElementType> = {
  Heart,
  Users,
  Sun,
};

export const SocialWorkSection: React.FC = () => {
  return (
    <section id="beyond-code" className="py-20 md:py-28 relative border-t border-zinc-800/80 bg-zinc-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Human & Social Identity"
          title="Beyond Code"
          subtitle="Software engineering is what I do—compassion, community upliftment, and continuous personal growth define who I am."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialWorkData.map((item) => {
            const Icon = iconMap[item.icon] || Heart;
            return (
              <div
                key={item.id}
                className="p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-amber-500/30 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant="amber" size="sm">
                      {item.theme}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Impact points */}
                  <div className="space-y-2 pt-2 border-t border-zinc-800/60">
                    {item.impactPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reflection quote */}
                <div className="mt-6 pt-4 border-t border-zinc-800/60 relative">
                  <Quote className="w-4 h-4 text-amber-400/40 mb-1" />
                  <p className="text-xs italic text-zinc-400 leading-relaxed">
                    "{item.reflection}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
