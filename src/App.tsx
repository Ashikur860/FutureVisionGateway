import React, { useState, useEffect } from 'react';
import { Navbar, PageId } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { VisaSuccessSection } from './components/VisaSuccessSection';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { Services } from './components/Services';
import { Destinations } from './components/Destinations';
import { FeaturedWorkOpportunities } from './components/FeaturedWorkOpportunities';
import { OpportunityModal } from './components/OpportunityModal';
import { StudentVisa } from './components/StudentVisa';
import { InquiryForm } from './components/InquiryForm';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { JobOpportunity, InquiryFormData, VisaSuccessItem } from './types';
import { DEFAULT_VISA_SUCCESS_ITEMS, FEATURED_JOBS } from './data/content';

export const App: React.FC = () => {
  // Page Routing State: 'home' | 'success' | 'work' | 'students' | 'services' | 'destinations' | 'about' | 'contact'
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    const hash = window.location.hash.replace('#/', '').replace('#', '');
    if (['home', 'success', 'work', 'students', 'services', 'destinations', 'about', 'contact'].includes(hash)) {
      return hash as PageId;
    }
    return 'home';
  });

  const [selectedJobForModal, setSelectedJobForModal] = useState<JobOpportunity | null>(null);
  const [formPrefill, setFormPrefill] = useState<Partial<InquiryFormData>>({});

  // Visa Success items synced with LocalStorage (shared seamlessly with /admin.html)
  const [visaSuccessItems, setVisaSuccessItems] = useState<VisaSuccessItem[]>(() => {
    try {
      const saved = localStorage.getItem('futurevision_visa_success_items');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (err) {
      console.error('Error loading saved success items:', err);
    }
    return DEFAULT_VISA_SUCCESS_ITEMS;
  });

  // Document modal state
  const [selectedDocForModal, setSelectedDocForModal] = useState<VisaSuccessItem | null>(null);

  // Sync hash changes & storage events
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (['home', 'success', 'work', 'students', 'services', 'destinations', 'about', 'contact'].includes(hash)) {
        setCurrentPage(hash as PageId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    // When admin updates documents in admin.html, update public site in real-time
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'futurevision_visa_success_items' && e.newValue) {
        try {
          setVisaSuccessItems(JSON.parse(e.newValue));
        } catch (err) {}
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenJobModalById = (jobId: string) => {
    const found = FEATURED_JOBS.find((j) => j.id === jobId);
    if (found) {
      setSelectedJobForModal(found);
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setFormPrefill({
      applicationType: serviceTitle.toLowerCase().includes('student')
        ? 'Student Visa'
        : serviceTitle.toLowerCase().includes('scholarship')
        ? 'Scholarship Guidance'
        : 'Work Visa',
      interestedPositionOrStudyLevel: serviceTitle,
    });
    handleNavigate('contact');
  };

  const handleSelectRoute = (routeTitle: string, isFeatured?: boolean) => {
    if (isFeatured) {
      handleNavigate('work');
    } else {
      let dest = 'Malaysia';
      if (routeTitle.includes('Czech Republic')) dest = 'Czech Republic';
      else if (routeTitle.includes('Slovakia')) dest = 'Slovakia';
      else if (routeTitle.includes('Poland')) dest = 'Poland';

      setFormPrefill({
        preferredDestination: dest,
        interestedPositionOrStudyLevel: `Opportunity in ${dest} (${routeTitle})`,
      });
      handleNavigate('contact');
    }
  };

  const handleApplyForJob = (job: JobOpportunity) => {
    setFormPrefill({
      applicationType: 'Work Visa',
      preferredDestination: job.country,
      interestedPositionOrStudyLevel: `${job.position} (${job.country})`,
      recipientAdvisor: job.country === 'Poland' || job.country === 'Czech Republic' ? 'sourav' : 'shadhin',
      message: `I am interested in applying for the ${job.position} in ${job.country} (${job.totalPackageCost} package). Please evaluate my file.`,
    });
    handleNavigate('contact');
  };

  const handleStartStudentApplication = (destination?: string) => {
    setFormPrefill({
      applicationType: 'Student Visa',
      preferredDestination: destination || 'Malaysia',
      interestedPositionOrStudyLevel: "Bachelor's / Master's Program",
      recipientAdvisor: destination === 'Czech Republic' ? 'sourav' : 'shadhin',
      scholarshipInterest: 'Yes - Interested in partial/merit scholarship',
    });
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-brand-soft text-brand-slate-dark flex flex-col font-sans">
      {/* Sticky Navigation Bar (100% Clean, Public View Only) */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area based on Selected Category */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectJobForModal={handleOpenJobModalById}
          />
        )}

        {currentPage === 'success' && (
          <div className="pt-20">
            <div className="bg-brand-navy py-12 text-white border-b border-brand-royal/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-widest block mb-2">
                  Official Casework Verification
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Verified Visa Milestones & Approvals
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Track authentic applicant success across each legal phase: University Offer Letters, EMGS eVAL approvals, Single Entry e-Visas, and European Work Permits.
                </p>
              </div>
            </div>
            <VisaSuccessSection
              items={visaSuccessItems}
              onOpenDocumentModal={(item) => setSelectedDocForModal(item)}
            />
          </div>
        )}

        {currentPage === 'work' && (
          <div className="pt-20">
            <div className="bg-brand-navy py-12 text-white border-b border-brand-royal/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-widest block mb-2">
                  European Employment Corridors
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Featured Work Opportunities
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Transparent packages with milestone staged payments, flight tickets included, and written refund conditions before file submission.
                </p>
              </div>
            </div>
            <FeaturedWorkOpportunities
              onApplyForJob={handleApplyForJob}
              onOpenDetailsModal={(job) => setSelectedJobForModal(job)}
            />
          </div>
        )}

        {currentPage === 'students' && (
          <div className="pt-20">
            <div className="bg-brand-navy py-12 text-white border-b border-brand-royal/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-widest block mb-2">
                  Higher Education & Scholarships
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Student Visa Pathways
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Accredited admissions and scholarship guidance across Malaysia, Czech Republic, and Slovakia.
                </p>
              </div>
            </div>
            <StudentVisa onStartStudentApplication={handleStartStudentApplication} />
          </div>
        )}

        {currentPage === 'services' && (
          <div className="pt-20">
            <div className="bg-brand-navy py-12 text-white border-b border-brand-royal/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-widest block mb-2">
                  Comprehensive Capabilities
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Consultancy Services
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Professional support across documentation, work permit filing, university admissions, and interview coaching.
                </p>
              </div>
            </div>
            <Services onSelectService={handleSelectService} />
          </div>
        )}

        {currentPage === 'destinations' && (
          <div className="pt-20">
            <div className="bg-brand-navy py-12 text-white border-b border-brand-royal/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-widest block mb-2">
                  Migration Corridors
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Target Destinations
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Bilateral migration and study corridors connecting Bangladesh and Malaysia with Europe and Southeast Asia.
                </p>
              </div>
            </div>
            <Destinations onSelectRoute={handleSelectRoute} />
          </div>
        )}

        {currentPage === 'about' && (
          <AboutView onApplyClick={() => handleNavigate('contact')} />
        )}

        {currentPage === 'contact' && (
          <div className="pt-20">
            <div className="bg-brand-navy py-12 text-white border-b border-brand-royal/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-widest block mb-2">
                  Get in Touch
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Application & Contact Desk
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Submit your application dossier directly to our directors in Europe or Malaysia, or visit our regional office.
                </p>
              </div>
            </div>
            <InquiryForm initialData={formPrefill} />
            <ContactSection />
          </div>
        )}
      </main>

      {/* Full Details Modal for Job Packages */}
      <OpportunityModal
        job={selectedJobForModal}
        onClose={() => setSelectedJobForModal(null)}
        onApply={handleApplyForJob}
      />

      {/* Document Viewer Modal with Zoom & Privacy Redaction */}
      <DocumentViewerModal
        item={selectedDocForModal}
        onClose={() => setSelectedDocForModal(null)}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Footer */}
      <Footer />
    </div>
  );
};
