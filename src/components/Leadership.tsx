import React from 'react';
import { LEADERSHIP } from '../data/content';
import { MessageSquare, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

export const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="py-20 bg-brand-soft border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-royal/10 text-brand-royal text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Executive Board & Direct Contacts</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            Our Executive Leadership
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed">
            Communicate directly with our executive directors stationed on the ground in our primary European and Southeast Asian hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {LEADERSHIP.map((leader, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-brand-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col group"
            >
              {/* Profile Card Header with Location & Flag */}
              <div className="bg-brand-navy p-4 flex items-center justify-between text-white border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <span className="text-lg">{leader.locationFlag}</span>
                  <span>{leader.location}</span>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-gold text-brand-navy uppercase tracking-wider">
                  {leader.role}
                </span>
              </div>

              {/* Founder Image & Details */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-5 text-center sm:text-left">
                  {/* Photo container */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-brand-gold/50 shadow-md flex-shrink-0 bg-slate-100 group-hover:border-brand-gold transition-all">
                    <img
                      src={leader.imageSrc}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        const parent = (e.target as HTMLElement).parentElement;
                        if (parent) {
                          parent.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-brand-navy text-brand-gold font-bold text-2xl">${leader.name.charAt(0)}</div>`;
                        }
                      }}
                    />
                  </div>

                  {/* Name and titles */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-brand-navy group-hover:text-brand-royal transition-colors">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-semibold text-brand-royal uppercase tracking-wider mt-0.5">
                      {leader.role}
                    </p>
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-brand-slate mt-2">
                      <MapPin className="w-3.5 h-3.5 text-brand-teal flex-shrink-0" />
                      <span>{leader.locationCountry} Desk</span>
                    </div>
                    <div className="mt-3 text-xs text-slate-700 font-mono bg-slate-100 py-1 px-2.5 rounded-md inline-block border border-slate-200">
                      WhatsApp: <strong>{leader.whatsappNumber}</strong>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed mb-6 flex-1 bg-brand-soft/70 p-3.5 rounded-xl border border-slate-100">
                  {leader.bio}
                </p>

                {/* Direct CTA */}
                <a
                  href={leader.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-sm font-bold text-white bg-brand-navy hover:bg-brand-royal transition-all duration-200 shadow-sm group-hover:shadow-md"
                >
                  <MessageSquare className="w-4 h-4 text-brand-gold" />
                  <span>Contact on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
