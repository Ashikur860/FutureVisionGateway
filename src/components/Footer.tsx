import React from 'react';
import { COMPANY_DETAILS, LEADERSHIP } from '../data/content';
import { Facebook, Mail, MapPin, Phone, ShieldAlert, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-navy-dark text-slate-300 pt-16 pb-12 border-t border-brand-royal/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Col 1 & 2: Brand & About */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-brand-gold/40 bg-white p-0.5 flex-shrink-0">
                <img
                  src="/assets/logo.jpg"
                  alt="FutureVision Gateway"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  FutureVision <span className="text-brand-gold">Gateway</span>
                </span>
                <span className="text-xs text-slate-400 block font-medium">
                  {COMPANY_DETAILS.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              An international work visa, student visa, and migration consultancy connecting individuals across Bangladesh and Malaysia with transparent pathways to Poland, Slovakia, Czech Republic, and selected global hubs.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={COMPANY_DETAILS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-royal flex items-center justify-center text-white transition-colors"
                aria-label="Official Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-royal flex items-center justify-center text-white transition-colors"
                aria-label="Official Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/420795504958"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 border border-white/10"
              >
                WhatsApp Desk
              </a>
            </div>
          </div>

          {/* Col 3: Navigation Links (Multi-page Categories) */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Website Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#/home" className="hover:text-brand-gold transition-colors">
                  Home Overview
                </a>
              </li>
              <li>
                <a href="#/success" className="hover:text-brand-gold transition-colors font-medium text-brand-gold">
                  Verified Visa Success
                </a>
              </li>
              <li>
                <a href="#/work" className="hover:text-brand-gold transition-colors">
                  Work Opportunities
                </a>
              </li>
              <li>
                <a href="#/students" className="hover:text-brand-gold transition-colors">
                  Student Visa & Scholarships
                </a>
              </li>
              <li>
                <a href="#/services" className="hover:text-brand-gold transition-colors">
                  All Services
                </a>
              </li>
              <li>
                <a href="#/destinations" className="hover:text-brand-gold transition-colors">
                  Target Corridors
                </a>
              </li>
              <li>
                <a href="#/about" className="hover:text-brand-gold transition-colors">
                  About & Executive Team
                </a>
              </li>
              <li>
                <a href="#/contact" className="hover:text-brand-gold transition-colors">
                  Contact & Apply
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Featured Opportunities & Pathways */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Opportunities & Hubs
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#/work" className="hover:text-brand-gold transition-colors font-medium text-slate-200">
                  🇵🇱 Poland Warehouse Worker
                </a>
              </li>
              <li>
                <a href="#/work" className="hover:text-brand-gold transition-colors font-medium text-slate-200">
                  🇸🇰 Slovakia Warehouse Worker
                </a>
              </li>
              <li>
                <a href="#/students" className="hover:text-brand-gold transition-colors">
                  🇲🇾 Malaysia University Intakes
                </a>
              </li>
              <li>
                <a href="#/students" className="hover:text-brand-gold transition-colors">
                  🇨🇿 Czech Republic Higher Ed
                </a>
              </li>
              <li>
                <a href="#/destinations" className="hover:text-brand-gold transition-colors">
                  🇲🇾 ➔ 🇪🇺 Malaysia to Europe Work
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Direct Contacts */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Executive Directors
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-white">Czechia: {LEADERSHIP[0].whatsappNumber}</span>
                  <span className="text-[11px] text-slate-400">{LEADERSHIP[0].name} (MD)</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-white">Malaysia: {LEADERSHIP[1].whatsappNumber}</span>
                  <span className="text-[11px] text-slate-400">{LEADERSHIP[1].name} (Director)</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-gold flex-shrink-0 mt-0.5" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-slate-300 hover:text-white break-all">
                  {COMPANY_DETAILS.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="text-[11px] text-slate-400">
                  Pacific Place @ Ara Damansara, Petaling Jaya, Malaysia
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Regulatory Disclaimer Box */}
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 mb-8 text-xs text-slate-400 leading-relaxed">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-200">Official Regulatory Disclaimer: </strong>
              {COMPANY_DETAILS.disclaimer}
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright & Back to Top */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} FutureVision Gateway. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Your Gateway to Global Opportunities</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
