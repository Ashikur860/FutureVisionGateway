import React from 'react';
import { COMPANY_DETAILS, LEADERSHIP } from '../data/content';
import {
  Mail,
  MapPin,
  ExternalLink,
  MessageCircle,
  Facebook,
  PhoneCall,
  Clock,
  Compass
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-brand-soft border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-royal/10 text-brand-royal text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-4 h-4" />
            <span>Direct Channels</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            Get in Touch with FutureVision Gateway
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed">
            Reach our leadership directly in Europe or visit our regional office in Petaling Jaya, Malaysia.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Card 1: Czech Republic Desk (Founder) */}
          <div className="bg-white rounded-2xl border border-brand-border p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🇨🇿</span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-brand-royal/10 text-brand-royal uppercase">
                  Europe Operations
                </span>
              </div>
              <h3 className="text-base font-bold text-brand-navy">{LEADERSHIP[0].name}</h3>
              <p className="text-xs text-brand-royal font-semibold mt-0.5">Founder • Based in Czech Republic</p>
              <p className="text-xs text-brand-slate mt-3 leading-relaxed">
                Overseeing Poland, Slovakia & Czech Republic work permit verification, employer liaisons, and European migration routing.
              </p>
              <div className="mt-4 p-3 bg-brand-soft rounded-xl text-xs font-mono text-brand-navy border border-slate-200">
                WhatsApp: {LEADERSHIP[0].whatsappNumber}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <a
                href={LEADERSHIP[0].whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-brand-navy hover:bg-brand-royal transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-brand-gold" />
                <span>Chat with Founder</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Card 2: Malaysia Desk (Co-Founder) */}
          <div className="bg-white rounded-2xl border border-brand-border p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🇲🇾</span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-brand-teal/10 text-brand-teal uppercase">
                  Southeast Asia Desk
                </span>
              </div>
              <h3 className="text-base font-bold text-brand-navy">{LEADERSHIP[1].name}</h3>
              <p className="text-xs text-brand-teal font-semibold mt-0.5">Co-Founder • Based in Malaysia</p>
              <p className="text-xs text-brand-slate mt-3 leading-relaxed">
                Managing Malaysia student admissions, overseas career transitions from Malaysia to Europe, and applicant document attestations.
              </p>
              <div className="mt-4 p-3 bg-brand-soft rounded-xl text-xs font-mono text-brand-navy border border-slate-200">
                WhatsApp: {LEADERSHIP[1].whatsappNumber}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <a
                href={LEADERSHIP[1].whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Co-Founder</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 3: Official Email & Social Channels */}
          <div className="bg-white rounded-2xl border border-brand-border p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-navy text-brand-gold flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 uppercase">
                  Central Inbox
                </span>
              </div>
              <h3 className="text-base font-bold text-brand-navy">Official Inquiries</h3>
              <p className="text-xs text-brand-slate mt-1">Direct official correspondence:</p>
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="text-xs sm:text-sm font-semibold text-brand-royal hover:underline break-all mt-1 block"
              >
                {COMPANY_DETAILS.email}
              </a>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <span className="text-xs font-bold text-brand-navy uppercase tracking-wider block mb-2">
                  Official Facebook Page:
                </span>
                <a
                  href={COMPANY_DETAILS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 p-2.5 rounded-xl border border-blue-200 w-full"
                >
                  <Facebook className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="truncate">facebook.com/FutureVisionGateway</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-auto text-blue-400" />
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-brand-navy bg-brand-soft hover:bg-slate-200 border border-brand-border transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Official Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Office Location & Map */}
        <div className="bg-white rounded-3xl border border-brand-border overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12">
          {/* Office Address Info */}
          <div className="lg:col-span-5 p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-bold uppercase tracking-wider mb-4">
                <MapPin className="w-3.5 h-3.5" />
                <span>Official Physical Location</span>
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">
                {COMPANY_DETAILS.office.title}
              </h3>
              <p className="text-sm font-semibold text-brand-royal mb-4">
                {COMPANY_DETAILS.office.building}
              </p>

              <div className="space-y-2 text-xs sm:text-sm text-brand-slate leading-relaxed bg-brand-soft p-4 rounded-xl border border-slate-200">
                <p>{COMPANY_DETAILS.office.street}</p>
                <p>{COMPANY_DETAILS.office.city}</p>
                <p className="font-semibold text-brand-navy">{COMPANY_DETAILS.office.country}</p>
              </div>

              <div className="mt-6 space-y-2 text-xs text-brand-slate">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>In-person consultations by prior appointment.</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>Support Lines: CZ (+420 795 504 958) | MY (+60 17 512 5974)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100">
              <a
                href={COMPANY_DETAILS.office.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white bg-brand-navy hover:bg-brand-royal transition-colors"
              >
                <MapPin className="w-4 h-4 text-brand-gold" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="lg:col-span-7 bg-slate-100 min-h-[320px] relative">
            <iframe
              title="FutureVision Gateway Office Location Map"
              src={COMPANY_DETAILS.office.embedUrl}
              className="w-full h-full min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

