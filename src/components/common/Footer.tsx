import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Terminal } from 'lucide-react';
import { profileData } from '../../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80 bg-zinc-950/80 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-zinc-100 font-bold text-lg">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Terminal className="w-4 h-4" />
              </div>
              <span>{profileData.name}</span>
            </div>
            <p className="text-zinc-400 text-sm max-w-md leading-relaxed">
              Senior Software Engineer @ {profileData.currentRole.company}. Designing scalable web
              architectures, AI-powered systems, and automation workflows. Engineer + Builder + Problem
              Solver + Human.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={profileData.github.startsWith('http') ? profileData.github : `https://github.com/${profileData.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin.startsWith('http') ? profileData.linkedin : `https://linkedin.com/in/${profileData.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-zinc-200 font-semibold text-xs font-mono uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="hover:text-emerald-400 transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-emerald-400 transition-colors">
                  Career Timeline
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-emerald-400 transition-colors">
                  Technical Stack
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-emerald-400 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#github" className="hover:text-emerald-400 transition-colors">
                  GitHub Activity
                </a>
              </li>
            </ul>
          </div>

          {/* Community & Impact */}
          <div>
            <h3 className="text-zinc-200 font-semibold text-xs font-mono uppercase tracking-wider mb-4">
              Identity & Impact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#things-i-build" className="hover:text-emerald-400 transition-colors">
                  Things I Build
                </a>
              </li>
              <li>
                <a href="#mentorship" className="hover:text-emerald-400 transition-colors">
                  Helping Job Seekers
                </a>
              </li>
              <li>
                <a href="#beyond-code" className="hover:text-emerald-400 transition-colors">
                  Beyond Code & Social
                </a>
              </li>
              <li>
                <a href="#articles" className="hover:text-emerald-400 transition-colors">
                  Technical Writing
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-400 transition-colors">
                  Start a Conversation
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="flex items-center gap-1.5 text-zinc-500">
            <span>© {currentYear} {profileData.name}. Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-rose-500" />
            <span>& React / Tailwind CSS.</span>
          </p>

          <div className="flex items-center gap-4">
            <span className="text-zinc-500 font-mono">Static & Serverless • GitHub Pages</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-emerald-400 transition-colors"
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
