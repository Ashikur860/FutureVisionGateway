import React from 'react';
import { About } from './About';
import { Leadership } from './Leadership';
import { ProcessTimeline } from './ProcessTimeline';
import { WhyChooseUs } from './WhyChooseUs';
import { FaqSection } from './FaqSection';

interface AboutViewProps {
  onApplyClick: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onApplyClick }) => {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <div className="bg-brand-navy py-12 text-white border-b border-brand-royal/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest block mb-2">
            Company Profile & Directors
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            About FutureVision Gateway
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            Your Gateway to Global Opportunities — bridging Europe and Southeast Asia through ethical guidance, staged milestones, and executive leadership on the ground.
          </p>
        </div>
      </div>

      {/* About narrative & document proof */}
      <About />

      {/* Leadership profiles */}
      <Leadership />

      {/* Process timeline */}
      <ProcessTimeline />

      {/* Trust factors */}
      <WhyChooseUs />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Bottom CTA */}
      <div className="py-12 bg-white text-center border-t border-brand-border">
        <button
          onClick={onApplyClick}
          className="px-6 py-3.5 rounded-xl text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-md transition-all"
        >
          Ready to Start? Submit Your Consultation Inquiry
        </button>
      </div>
    </div>
  );
};

