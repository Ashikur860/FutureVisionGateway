import React from 'react';
import { WHY_CHOOSE_US } from '../data/content';
import {
  Building2,
  Navigation,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Scale,
  Sparkles
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Building2':
        return Building2;
      case 'Navigation':
        return Navigation;
      case 'MessageSquare':
        return MessageSquare;
      case 'ShieldCheck':
        return ShieldCheck;
      case 'UserCheck':
        return UserCheck;
      case 'Scale':
        return Scale;
      default:
        return Sparkles;
    }
  };

  return (
    <section className="py-20 bg-brand-soft border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/15 text-brand-navy text-xs font-bold uppercase tracking-wider mb-3 border border-brand-gold/40">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Built on Transparency & Direct Access</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            Why Choose FutureVision Gateway?
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed">
            We operate differently from conventional agents. Our founders are active in Europe and Southeast Asia, offering transparent milestone terms, genuine direct access, and ethical guidance.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = getIcon(item.icon);
            return (
              <div
                key={index}
                className="bg-white p-7 rounded-2xl border border-brand-border hover:border-brand-royal/50 hover:shadow-card-hover transition-all duration-300 flex flex-col group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-soft text-brand-royal flex items-center justify-center mb-5 group-hover:bg-brand-navy group-hover:text-brand-gold transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-brand-navy mb-2 group-hover:text-brand-royal transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Real Contacts Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-brand-border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-brand-navy">Want to speak directly with our founders?</h4>
            <p className="text-xs text-brand-slate mt-0.5">
              Connect on WhatsApp: Ruhul Amin Sourav (+420 795 504 958) or Md Shadhin Islam (+60 17 512 5974)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/420795504958"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-brand-navy hover:bg-brand-royal transition-colors whitespace-nowrap"
            >
              WhatsApp Sourav (CZ)
            </a>
            <a
              href="https://wa.me/60175125974"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover transition-colors whitespace-nowrap"
            >
              WhatsApp Shadhin (MY)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

