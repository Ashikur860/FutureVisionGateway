import React from 'react';
import { JobOpportunity } from '../types';
import {
  X,
  ShieldAlert,
  DollarSign,
  AlertTriangle,
  Plane,
  Clock,
  Calendar,
  Briefcase,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

interface OpportunityModalProps {
  job: JobOpportunity | null;
  onClose: () => void;
  onApply: (job: JobOpportunity) => void;
}

export const OpportunityModal: React.FC<OpportunityModalProps> = ({ job, onClose, onApply }) => {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-navy/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-brand-border flex flex-col animate-fadeIn"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-brand-navy p-5 text-white flex items-center justify-between border-b border-brand-gold/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{job.flag}</span>
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider block">
                Official Terms Sheet
              </span>
              <h3 className="text-lg font-bold text-white">
                {job.position} — {job.country}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 text-sm text-brand-slate">
          {/* Quick Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-brand-soft rounded-xl border border-slate-200">
            <div>
              <span className="text-[11px] text-slate-500 block">Monthly Salary</span>
              <span className="text-sm font-bold text-brand-navy">{job.salaryBDT}</span>
              <span className="text-[11px] text-slate-400 block">{job.salaryLocal}</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">Package Cost</span>
              <span className="text-sm font-bold text-brand-royal">{job.totalPackageCost}</span>
              <span className="text-[11px] text-brand-teal block font-medium">Includes Air Ticket</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">Route</span>
              <span className="text-sm font-bold text-brand-navy">{job.recruitmentRoute}</span>
            </div>
          </div>

          {/* Working Conditions */}
          <div className="space-y-2">
            <h4 className="font-bold text-brand-navy text-xs uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-brand-teal" />
              <span>Working Conditions & Schedule</span>
            </h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg border border-slate-200 bg-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-royal" />
                <span>Working hours: {job.workingHours}</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-royal" />
                <span>Schedule: {job.workingDays}</span>
              </div>
            </div>
            {job.warehouseSectorExamples && (
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                <span className="font-bold text-brand-navy">Warehouse sector examples:</span>{' '}
                {job.warehouseSectorExamples.join(', ')}
                <p className="text-[11px] text-slate-500 mt-1 italic">
                  Note: These represent typical industrial logistics environments in the region and are not confirmed direct contractual partners.
                </p>
              </div>
            )}
          </div>

          {/* Package Inclusions */}
          <div className="space-y-2">
            <h4 className="font-bold text-brand-navy text-xs uppercase tracking-wider flex items-center gap-2">
              <Plane className="w-4 h-4 text-brand-teal" />
              <span>Included in the BDT 15 Lakh Package</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {job.packageIncludes.map((inc, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-teal-50/50 border border-teal-200/60 text-teal-900">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Milestone Payment Breakdown */}
          <div className="space-y-2">
            <h4 className="font-bold text-brand-navy text-xs uppercase tracking-wider flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-brand-teal" />
              <span>Transparent Staged Payment Schedule</span>
            </h4>
            <div className="space-y-2">
              {job.paymentSchedule.map((stage, i) => (
                <div key={i} className="p-3 rounded-lg border border-slate-200 bg-white text-xs">
                  <div className="flex items-center justify-between font-bold text-brand-navy mb-1">
                    <span>{stage.stage}</span>
                    <span className="text-brand-royal bg-brand-royal/10 px-2 py-0.5 rounded">
                      {stage.amount}
                    </span>
                  </div>
                  <p className="text-slate-600">{stage.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Separate Costs */}
          <div className="space-y-2">
            <h4 className="font-bold text-amber-900 text-xs uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>
                {job.additionalExpenses.title}
                {job.additionalExpenses.estimatedCost ? ` (${job.additionalExpenses.estimatedCost})` : ''}
              </span>
            </h4>
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
              <ul className="list-disc list-inside space-y-0.5">
                {job.additionalExpenses.items.map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ul>
              {job.additionalExpenses.importantNote && (
                <p className="pt-2 text-[11px] font-semibold text-amber-950 border-t border-amber-200/80">
                  {job.additionalExpenses.importantNote}
                </p>
              )}
            </div>
          </div>

          {/* Refund Condition */}
          <div className="space-y-2">
            <h4 className="font-bold text-red-900 text-xs uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <span>Embassy Rejection & Refund Conditions</span>
            </h4>
            <div className="p-3.5 rounded-lg bg-red-50 border-2 border-red-200 text-xs text-red-800">
              <p className="font-bold text-red-900 mb-1">{job.refundCondition.highlight}</p>
              <p className="text-[11px] text-red-700 leading-relaxed">{job.refundCondition.terms}</p>
            </div>
          </div>
        </div>

        {/* Modal Footer CTAs */}
        <div className="sticky bottom-0 bg-slate-50 p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={`https://wa.me/420795504958?text=${encodeURIComponent(
              `Hello, I reviewed the full terms sheet for ${job.position} in ${job.country} and would like to ask a question.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-brand-navy bg-white border border-slate-300 hover:bg-slate-100 transition-colors"
          >
            <span>Ask Founder on WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onApply(job);
              }}
              className="w-1/2 sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-md transition-all"
            >
              Apply for This Position
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

