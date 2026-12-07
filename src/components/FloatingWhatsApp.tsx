import React, { useState } from 'react';
import { MessageCircle, X, ExternalLink } from 'lucide-react';
import { LEADERSHIP } from '../data/content';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Popover choices */}
      {isOpen && (
        <div className="mb-3 w-72 rounded-2xl bg-white border border-brand-border shadow-2xl p-4 animate-fadeIn text-xs text-brand-navy">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
            <span className="font-bold text-brand-navy text-xs uppercase tracking-wider flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-brand-teal" />
              <span>Connect on WhatsApp</span>
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-[11px] text-slate-500 mb-3">
            Select a founder to start a direct consultation in English or Bengali:
          </p>

          <div className="space-y-2">
            {LEADERSHIP.map((leader, i) => (
              <a
                key={i}
                href={leader.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:border-brand-royal hover:bg-brand-soft transition-all group"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{leader.locationFlag}</span>
                  <div>
                    <span className="font-bold block text-xs group-hover:text-brand-royal">
                      {leader.name}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {leader.role} • {leader.locationCountry}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-royal" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        aria-label="Open WhatsApp direct chat selector"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
      </button>
    </div>
  );
};

