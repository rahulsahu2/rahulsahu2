import React, { useState } from 'react';
import {
  Layout,
  Server,
  Database,
  Bot,
  Cloud,
  Webhook,
  Wrench,
  Code,
} from 'lucide-react';
import { skillsData } from '../data/skills';
import { SectionHeading } from '../components/common/SectionHeading';

const iconMap: Record<string, React.ElementType> = {
  Layout,
  Server,
  Database,
  Bot,
  Cloud,
  Webhook,
  Wrench,
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCategories =
    selectedCategory === 'all'
      ? skillsData
      : skillsData.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 md:py-28 relative border-t border-zinc-800/80 bg-zinc-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technical Stack"
          title="Technical Expertise"
          subtitle="A structured overview of core engineering competencies, frameworks, databases, and architectural tools."
        />

        {/* Category filter pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-emerald-500 text-zinc-950 shadow-md font-semibold'
                : 'bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:text-zinc-200 hover:bg-zinc-800'
            }`}
          >
            All Categories ({skillsData.reduce((acc, c) => acc + c.skills.length, 0)})
          </button>
          {skillsData.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-zinc-950 shadow-md font-semibold'
                    : 'bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => {
            const Icon = iconMap[category.icon] || Code;
            return (
              <div
                key={category.id}
                className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:border-emerald-500/40 group-hover:scale-105 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                        {category.name}
                      </h3>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {category.skills.length} skills configured
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Skills tags list */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                          skill.highlight
                            ? 'bg-zinc-800/90 text-emerald-300 border border-emerald-500/30'
                            : 'bg-zinc-900/80 text-zinc-300 border border-zinc-800 hover:border-zinc-700'
                        }`}
                      >
                        {skill.highlight && (
                          <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
                        )}
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>Editable via `src/data/skills.ts`</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
