import React from 'react';
import {
  HeartHandshake,
  FileText,
  MessageSquareCode,
  Compass,
  Terminal,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { mentorshipPillars } from '../data/mentorship';
import { profileData } from '../data/profile';
import { SectionHeading } from '../components/common/SectionHeading';

const iconMap: Record<string, React.ElementType> = {
  FileText,
  MessageSquareCode,
  Compass,
  Terminal,
};

export const MentorshipSection: React.FC = () => {
  return (
    <section id="mentorship" className="py-20 md:py-28 relative border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Community & Mentorship"
          title="Helping People Grow"
          subtitle="Software engineering is most meaningful when shared. I actively dedicate time to guiding job seekers, reviewing code, and supporting developers."
        />

        {/* Narrative Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-emerald-500/20 mb-12 relative overflow-hidden">
          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <HeartHandshake className="w-5 h-5" />
              <span>A Personal Commitment to Job Seekers & Early Engineers</span>
            </div>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Navigating job transitions, technical interview rounds, and career shifts can feel isolating and overwhelming.
              I offer free, practical advice without generic fluff—helping you articulate technical impact, understand real engineering tradeoffs, and gain genuine confidence.
            </p>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-emerald-500/10 to-transparent pointer-events-none hidden md:block" />
        </div>

        {/* Mentorship Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mentorshipPillars.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon] || Terminal;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-zinc-100">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {pillar.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-zinc-800/60">
                  {pillar.points.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Reach out CTA box */}
        <div className="mt-12 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 text-center max-w-2xl mx-auto space-y-3">
          <h4 className="text-base font-bold text-zinc-100">
            Need feedback on your resume or technical roadmap?
          </h4>
          <p className="text-xs sm:text-sm text-zinc-400">
            Drop me a note with your resume or specific questions. No fees, no hidden agendas—just honest developer-to-developer advice.
          </p>
          <div className="pt-2">
            <a
              href={`mailto:${profileData.email}?subject=Mentorship%20or%20Resume%20Feedback%20Request`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Reach Out for Guidance</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
