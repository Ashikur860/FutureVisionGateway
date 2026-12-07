import React from 'react';
import { DESTINATION_ROUTES } from '../data/content';
import { ArrowRight, Globe, CheckCircle, Sparkles } from 'lucide-react';

interface DestinationsProps {
  onSelectRoute: (routeTitle: string, isFeatured?: boolean) => void;
}

export const Destinations: React.FC<DestinationsProps> = ({ onSelectRoute }) => {
  return (
    <section id="destinations" className="py-20 bg-brand-soft border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-royal/10 text-brand-royal text-xs font-bold uppercase tracking-wider mb-3">
            <Globe className="w-3.5 h-3.5" />
            <span>Target Pathways & Hubs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            Our Key Migration & Education Routes
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed">
            We focus on transparent, established corridors connecting candidates from Bangladesh and Malaysia with viable European and Asian destinations.
          </p>
        </div>

        {/* Routes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATION_ROUTES.map((route) => (
            <div
              key={route.id}
              className={`rounded-2xl bg-white border p-6 flex flex-col transition-all duration-300 shadow-card hover:shadow-card-hover group relative ${
                route.isFeaturedWork
                  ? 'border-brand-gold/60 ring-1 ring-brand-gold/30'
                  : 'border-brand-border hover:border-brand-royal/40'
              }`}
            >
              {/* Featured Badge if active job */}
              {route.isFeaturedWork && (
                <div className="absolute -top-3 right-5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-gold text-brand-navy text-[11px] font-extrabold uppercase tracking-wide shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  <span>Featured Work Route</span>
                </div>
              )}

              {/* Route Flags and Header */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center text-2xl">
                    <span title={route.from}>{route.fromFlag}</span>
                    <span className="text-xs mx-1 text-slate-400 font-bold">➔</span>
                    <span title={route.to}>{route.toFlag}</span>
                  </div>
                  <h3 className="text-sm font-bold text-brand-navy group-hover:text-brand-royal transition-colors">
                    {route.routeTitle}
                  </h3>
                </div>
              </div>

              {/* Tagline */}
              <p className="text-xs font-semibold text-brand-royal mb-4">
                {route.tagline}
              </p>

              {/* Highlights */}
              <div className="space-y-2 mb-6 flex-1">
                {route.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-brand-slate">
                    <CheckCircle className="w-3.5 h-3.5 text-brand-teal flex-shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              {/* Status Badge */}
              <div className="mb-4">
                <span
                  className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                    route.isFeaturedWork
                      ? 'bg-amber-50 text-amber-900 border border-amber-200'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {route.currentStatus}
                </span>
              </div>

              {/* CTA button */}
              <button
                onClick={() => onSelectRoute(route.routeTitle, route.isFeaturedWork)}
                className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 ${
                  route.isFeaturedWork
                    ? 'bg-brand-navy text-white hover:bg-brand-royal shadow-sm'
                    : 'bg-brand-soft text-brand-navy hover:bg-brand-royal hover:text-white border border-brand-border'
                }`}
              >
                <span>{route.isFeaturedWork ? 'View Work Opportunity' : 'Inquire for This Route'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

