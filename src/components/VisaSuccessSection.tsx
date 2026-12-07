import React, { useState } from 'react';
import { VisaSuccessItem, VisaStage } from '../types';
import {
  ShieldCheck,
  Lock,
  Eye,
  CheckCircle2,
  ChevronRight,
  Filter
} from 'lucide-react';

interface VisaSuccessSectionProps {
  items: VisaSuccessItem[];
  onOpenDocumentModal: (item: VisaSuccessItem) => void;
}

export const VisaSuccessSection: React.FC<VisaSuccessSectionProps> = ({
  items,
  onOpenDocumentModal,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'malaysia-pipeline' | 'poland' | 'slovakia'>('all');

  const filteredItems = items.filter((item) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'malaysia-pipeline') return item.destination === 'Malaysia';
    if (selectedFilter === 'poland') return item.destination === 'Poland';
    if (selectedFilter === 'slovakia') return item.destination === 'Slovakia';
    return true;
  });

  const getStageBadgeColor = (stage: VisaStage) => {
    switch (stage) {
      case 'offer_letter':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'eval':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'evisa':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'visa_sticker':
        return 'bg-purple-100 text-purple-900 border-purple-300';
      case 'work_permit':
        return 'bg-cyan-100 text-cyan-900 border-cyan-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <section id="visa-success" className="py-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>Document Verification & Casework Success</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy leading-tight">
              Verified Visa Milestones & Approvals
            </h2>
            <p className="text-sm sm:text-base text-brand-slate mt-2 leading-relaxed">
              Track authentic casework progression — starting from <strong className="text-brand-navy font-semibold">1. University Offer Letter</strong>, through <strong className="text-brand-navy font-semibold">2. EMGS eVAL Approval</strong>, <strong className="text-brand-navy font-semibold">3. e-Visa (SEV)</strong>, to <strong className="text-brand-navy font-semibold">Final Visa Success & Work Permits</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-xs font-semibold text-brand-teal bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>100% Authentic Casework</span>
            </span>
          </div>
        </div>

        {/* Process Flow Indicator for Malaysia Student Track */}
        <div className="mb-12 p-6 rounded-2xl bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-royal text-white shadow-md">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇲🇾</span>
              <h3 className="text-sm sm:text-base font-bold text-white">
                Malaysia Student Visa Milestone Pipeline
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-brand-gold bg-white/10 px-3 py-0.5 rounded-full border border-white/20">
              Official Step-by-Step Trajectory
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: '01', title: 'Offer Letter', desc: 'University Admission Acceptance', badge: 'Admission' },
              { step: '02', title: 'eVAL Approval', desc: 'EMGS / Immigration Clearance', badge: 'Legal Clearance' },
              { step: '03', title: 'e-Visa (SEV)', desc: 'Single Entry Visa Issuance', badge: 'Travel Authorized' },
              { step: '04', title: 'Student Pass', desc: 'Passport Stamping & Arrival', badge: 'Final Success' },
            ].map((st, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/15 relative overflow-hidden"
              >
                <div className="flex items-center justify-between text-xs text-brand-gold font-mono font-bold mb-1">
                  <span>STEP {st.step}</span>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded text-white font-sans">{st.badge}</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-0.5">{st.title}</h4>
                <p className="text-[11px] text-slate-300 leading-snug">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-brand-slate mr-1 hidden sm:block" />
            {[
              { id: 'all', label: 'All Documents' },
              { id: 'malaysia-pipeline', label: '🇲🇾 Malaysia Student Pipeline (Offer ➔ eVAL ➔ eVisa)' },
              { id: 'poland', label: '🇵🇱 Poland Work Permits' },
              { id: 'slovakia', label: '🇸🇰 Slovakia Work Approvals' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedFilter === tab.id
                    ? 'bg-brand-navy text-brand-gold shadow-sm'
                    : 'bg-brand-soft text-brand-slate hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-brand-teal" />
            <span>Applicant confidential details redacted for privacy</span>
          </div>
        </div>

        {/* Success Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-brand-soft border border-brand-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col group"
            >
              {/* Document Header */}
              <div className="bg-white p-4 border-b border-brand-border/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{item.destinationFlag}</span>
                  <div>
                    <span className="text-[11px] font-bold text-brand-royal uppercase tracking-wider block">
                      {item.destination} • {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-brand-navy truncate max-w-[200px]">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getStageBadgeColor(
                    item.stage
                  )}`}
                >
                  {item.stageLabel}
                </span>
              </div>

              {/* Document Image Showcase with Blur / Privacy Redaction */}
              <div className="relative bg-slate-200/80 p-3 flex items-center justify-center min-h-[200px] overflow-hidden">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="max-h-48 w-full object-contain rounded-lg shadow-sm"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/visa-success.png';
                  }}
                />

                {/* Privacy Blurry Simulation Overlay */}
                {item.blurSensitiveInfo && (
                  <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-black/60 backdrop-blur-md text-white border border-white/20 text-center shadow-lg">
                    <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-brand-gold">
                      <Lock className="w-3 h-3" />
                      <span>Confidential ID & Passport Data Redacted</span>
                    </div>
                    <span className="text-[10px] text-slate-300 block">
                      Official stamps and verification numbers preserved
                    </span>
                  </div>
                )}

                {/* Inspect Button on hover */}
                <button
                  onClick={() => onOpenDocumentModal(item)}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-navy/90 text-white text-xs font-semibold shadow-md hover:bg-brand-royal transition-all"
                >
                  <Eye className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Inspect Document</span>
                </button>
              </div>

              {/* Document Details Body */}
              <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Applicant:</span>
                    <span className="font-mono font-semibold text-brand-navy bg-slate-100 px-2 py-0.5 rounded">
                      {item.candidateName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Authority / Body:</span>
                    <span className="font-semibold text-brand-slate-dark text-right max-w-[200px] truncate">
                      {item.institutionOrEmployer}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Approval Date:</span>
                    <span className="text-brand-slate">{item.issueDate}</span>
                  </div>
                  <p className="text-xs text-brand-slate mt-2 leading-relaxed bg-brand-soft p-2.5 rounded-lg border border-slate-100">
                    {item.notes}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-brand-teal font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Authenticity</span>
                  </span>
                  <button
                    onClick={() => onOpenDocumentModal(item)}
                    className="text-xs font-bold text-brand-royal hover:underline flex items-center gap-1"
                  >
                    <span>View Dossier</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Security & Authenticity Policy Banner */}
        <div className="mt-12 p-5 rounded-2xl bg-brand-soft border border-brand-border flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-navy text-brand-gold flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-xs text-brand-slate leading-relaxed">
            <strong>Applicant Privacy Guarantee:</strong> In accordance with international data protection protocols, all client national IDs, passport numbers, and home addresses are permanently blurred before public display. University approval stamps, Wojewoda legal seals, and immigration authority references remain intact for credibility verification.
          </p>
        </div>
      </div>
    </section>
  );
};
