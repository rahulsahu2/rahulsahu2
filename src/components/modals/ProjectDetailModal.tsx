import React, { useEffect } from 'react';
import { X, ExternalLink, Github, Layers, AlertCircle, CheckCircle2, Zap, ArrowRight } from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';
import { Badge } from '../common/Badge';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const caseStudy = project.caseStudy;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-y-auto my-auto text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-20 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Badge variant="emerald">{project.category}</Badge>
            <span className="text-xs font-mono text-zinc-400">Technical Case Study</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Title & Tagline */}
          <div className="space-y-3">
            <h2 id="modal-project-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-emerald-400 font-medium">
              {project.tagline}
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {project.description}
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Preview / Demo</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 hover:text-emerald-400 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div className="pt-2">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400 mb-3">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="zinc">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {caseStudy ? (
            <div className="space-y-8 pt-4 border-t border-zinc-800/80">
              {/* Problem & Approach Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-rose-500/20 space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>The Problem</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {caseStudy.problem}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-zinc-900/60 border border-emerald-500/20 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                    <Zap className="w-4 h-4" />
                    <span>The Engineering Approach</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {caseStudy.approach}
                  </p>
                </div>
              </div>

              {/* Architecture Breakdown */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>System Architecture & Components</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400">
                  {caseStudy.architecture.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {caseStudy.architecture.components.map((comp, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-2 hover:border-zinc-700 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-cyan-400">
                          {comp.layer}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {comp.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {comp.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features & Challenges */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-300">
                    Key Features
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-400">
                    {caseStudy.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ArrowRight className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-300">
                    Technical Challenges & Solutions
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-400">
                    {caseStudy.technicalChallenges.map((chal, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-2"></div>
                        <span>{chal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Outcomes */}
              <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Outcomes & Impact</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-zinc-300">
                  {caseStudy.outcomes.map((out, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-xs text-zinc-400">
              Detailed technical case study will be added as this project evolves.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
