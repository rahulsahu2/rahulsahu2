import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Eye,
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { ProjectItem } from '../types/portfolio';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const filterCategories = [
  'All',
  'AI',
  'SaaS',
  'Web Apps',
  'Automation',
  'Developer Tools',
  'Other',
] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filteredProjects =
    selectedFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="py-20 md:py-28 relative border-t border-zinc-800/80 bg-zinc-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Featured Engineering"
          title="Projects & Case Studies"
          subtitle="Explore technical projects, workflow engines, and developer tools. Click any card to inspect the full architecture case study."
        />

        {/* Filter categories bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => {
            const isSelected = selectedFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-zinc-950 shadow-md font-semibold'
                    : 'bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isFeatured = project.featured;
            return (
              <div
                key={project.id}
                className={`group relative rounded-2xl bg-zinc-900/40 border border-zinc-800/90 hover:border-emerald-500/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between overflow-hidden cursor-pointer ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2 bg-zinc-900/60' : ''
                }`}
                onClick={() => onSelectProject(project)}
              >
                {/* Top accent bar */}
                {isFeatured && (
                  <div className="h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500" />
                )}

                <div className="p-6 sm:p-7 space-y-4">
                  {/* Card top tags */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="emerald" size="sm">
                        {project.category}
                      </Badge>
                      {isFeatured && (
                        <Badge variant="amber" size="sm">
                          Featured Case Study
                        </Badge>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="text-xs font-mono text-zinc-400 group-hover:text-emerald-400 flex items-center gap-1 transition-colors"
                      title="Inspect technical case study"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Case Study</span>
                    </button>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400" />
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-400/90 font-medium mt-1">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action footer */}
                <div
                  className="px-6 py-4 bg-zinc-950/60 border-t border-zinc-800/80 flex items-center justify-between text-xs"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => onSelectProject(project)}
                    className="font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-zinc-700 transition-colors"
                        title="GitHub Repository"
                        aria-label={`${project.title} on GitHub`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-cyan-400 hover:border-zinc-700 transition-colors"
                        title="Live Preview"
                        aria-label={`${project.title} Live Preview`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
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
