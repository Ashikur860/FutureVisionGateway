import React from 'react';
import { Hero } from './Hero';
import { FEATURED_JOBS, LEADERSHIP } from '../data/content';
import { PageId } from './Navbar';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Building2,
  ChevronRight,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onSelectJobForModal: (jobId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onSelectJobForModal }) => {
  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Section */}
      <Hero
        onExploreClick={() => onNavigate('work')}
        onContactClick={() => onNavigate('contact')}
      />

      {/* 2. Quick Value & Trust Pillars (Concise & Professional) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-14 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-card hover:shadow-card-hover transition-all">
            <div className="w-11 h-11 rounded-xl bg-brand-royal/10 text-brand-royal flex items-center justify-center mb-4">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-brand-navy mb-1.5">
              Direct International Presence
            </h3>
            <p className="text-xs text-brand-slate leading-relaxed">
              Founders physically living and operating in the <strong>Czech Republic 🇨🇿</strong> and <strong>Malaysia 🇲🇾</strong>, providing real on-ground institutional coordination.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-card hover:shadow-card-hover transition-all">
            <div className="w-11 h-11 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-brand-navy mb-1.5">
              Staged Milestone Transparency
            </h3>
            <p className="text-xs text-brand-slate leading-relaxed">
              No hidden costs or false promises. Clear package terms, staged payments (1.5L file, 1.5L permit, balance on visa), and written refund terms.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-card hover:shadow-card-hover transition-all">
            <div className="w-11 h-11 rounded-xl bg-brand-gold/20 text-brand-navy flex items-center justify-center mb-4">
              <GraduationCap className="w-5 h-5 text-brand-gold" />
            </div>
            <h3 className="text-base font-bold text-brand-navy mb-1.5">
              Dual Career & Higher Ed Focus
            </h3>
            <p className="text-xs text-brand-slate leading-relaxed">
              Active recruitment for European warehouse logistics plus structured university pathways (Offer Letter ➔ eVAL ➔ e-Visa) across Malaysia and Europe.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Malaysia Student Visa Milestone Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-royal p-8 sm:p-10 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-gold text-xs font-bold uppercase tracking-wider mb-2 border border-white/20">
                <span className="text-base">🇲🇾</span>
                <span>Malaysia Student Visa Process</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Step-by-Step Casework Verification
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-xl">
                We handle the entire journey transparently: from University Offer Letter to official EMGS eVAL approval and Single Entry e-Visa issuance.
              </p>
            </div>

            <button
              onClick={() => onNavigate('success')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-md hover:shadow-glow-gold transition-all duration-200 flex-shrink-0"
            >
              <span>Explore Verified Documents</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Pipeline Milestones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: '01', title: 'University Offer Letter', desc: 'Formal admission & intake grant' },
              { num: '02', title: 'EMGS eVAL Approval', desc: 'Malaysian immigration clearance' },
              { num: '03', title: 'e-Visa (SEV)', desc: 'Travel & flight entry clearance' },
              { num: '04', title: 'Student Pass Sticker', desc: 'In-country passport endorsement' },
            ].map((p, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/15">
                <span className="text-brand-gold font-mono font-bold text-xs block mb-1">STEP {p.num}</span>
                <h4 className="font-bold text-sm text-white">{p.title}</h4>
                <p className="text-[11px] text-slate-300 mt-0.5">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Work Opportunities Teaser (Poland & Slovakia) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/15 text-brand-navy text-xs font-bold uppercase tracking-wider mb-2 border border-brand-gold/40">
              <Briefcase className="w-3.5 h-3.5 text-brand-gold" />
              <span>Active European Corridors</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Featured Work Opportunities
            </h3>
            <p className="text-xs sm:text-sm text-brand-slate mt-1">
              Complete financial disclosure: BDT 15 Lakh package, milestone staged payments, and flight ticket included.
            </p>
          </div>

          <button
            onClick={() => onNavigate('work')}
            className="text-xs sm:text-sm font-bold text-brand-royal hover:underline flex items-center gap-1.5 flex-shrink-0"
          >
            <span>See All Work Packages & Terms</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_JOBS.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-brand-border p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl">{job.flag}</span>
                    <div>
                      <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block">
                        {job.recruitmentRoute}
                      </span>
                      <h4 className="text-base font-bold text-brand-navy">{job.position} — {job.country}</h4>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-teal text-white">
                    {job.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-brand-soft border border-slate-200 mb-4">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Salary</span>
                    <span className="text-sm font-extrabold text-brand-teal">{job.salaryBDT}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Total Package</span>
                    <span className="text-sm font-extrabold text-brand-navy">{job.totalPackageCost}</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-brand-slate mb-5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal" />
                    <span>Includes destination air ticket</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal" />
                    <span>Staged payments: 1.5L file, 1.5L permit, balance on visa</span>
                  </div>
                  <div className="flex items-center gap-2 text-amber-900 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                    <span>Separate India embassy expenses (interview in India)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <button
                  onClick={() => onSelectJobForModal(job.id)}
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold text-brand-navy bg-brand-soft hover:bg-slate-200 border border-brand-border transition-colors text-center"
                >
                  Inspect Terms Sheet
                </button>
                <button
                  onClick={() => onNavigate('work')}
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-sm transition-all text-center"
                >
                  View Details & Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Executive Leadership Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-brand-border p-8 sm:p-10 shadow-card">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-royal/10 text-brand-royal text-xs font-bold uppercase tracking-wider mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Executive Board</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
                Meet the Directors
              </h3>
              <p className="text-xs sm:text-sm text-brand-slate mt-1">
                Direct WhatsApp contact with founders stationed in Europe and Southeast Asia.
              </p>
            </div>

            <button
              onClick={() => onNavigate('about')}
              className="text-xs sm:text-sm font-bold text-brand-royal hover:underline flex items-center gap-1.5"
            >
              <span>Learn More About Our Story</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEADERSHIP.map((leader, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-brand-soft border border-slate-200 flex flex-col sm:flex-row items-center sm:items-start gap-4"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-brand-gold/60 flex-shrink-0 bg-white">
                  <img
                    src={leader.imageSrc}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5">
                    <span className="text-base">{leader.locationFlag}</span>
                    <span className="text-xs font-bold text-brand-royal">{leader.location}</span>
                  </div>
                  <h4 className="text-base font-bold text-brand-navy mt-0.5">{leader.name}</h4>
                  <p className="text-xs text-brand-slate font-medium">{leader.role}</p>
                  <p className="text-xs text-slate-500 font-mono mt-1">WhatsApp: {leader.whatsappNumber}</p>
                  <a
                    href={leader.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-navy text-white text-xs font-semibold hover:bg-brand-royal transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Chat on WhatsApp</span>
                    <ExternalLink className="w-3 h-3 text-slate-300" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ready to Begin CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand-navy p-8 sm:p-12 text-white border border-brand-royal/40 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Ready to Discuss Your International Pathway?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Submit your inquiry online or connect with our directors via WhatsApp. We evaluate your file with honesty and total financial clarity.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 rounded-xl text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-lg hover:shadow-glow-gold transition-all"
              >
                Submit Consultation Form
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                Browse All Services
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
