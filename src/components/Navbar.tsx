import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, PhoneCall } from 'lucide-react';

export type PageId = 'home' | 'success' | 'work' | 'students' | 'services' | 'destinations' | 'about' | 'contact' | 'admin-portal';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; id: PageId; badge?: string }[] = [
    { name: 'Home', id: 'home' },
    { name: 'Visa Success', id: 'success' },
    { name: 'Work Visas', id: 'work' },
    { name: 'Student Visa', id: 'students' },
    { name: 'Services', id: 'services' },
    { name: 'Destinations', id: 'destinations' },
    { name: 'About & Team', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-navy/95 backdrop-blur-md shadow-lg shadow-brand-navy/20 py-3 border-b border-brand-royal/30'
          : 'bg-brand-navy py-4 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-gold rounded-lg p-1 text-left"
          >
            <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-brand-gold/40 shadow-sm bg-white p-0.5 flex-shrink-0">
              <img
                src="/assets/logo.jpg"
                alt="FutureVision Gateway Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold tracking-tight text-white group-hover:text-brand-gold transition-colors">
                FutureVision <span className="text-brand-gold">Gateway</span>
              </span>
              <span className="text-[10px] md:text-xs text-slate-300 font-medium tracking-wide">
                Your Gateway to Global Opportunities
              </span>
            </div>
          </button>

          {/* Desktop Navigation (Subtle, balanced, no heavy yellow box) */}
          <nav className="hidden xl:flex items-center gap-1.5" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-brand-gold bg-white/10 shadow-sm font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-brand-gold rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/420795504958"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              title="Quick WhatsApp Chat"
            >
              <PhoneCall className="w-3.5 h-3.5 text-brand-teal" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => handleLinkClick('contact')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-md hover:shadow-glow-gold transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => handleLinkClick('contact')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover transition-all"
            >
              Apply
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-brand-gold"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-brand-navy-dark border-b border-brand-royal/40 px-4 pt-3 pb-6 shadow-2xl transition-all animate-fadeIn">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-brand-royal text-white font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                </button>
              );
            })}
            <div className="pt-3 border-t border-white/10">
              <button
                onClick={() => handleLinkClick('contact')}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-md"
              >
                <span>Submit Visa Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
