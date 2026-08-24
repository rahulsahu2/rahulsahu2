import React, { useState } from 'react';
import { Mail, Github, Linkedin, Copy, Check, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { SectionHeading } from '../components/common/SectionHeading';
import { copyToClipboard } from '../lib/utils';

interface ContactSectionProps {
  onShowToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(profileData.email);
    if (success) {
      setCopied(true);
      onShowToast(`Email address (${profileData.email}) copied to clipboard!`);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const githubUrl = profileData.github.startsWith('http')
    ? profileData.github
    : `https://github.com/${profileData.github}`;

  const linkedinUrl = profileData.linkedin.startsWith('http')
    ? profileData.linkedin
    : `https://linkedin.com/in/${profileData.linkedin}`;

  return (
    <section id="contact" className="py-20 md:py-32 relative border-t border-zinc-800/80 overflow-hidden bg-dot-pattern">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <SectionHeading
          badge="Get in Touch"
          title="Have an idea worth building?"
          subtitle="Whether you are looking to collaborate on software architecture, explore an AI automation concept, or seek mentorship and guidance—my inbox is always open."
        />

        {/* Contact Action Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-zinc-900/70 border border-zinc-800/90 shadow-2xl backdrop-blur-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${profileData.email}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm sm:text-base font-semibold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-xl shadow-emerald-950/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Mail className="w-5 h-5" />
              <span>Send an Email</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl text-sm sm:text-base font-semibold bg-zinc-800/90 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 hover:text-emerald-400 transition-all transform hover:-translate-y-0.5"
            >
              {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
              <span>{copied ? 'Email Copied!' : `Copy: ${profileData.email}`}</span>
            </button>
          </div>

          <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-zinc-400">
            <span>Or find me on social platforms:</span>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
