import React from 'react';
import { SERVICES } from '../data/content';
import {
  Briefcase,
  GraduationCap,
  Award,
  Globe2,
  FileCheck,
  Users,
  PlaneTakeoff,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Briefcase':
        return Briefcase;
      case 'GraduationCap':
        return GraduationCap;
      case 'Award':
        return Award;
      case 'Globe2':
        return Globe2;
      case 'FileCheck':
        return FileCheck;
      case 'Users':
        return Users;
      case 'PlaneTakeoff':
        return PlaneTakeoff;
      case 'Compass':
        return Compass;
      default:
        return Briefcase;
    }
  };

  return (
    <section id="services" className="py-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Consultancy & Application Support</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            Our Dedicated Services
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed">
            Professional guidance structured around legal compliance, transparent timelines, and realistic requirements. No unrealistic promises — only ethical, reliable support.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const Icon = getIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="bg-brand-soft rounded-2xl p-6 border border-brand-border hover:border-brand-royal/50 hover:bg-white hover:shadow-card-hover transition-all duration-300 flex flex-col group"
              >
                {/* Service Icon */}
                <div className="w-12 h-12 rounded-xl bg-brand-navy text-brand-gold flex items-center justify-center mb-5 group-hover:bg-brand-royal group-hover:text-white transition-colors shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-brand-navy group-hover:text-brand-royal transition-colors mb-2 leading-snug">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed mb-4 flex-1">
                  {service.description}
                </p>

                {/* Key Benefits */}
                <div className="space-y-1.5 mb-6 pt-3 border-t border-brand-border/60">
                  {service.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-brand-slate-dark">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal flex-shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                {/* Action CTA */}
                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold text-brand-navy bg-white border border-brand-border hover:bg-brand-navy hover:text-brand-gold hover:border-brand-navy transition-all duration-200 shadow-sm"
                >
                  <span>Inquire About This</span>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Ethical Notice Banner */}
        <div className="mt-12 p-4 rounded-xl bg-brand-navy/5 border border-brand-navy/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-brand-teal flex-shrink-0" />
            <p className="text-xs text-brand-slate-dark">
              <strong>Ethical Notice:</strong> FutureVision Gateway does not issue visas, provide guaranteed embassy approvals, or guarantee scholarships. All final decisions rest solely with the respective government authorities, embassies, and academic institutions.
            </p>
          </div>
          <button
            onClick={() => onSelectService('General Consultation')}
            className="whitespace-nowrap px-4 py-2 text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover rounded-lg transition-colors flex-shrink-0"
          >
            Book Free Assessment
          </button>
        </div>
      </div>
    </section>
  );
};

