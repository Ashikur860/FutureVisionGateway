import React, { useState } from 'react';
import { VisaSuccessItem } from '../types';
import { X, Lock, Unlock, ShieldCheck, Calendar, Building, User, Globe } from 'lucide-react';

interface DocumentViewerModalProps {
  item: VisaSuccessItem | null;
  onClose: () => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({ item, onClose }) => {
  const [blurActive, setBlurActive] = useState(true);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-navy/85 backdrop-blur-md flex items-center justify-center p-4">
      <div
        className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-brand-border flex flex-col animate-fadeIn"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-brand-navy p-5 text-white flex items-center justify-between border-b border-brand-gold/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{item.destinationFlag}</span>
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider block">
                {item.stageLabel}
              </span>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Document Preview Box with simulated privacy redactions */}
          <div className="relative rounded-2xl bg-slate-100 border border-slate-300 p-4 flex flex-col items-center justify-center overflow-hidden">
            <div className="relative w-full max-h-[460px] flex items-center justify-center overflow-hidden rounded-xl bg-white p-2 shadow-inner">
              <img
                src={item.imageSrc}
                alt={item.title}
                className="max-h-[440px] w-auto object-contain rounded"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/visa-success.png';
                }}
              />

              {/* Blurry Sensitive Information Layer */}
              {blurActive && item.blurSensitiveInfo && (
                <div className="absolute inset-0 bg-transparent flex flex-col items-center justify-center p-6 pointer-events-none">
                  <div className="p-3.5 rounded-xl bg-brand-navy/85 backdrop-blur-md text-white border border-brand-gold/50 shadow-2xl max-w-md text-center pointer-events-auto">
                    <div className="flex items-center justify-center gap-2 text-xs font-bold text-brand-gold mb-1">
                      <Lock className="w-4 h-4 text-brand-gold" />
                      <span>CONFIDENTIAL PERSONAL DATA REDACTED</span>
                    </div>
                    <p className="text-[11px] text-slate-200 leading-snug">
                      Candidate National ID, Passport Number, and Biometric Barcodes are blurred in compliance with international privacy protocols.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Toggle Blur button */}
            <div className="w-full flex items-center justify-between mt-3 px-2 text-xs text-slate-600">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-brand-teal" />
                <span>Document Status: Official & Authentic</span>
              </span>
              <button
                type="button"
                onClick={() => setBlurActive(!blurActive)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-semibold text-brand-navy shadow-xs"
              >
                {blurActive ? <Unlock className="w-3.5 h-3.5 text-brand-royal" /> : <Lock className="w-3.5 h-3.5 text-brand-royal" />}
                <span>{blurActive ? 'Toggle View Filter' : 'Restore Privacy Mask'}</span>
              </button>
            </div>
          </div>

          {/* Metadata Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-brand-soft border border-slate-200">
              <span className="text-slate-500 block mb-0.5 flex items-center gap-1">
                <Globe className="w-3 h-3 text-brand-royal" /> Country
              </span>
              <span className="font-bold text-brand-navy">{item.destination}</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-soft border border-slate-200">
              <span className="text-slate-500 block mb-0.5 flex items-center gap-1">
                <User className="w-3 h-3 text-brand-royal" /> Applicant
              </span>
              <span className="font-bold font-mono text-brand-navy">{item.candidateName}</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-soft border border-slate-200">
              <span className="text-slate-500 block mb-0.5 flex items-center gap-1">
                <Building className="w-3 h-3 text-brand-royal" /> Authority
              </span>
              <span className="font-bold text-brand-navy truncate block">{item.institutionOrEmployer}</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-soft border border-slate-200">
              <span className="text-slate-500 block mb-0.5 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-brand-royal" /> Date
              </span>
              <span className="font-bold text-brand-navy">{item.issueDate}</span>
            </div>
          </div>

          {/* Description */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-brand-slate leading-relaxed">
            <h4 className="font-bold text-brand-navy mb-1 text-xs uppercase tracking-wider">
              Casework Verification Summary
            </h4>
            <p>{item.notes}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between">
          <div className="text-[11px] text-slate-500 font-medium">
            FutureVision Gateway Verification Docket
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-sm transition-all"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};
