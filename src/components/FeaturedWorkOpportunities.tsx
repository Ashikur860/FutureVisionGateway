import React, { useState } from 'react';
import { FEATURED_JOBS } from '../data/content';
import { JobOpportunity } from '../types';
import {
  Briefcase,
  Clock,
  Calendar,
  AlertTriangle,
  Plane,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  FileCheck2,
  DollarSign,
  Info,
  MapPin,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';

interface FeaturedWorkOpportunitiesProps {
  onApplyForJob: (job: JobOpportunity) => void;
  onOpenDetailsModal: (job: JobOpportunity) => void;
}

export const FeaturedWorkOpportunities: React.FC<FeaturedWorkOpportunitiesProps> = ({
  onApplyForJob,
  onOpenDetailsModal,
}) => {
  const [expandedJobId, setExpandedJobId] = useState<string | null>('poland-warehouse-worker');

  const toggleExpand = (id: string) => {
    setExpandedJobId(expandedJobId === id ? null : id);
  };

  return (
    <section id="opportunities" className="py-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/15 text-brand-navy text-xs font-bold uppercase tracking-wider mb-3 border border-brand-gold/40">
            <Briefcase className="w-3.5 h-3.5 text-brand-gold" />
            <span>Currently Advertised Work Opportunities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            Featured European Work Visas
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed">
            Transparent packages with full financial disclosure. Read all payment stages, included benefits, excluded expenses, and written refund conditions before starting your application.
          </p>
        </div>

        {/* Opportunity Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {FEATURED_JOBS.map((job) => {
            const isExpanded = expandedJobId === job.id;
            return (
              <div
                key={job.id}
                className="rounded-2xl bg-white border-2 border-brand-border hover:border-brand-royal/60 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Header Strip with Country and Status */}
                <div className="bg-brand-navy p-5 text-white flex items-center justify-between border-b border-brand-gold/30">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl" role="img" aria-label={job.country}>
                      {job.flag}
                    </span>
                    <div>
                      <span className="text-xs font-bold text-brand-gold uppercase tracking-wider block">
                        {job.recruitmentRoute}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">
                        {job.position} — {job.country}
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-teal text-white flex-shrink-0">
                    {job.status}
                  </span>
                </div>

                {/* Immediate Highlights Box: Salary, Hours, Package Price */}
                <div className="p-6 bg-brand-soft/60 border-b border-slate-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Salary Block */}
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                        Monthly Compensation
                      </span>
                      <p className="text-base sm:text-lg font-extrabold text-brand-teal leading-tight">
                        {job.salaryBDT}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{job.salaryLocal}</p>
                    </div>

                    {/* Package Cost Block */}
                    <div className="p-3.5 rounded-xl bg-white border border-brand-gold/40 shadow-sm bg-gradient-to-br from-white to-brand-gold-light/40">
                      <span className="text-[11px] font-semibold text-brand-navy uppercase tracking-wider block mb-1">
                        Total Package Cost
                      </span>
                      <p className="text-base sm:text-lg font-extrabold text-brand-navy leading-tight">
                        {job.totalPackageCost}
                      </p>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-brand-teal mt-0.5">
                        <Plane className="w-3 h-3" />
                        <span>Air Ticket Included in Package</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick specs: Hours, Schedule, Processing */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-4 text-xs text-brand-slate">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-brand-royal" />
                      <span>{job.workingHours}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-brand-royal" />
                      <span>{job.workingDays}</span>
                    </div>
                    {job.processingTime && (
                      <div className="flex items-center gap-1.5 font-medium text-brand-navy">
                        <Info className="w-4 h-4 text-brand-teal" />
                        <span>Est. Processing: {job.processingTime}</span>
                      </div>
                    )}
                  </div>

                  {/* Industry Examples Notice for Poland */}
                  {job.warehouseSectorExamples && (
                    <div className="mt-3.5 pt-3 border-t border-slate-200 text-xs text-slate-600 bg-white p-2.5 rounded-lg border">
                      <span className="font-semibold text-brand-navy">Warehouse Sector Examples:</span>{' '}
                      {job.warehouseSectorExamples.join(', ')}
                      <span className="text-[11px] text-slate-500 block mt-0.5 italic">
                        (Provided as industry/platform examples; not confirmed direct partners or employers)
                      </span>
                    </div>
                  )}
                </div>

                {/* Expandable Full Details Accordion */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4 mb-6">
                    {/* Accordion Toggle Bar */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(job.id)}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-brand-soft border border-brand-border text-xs sm:text-sm font-bold text-brand-navy hover:bg-slate-100 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <FileCheck2 className="w-4 h-4 text-brand-royal" />
                        <span>{isExpanded ? 'Hide Detailed Financial Breakdown' : 'View Full Details & Payment Breakdown'}</span>
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div className="space-y-5 animate-fadeIn text-xs sm:text-sm">
                        {/* 1. Payment Breakdown */}
                        <div className="rounded-xl border border-slate-200 p-4 bg-slate-50/70">
                          <h4 className="font-bold text-brand-navy flex items-center gap-2 mb-3 text-xs uppercase tracking-wider">
                            <DollarSign className="w-4 h-4 text-brand-teal" />
                            <span>Staged Milestone Payment Schedule</span>
                          </h4>
                          <div className="space-y-2.5">
                            {job.paymentSchedule.map((stage, idx) => (
                              <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200 text-xs shadow-xs">
                                <div className="flex items-center justify-between font-bold text-brand-navy mb-1">
                                  <span>{stage.stage}</span>
                                  <span className="text-brand-royal bg-brand-royal/10 px-2 py-0.5 rounded">
                                    {stage.amount}
                                  </span>
                                </div>
                                <p className="text-slate-600 text-xs">{stage.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 2. Additional Separate Expenses */}
                        <div className="rounded-xl border border-amber-200 p-4 bg-amber-50/60">
                          <h4 className="font-bold text-amber-950 flex items-center gap-2 mb-2 text-xs uppercase tracking-wider">
                            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                            <span>
                              {job.additionalExpenses.title}
                              {job.additionalExpenses.estimatedCost && ` (${job.additionalExpenses.estimatedCost})`}
                            </span>
                          </h4>
                          <ul className="list-disc list-inside space-y-1 text-xs text-amber-900 mb-2">
                            {job.additionalExpenses.items.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                          {job.additionalExpenses.importantNote && (
                            <div className="text-[11px] text-amber-800 bg-white/80 p-2 rounded border border-amber-200 font-medium">
                              <strong>Note on India Travel:</strong> {job.additionalExpenses.importantNote}
                            </div>
                          )}
                        </div>

                        {/* 3. Refund Condition */}
                        <div className="rounded-xl border-2 border-red-200 p-4 bg-red-50/70">
                          <h4 className="font-bold text-red-900 flex items-center gap-2 mb-1 text-xs uppercase tracking-wider">
                            <ShieldAlert className="w-4 h-4 text-red-600 flex-shrink-0" />
                            <span>Important Refund Policy</span>
                          </h4>
                          <p className="text-xs font-bold text-red-800 mb-1">
                            {job.refundCondition.highlight}
                          </p>
                          <p className="text-[11px] text-red-700 leading-relaxed">
                            {job.refundCondition.terms}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => onApplyForJob(job)}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-md hover:shadow-glow-gold transition-all duration-200"
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Apply for This Position</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenDetailsModal(job)}
                        className="py-2.5 px-3 rounded-lg text-xs font-bold text-brand-navy bg-brand-soft hover:bg-slate-200 border border-brand-border transition-colors text-center"
                      >
                        Inspect Terms Sheet
                      </button>
                      <a
                        href={`https://wa.me/420795504958?text=${encodeURIComponent(
                          `Hello FutureVision Gateway, I am interested in applying for the ${job.position} in ${job.country} (${job.recruitmentRoute}). Please provide current file intake guidance.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-bold text-white bg-brand-navy hover:bg-brand-royal transition-colors text-center"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-brand-teal" />
                        <span>WhatsApp Inquiry</span>
                        <ExternalLink className="w-3 h-3 text-slate-300" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Essential Transparency Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-brand-navy text-white border border-brand-royal/40">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="p-3 rounded-xl bg-brand-gold/20 text-brand-gold flex-shrink-0">
              <MapPin className="w-8 h-8" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-base sm:text-lg font-bold text-white">
                Mandatory Transparency & Verification Principle
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                Applicants from Bangladesh traveling for European Embassy appointments must travel to New Delhi, India. All payments for our Poland and Slovakia packages are clearly structured in 3 distinct milestones. Fees, India transit costs, and non-refundable terms (BDT 1,00,000 on embassy rejection) are clearly verified in writing prior to file processing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

