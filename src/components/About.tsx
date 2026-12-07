import React from 'react';
import {
  Briefcase,
  GraduationCap,
  Award,
  Globe2,
  FileCheck2,
  Plane,
  ArrowRightLeft,
  CheckCircle2,
} from 'lucide-react';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: Briefcase,
      title: 'Work Visa Guidance',
      desc: 'Transparent guidance on legal foreign employment routes, work authorization, and contract evaluation.',
    },
    {
      icon: GraduationCap,
      title: 'Student Visa Assistance',
      desc: 'End-to-end guidance for higher education enrollment across recognized European and Asian universities.',
    },
    {
      icon: Award,
      title: 'Scholarship Opportunity Guidance',
      desc: 'Honest evaluation of genuine university and government funding options without unrealistic promises.',
    },
    {
      icon: Globe2,
      title: 'International Job Information',
      desc: 'Accurate, timely updates on verified overseas vacancies in logistics, warehousing, and skilled sectors.',
    },
    {
      icon: FileCheck2,
      title: 'Application & Documentation Support',
      desc: 'Systematic legalisation, translation verification, police clearance filing, and document checklists.',
    },
    {
      icon: Plane,
      title: 'Pre-Departure Guidance',
      desc: 'Cultural orientation, transit instructions, packing recommendations, and onboarding advice.',
    },
    {
      icon: ArrowRightLeft,
      title: 'Cross-Country Transit Support',
      desc: 'Assistance for applicants required to travel via neighboring hubs (e.g. India embassy appointments or Malaysia transitions).',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authentic Brand Presentation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>About FutureVision Gateway</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy leading-tight">
              Transparent, Realistic Guidance for Your Overseas Aspirations
            </h2>

            <p className="text-base sm:text-lg text-brand-slate leading-relaxed">
              FutureVision Gateway helps individuals explore international career and educational opportunities. Our focus is on providing accessible guidance, transparent process information, and personalized assistance for people interested in overseas employment and higher education.
            </p>

            <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
              We operate with a direct cross-continental presence — bridging Bangladesh and Southeast Asia with central European hubs like the Czech Republic, Slovakia, and Poland. Rather than dealing with anonymous agencies, our applicants benefit from clear, staged milestones, written terms, and direct consultation with founders on the ground.
            </p>

            {/* Core Capability Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-brand-soft border border-brand-border/80 hover:border-brand-royal/40 hover:bg-white transition-all shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-brand-royal/10 text-brand-royal flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-brand-navy">{item.title}</h3>
                        <p className="text-xs text-brand-slate mt-0.5 leading-snug">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Brand Card with Real Visa Showcase */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Outer decorative card frame */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-brand-royal/20 via-brand-gold/20 to-brand-teal/20 rounded-2xl filter blur-md -z-10" />

              <div className="rounded-2xl bg-white border border-brand-border overflow-hidden shadow-xl">
                {/* Header Tag */}
                <div className="bg-brand-navy px-5 py-4 flex items-center justify-between text-white">
                  <div>
                    <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider block">
                      Authentic Case Handling
                    </span>
                    <h4 className="text-sm font-bold text-white">Document & Process Verification</h4>
                  </div>
                  <span className="text-xl">🇪🇺</span>
                </div>

                {/* Real Visa showcase image */}
                <div className="p-4 bg-slate-50 flex items-center justify-center">
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-sm max-h-72 w-full flex items-center justify-center bg-white">
                    <img
                      src="/assets/visa-success.png"
                      alt="Verified visa and process success documentation"
                      className="max-h-72 w-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  </div>
                </div>

                {/* Content details */}
                <div className="p-5 space-y-3 bg-white">
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-royal">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                    <span>Real-world process coordination and legal paperwork</span>
                  </div>
                  <p className="text-xs text-brand-slate leading-relaxed">
                    Every step in our service — from initial dossier preparation and employer submission to official embassy appointments — is clearly communicated with authentic tracking and no hidden clauses.
                  </p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>Locations: CZ • MY • BD • SK • PL</span>
                    <span className="font-semibold text-brand-navy">FutureVision Gateway</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

