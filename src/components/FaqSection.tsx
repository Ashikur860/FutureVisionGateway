import React, { useState } from 'react';
import { FAQS } from '../data/content';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [filter, setFilter] = useState<'all' | 'work' | 'student' | 'financial'>('all');

  const filteredFaqs = filter === 'all' ? FAQS : FAQS.filter((f) => f.category === filter);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-white border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-royal/10 text-brand-royal text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4" />
            <span>Clear & Honest Answers</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed">
            Everything you need to know about our recruitment corridors, milestone payments, refund terms, and requirements.
          </p>

          {/* Category filter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: 'all', label: 'All Questions' },
              { id: 'work', label: 'Work Visas & Eligibility' },
              { id: 'financial', label: 'Fees & Refund Terms' },
              { id: 'student', label: 'Student Admissions' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setFilter(tab.id as any);
                  setOpenIndex(null);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  filter === tab.id
                    ? 'bg-brand-navy text-brand-gold shadow-sm'
                    : 'bg-brand-soft text-brand-slate hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-brand-border bg-brand-soft/50 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-brand-soft transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-brand-navy leading-snug">
                    {faq.question}
                  </span>
                  <span className="p-1.5 rounded-lg bg-white border border-slate-200 text-brand-royal flex-shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-brand-slate leading-relaxed border-t border-slate-200/80 bg-white pt-4">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unanswered question box */}
        <div className="mt-12 p-6 rounded-2xl bg-brand-soft border border-brand-border text-center">
          <h4 className="text-sm font-bold text-brand-navy">Have a specific or unlisted question?</h4>
          <p className="text-xs text-brand-slate mt-1 max-w-md mx-auto">
            Our founders are available on WhatsApp for customized inquiries regarding your specific passport, education, and career profile.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/420795504958"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-brand-navy hover:bg-brand-royal transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-brand-gold" />
              <span>Ask Czech Republic Desk</span>
            </a>
            <a
              href="https://wa.me/60175125974"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Ask Malaysia Desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

