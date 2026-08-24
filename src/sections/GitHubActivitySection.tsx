import React from 'react';
import {
  Github,
  Star,
  GitFork,
  ExternalLink,
  Code2,
  RefreshCw,
} from 'lucide-react';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { profileData } from '../data/profile';
import { SectionHeading } from '../components/common/SectionHeading';

export const GitHubActivitySection: React.FC = () => {
  const { repos, loading, isFallback } = useGitHubRepos(profileData.github);

  const githubUrl = profileData.github.startsWith('http')
    ? profileData.github
    : `https://github.com/${profileData.github}`;

  return (
    <section id="github" className="py-20 md:py-28 relative border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Open Source & Code"
          title="GitHub Repositories"
          subtitle="Explore public repositories, utilities, and open source codebases."
        />

        {/* Status header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-300">
              <Github className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-mono text-zinc-300">
                Connected to <span className="text-emerald-400 font-bold">@{profileData.github}</span>
              </div>
              <div className="text-[11px] text-zinc-500">
                {isFallback
                  ? 'Showing verified offline repository snapshot (rate limit safe)'
                  : 'Live data synced from GitHub REST API'}
              </div>
            </div>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition-colors"
          >
            <span>Explore on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Repos Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-500 space-y-3">
            <RefreshCw className="w-6 h-6 animate-spin text-emerald-400" />
            <span className="text-xs font-mono">Loading repositories...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {repos.map((repo) => (
              <div
                key={repo.id}
                className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/90 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors flex items-center gap-2"
                    >
                      <Code2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{repo.name}</span>
                    </a>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-500 hover:text-zinc-300"
                      aria-label={`Open ${repo.name} repository`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                    {repo.description || 'Public repository and utility scripts.'}
                  </p>

                  {/* Topics */}
                  {repo.topics && repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {repo.topics.slice(0, 4).map((topic) => (
                        <span
                          key={topic}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700/40"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer metrics */}
                <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <div className="flex items-center gap-2">
                    {repo.language && (
                      <span className="flex items-center gap-1.5 text-zinc-300">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>{repo.language}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 hover:text-amber-400 transition-colors">
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                    <span className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
                      <GitFork className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{repo.forks_count}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
