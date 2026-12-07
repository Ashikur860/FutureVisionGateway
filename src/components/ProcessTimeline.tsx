import React from 'react';
import { PROCESS_STEPS } from '../data/content';
import { Workflow, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-royal/10 text-brand-royal text-xs font-bold uppercase tracking-wider mb-3">
            <Workflow className="w-4 h-4" />
            <span>Structured Step-by-Step Path</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            How Our Process Works
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed">
            A clear, predictable roadmap from your first inquiry to arriving in your destination country. No surprises, no unexplained delays.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Timeline Center line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-brand-border transform -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-12">
            {PROCESS_STEPS.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col lg:flex-row items-center ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Left or Right Content Box */}
                  <div className="w-full lg:w-1/2 px-0 lg:px-8">
                    <div className="bg-brand-soft p-6 rounded-2xl border border-brand-border hover:border-brand-royal/50 hover:bg-white hover:shadow-card transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-extrabold text-brand-royal tracking-widest uppercase">
                          Step {item.step}
                        </span>
                        <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-brand-navy mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Node Indicator */}
                  <div className="my-3 lg:my-0 flex items-center justify-center w-10 h-10 rounded-full bg-brand-navy border-4 border-white shadow-md text-brand-gold text-xs font-extrabold z-10">
                    {item.step}
                  </div>

                  {/* Spacer on the opposite side */}
                  <div className="hidden lg:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Process Disclaimer */}
        <div className="mt-16 p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 max-w-4xl mx-auto flex items-start gap-3 text-xs text-amber-900">
          <ShieldAlert className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Important Process Clarification:</strong> Actual processing steps, processing durations (e.g. estimated ~6 months for Slovakia), and document legalization requirements vary according to the target destination, applicant nationality, and current embassy appointment backlogs. FutureVision Gateway operates as an application assistance consultancy and does not control employer hiring quotas, immigration department decisions, or sovereign embassy approvals.
          </div>
        </div>
      </div>
    </section>
  );
};

