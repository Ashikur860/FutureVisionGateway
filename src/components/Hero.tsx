import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Plane,
  Building,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

interface PassportData {
  id: string;
  country: string;
  flag: string;
  capital: string;
  famousLandmark: string;
  landmarkImage: string;
  passportImage: string;
  routeHighlight: string;
  tagline: string;
  rotation: string; // "chorano chitano baka tera" tilt
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onContactClick }) => {
  const [hoveredPassport, setHoveredPassport] = useState<string | null>(null);

  const passportList: PassportData[] = [
    {
      id: 'my',
      country: 'Malaysia',
      flag: '🇲🇾',
      capital: 'Kuala Lumpur',
      famousLandmark: 'Petronas Twin Towers (KLCC)',
      landmarkImage: '/assets/capital-kuala-lumpur.jpg',
      passportImage: '/assets/passport-malaysia.png',
      routeHighlight: 'Offer Letter ➔ eVAL Approval ➔ e-Visa (SEV)',
      tagline: 'Study & Career Hub',
      rotation: '-rotate-6 hover:rotate-0',
    },
    {
      id: 'cz',
      country: 'Czech Republic',
      flag: '🇨🇿',
      capital: 'Prague (Praha)',
      famousLandmark: 'Charles Bridge & Prague Castle',
      landmarkImage: '/assets/capital-prague.jpg',
      passportImage: '/assets/passport-czech.jpg',
      routeHighlight: 'Schengen European Union Employment & Higher Ed',
      tagline: 'Central Europe / Schengen',
      rotation: 'rotate-4 hover:rotate-0',
    },
    {
      id: 'sk',
      country: 'Slovakia',
      flag: '🇸🇰',
      capital: 'Bratislava',
      famousLandmark: 'Bratislava Castle (Bratislavský hrad)',
      landmarkImage: '/assets/capital-bratislava.jpg',
      passportImage: '/assets/passport-slovakia.jpg',
      routeHighlight: 'Warehouse Logistics (€800/mo) • Air Ticket Included',
      tagline: 'Industrial & Work Routes',
      rotation: '-rotate-4 hover:rotate-0',
    },
    {
      id: 'pl',
      country: 'Poland',
      flag: '🇵🇱',
      capital: 'Warsaw (Warszawa)',
      famousLandmark: 'Palace of Culture and Science',
      landmarkImage: '/assets/capital-warsaw.jpg',
      passportImage: '/assets/passport-poland.jpg',
      routeHighlight: 'Warehouse Worker (~BDT 170k/mo) • BDT 15 Lakh Package',
      tagline: 'High-Demand European Route',
      rotation: 'rotate-8 hover:rotate-0',
    },
  ];

  return (
    <section id="home" className="relative min-h-[95vh] flex items-center pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-brand-navy">
      {/* 
        DRAMATIC RUNWAY TAKEOFF CANVAS:
        Vivid, thrilling moment of an airliner lifting off the tarmac with blazing runway lights,
        jet exhaust glow, and atmospheric twilight horizon, smoothly blended across the canvas.
      */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Full-bleed Takeoff Image with high visual intensity */}
        <img
          src="/assets/runway-liftoff.jpg"
          alt="Thrilling moment of commercial airliner lifting off the runway"
          className="w-full h-full object-cover object-right-bottom md:object-center opacity-70 scale-100 transform hover:scale-105 transition-transform duration-1000"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/assets/plane-takeoff.jpg';
          }}
        />

        {/* Navy Vignette Blending:
            Maintains 100% crystal-clear readability for texts on the left,
            while the aircraft, runway strip, and sky remain vividly visible on the center and right */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(16,42,67,0.92),transparent_70%)]" />

        {/* Dynamic runway glow aura */}
        <div className="absolute bottom-6 right-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Value Proposition & Direct CTAs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Live Status Pill with Runway Motion indicator */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-gold/15 border border-brand-gold/40 text-brand-gold text-xs font-bold tracking-wide uppercase backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <Plane className="w-3.5 h-3.5 text-brand-gold transform -rotate-45" />
              <span>International Work, Education & Migration Consultancy</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Your Future Beyond Borders{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-amber-200 to-brand-gold block sm:inline">
                Starts Here.
              </span>
            </h1>

            {/* Supporting Narrative */}
            <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed max-w-xl">
              Explore international work opportunities, student visa pathways, and scholarship guidance with{' '}
              <strong className="text-white font-semibold">FutureVision Gateway</strong>. Connecting qualified candidates across{' '}
              <span className="text-brand-gold font-medium">Bangladesh</span>,{' '}
              <span className="text-brand-gold font-medium">Malaysia</span>,{' '}
              <span className="text-brand-gold font-medium">Czech Republic</span>,{' '}
              <span className="text-brand-gold font-medium">Slovakia</span>, and{' '}
              <span className="text-brand-gold font-medium">Poland</span> with complete milestone transparency.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm md:text-base font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-lg hover:shadow-glow-gold transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Explore Opportunities</span>
                <ArrowRight className="w-4 h-4 text-brand-navy" />
              </button>
              <button
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm md:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-all duration-300"
              >
                <Compass className="w-4 h-4 text-brand-gold" />
                <span>Talk to Our Team</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 border-t border-white/10 flex items-center gap-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                <span>Direct Prague & KL Offices</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                <span>100% Staged Milestone Payments</span>
              </div>
            </div>
          </div>

          {/* 
            Right Column:
            SCATTERED ORIGINAL PASSPORTS ("Chorano Chitano Baka Tera")
            Each with a dynamic floating landmark popup that unfolds right above on hover!
          */}
          <div className="lg:col-span-6 flex flex-col items-center relative pt-4 sm:pt-6 pb-4">
            
            {/* Takeoff Thrill & Motivation Badge */}
            <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy/90 border border-brand-royal/60 text-slate-200 text-xs shadow-lg backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Hover any passport to open that country's capital city landmark:</span>
            </div>

            {/* 
              4 Scattered Passports (Tilted & Spaced naturally)
              Container has reserved headroom (mt-44 sm:mt-48) so the floating landmark card unfolds
              smoothly above the passport with plenty of clearance below the sticky navbar.
            */}
            <div className="w-full flex items-center justify-center gap-3 sm:gap-5 flex-wrap sm:flex-nowrap relative mt-44 sm:mt-48 min-h-[220px]">
              {passportList.map((pass) => {
                const isHovered = hoveredPassport === pass.id;
                return (
                  <div
                    key={pass.id}
                    onMouseEnter={() => setHoveredPassport(pass.id)}
                    onMouseLeave={() => setHoveredPassport(null)}
                    className="relative group flex flex-col items-center"
                    style={{
                      width: '112px',
                      maxWidth: '128px',
                    }}
                  >
                    {/* 
                      DYNAMIC CAPITAL CITY LANDMARK FLOATING POPUP CARD
                      Unfolds smoothly directly above the hovered passport!
                      Uses bottom-full mb-3 so it stays safely below the navbar.
                    */}
                    {isHovered && (
                      <div
                        className={`absolute bottom-full mb-3 z-50 w-64 sm:w-72 bg-brand-navy-dark/95 border-2 border-brand-gold/80 rounded-2xl p-2.5 sm:p-3 shadow-2xl backdrop-blur-xl animate-fadeIn transition-all duration-300 pointer-events-auto ${
                          pass.id === 'my'
                            ? 'left-0 sm:left-1/2 sm:-translate-x-1/2'
                            : pass.id === 'pl'
                            ? 'right-0 sm:left-1/2 sm:-translate-x-1/2'
                            : 'left-1/2 -translate-x-1/2'
                        }`}
                        style={{
                          boxShadow: '0 20px 40px -5px rgba(0,0,0,0.85), 0 0 25px rgba(214,168,79,0.3)',
                        }}
                      >
                        {/* Landmark Infrastructure Image */}
                        <div className="relative rounded-xl overflow-hidden border border-white/20 aspect-video w-full bg-slate-800 shadow-inner group">
                          <img
                            src={pass.landmarkImage}
                            alt={`${pass.famousLandmark} in ${pass.capital}`}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                          <div className="absolute bottom-1.5 left-2 right-2 text-left">
                            <span className="text-[9px] text-brand-gold font-bold uppercase tracking-wider block">
                              {pass.country} Capital Infrastructure
                            </span>
                            <span className="text-xs font-extrabold text-white truncate block">
                              {pass.famousLandmark}
                            </span>
                          </div>
                        </div>

                        {/* Landmark Details */}
                        <div className="mt-2 text-left space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-white flex items-center gap-1">
                              <span>{pass.flag}</span>
                              <span>{pass.capital}</span>
                            </span>
                            <span className="text-[10px] text-brand-gold font-semibold bg-brand-gold/10 px-2 py-0.5 rounded border border-brand-gold/30">
                              {pass.tagline}
                            </span>
                          </div>

                          <div className="text-[11px] text-slate-300 flex items-start gap-1 leading-tight pt-0.5">
                            <Building className="w-3 h-3 text-brand-teal flex-shrink-0 mt-0.5" />
                            <span>{pass.routeHighlight}</span>
                          </div>
                        </div>

                        {/* Downward Caret Arrow pointing straight to this passport */}
                        <div
                          className={`absolute -bottom-2 w-4 h-4 bg-brand-navy-dark border-r-2 border-b-2 border-brand-gold/80 transform rotate-45 ${
                            pass.id === 'my'
                              ? 'left-12 sm:left-1/2 sm:-translate-x-1/2'
                              : pass.id === 'pl'
                              ? 'right-12 sm:left-1/2 sm:-translate-x-1/2'
                              : 'left-1/2 -translate-x-1/2'
                          }`}
                        />
                      </div>
                    )}

                    {/* The Passport Booklet Cover (Tilted / Baka Tera with transition) */}
                    <div
                      className={`aspect-[1/1.42] w-full bg-brand-navy-dark rounded-xl overflow-hidden border border-white/25 shadow-xl transition-all duration-300 transform ${
                        pass.rotation
                      } ${
                        isHovered
                          ? 'scale-110 -translate-y-3 ring-2 ring-brand-gold shadow-glow-gold z-30'
                          : 'opacity-90 hover:opacity-100 z-10'
                      }`}
                      style={{
                        boxShadow: isHovered
                          ? '0 25px 35px -5px rgba(0,0,0,0.8), 0 0 20px rgba(214,168,79,0.4)'
                          : '0 12px 25px -4px rgba(0,0,0,0.5)',
                      }}
                    >
                      <img
                        src={pass.passportImage}
                        alt={`${pass.country} Official Passport`}
                        className="w-full h-full object-cover scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/visa-success.png';
                        }}
                      />
                    </div>

                    {/* Country Name & Flag below passport */}
                    <div className="mt-2 text-center">
                      <span className="text-xs font-bold text-white flex items-center justify-center gap-1 drop-shadow">
                        <span>{pass.flag}</span>
                        <span className="truncate text-[11px]">{pass.country}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Subtle Trust Note */}
            <div className="mt-6 flex items-center gap-2 text-xs text-slate-300 bg-brand-navy-dark/70 px-4 py-2 rounded-xl border border-white/10 backdrop-blur-sm">
              <CheckCircle2 className="w-4 h-4 text-brand-teal" />
              <span>Verified Embassies & Direct Institutional Admissions</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
