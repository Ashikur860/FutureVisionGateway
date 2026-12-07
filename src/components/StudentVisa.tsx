import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  FileCheck,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  MapPin
} from 'lucide-react';

interface StudentVisaProps {
  onStartStudentApplication: (destination?: string) => void;
}

export const StudentVisa: React.FC<StudentVisaProps> = ({ onStartStudentApplication }) => {
  const studentDestinations = [
    {
      country: 'Malaysia',
      flag: '🇲🇾',
      highlights: [
        'Recognized international branch campuses & research universities',
        'Cost-effective tuition and affordable student living expenses',
        'English-medium instruction with diverse multicultural atmosphere',
        'Direct local assistance via our Selangor / Petaling Jaya office',
      ],
      levels: 'Undergraduate, Master & Vocational programs',
    },
    {
      country: 'Czech Republic',
      flag: '🇨🇿',
      highlights: [
        'World-class historic European universities in Prague, Brno & Ostrava',
        'Tuition-free options in Czech language; competitive English-taught tracks',
        'Schengen mobility and generous post-study stay pathways',
        'Direct on-the-ground support from our Czech-based founder',
      ],
      levels: 'Bachelor, Master & Ph.D. degrees',
    },
    {
      country: 'Slovakia',
      flag: '🇸🇰',
      highlights: [
        'High-standard European Union accredited medical, engineering & technical faculties',
        'Accessible admission procedures and reasonable living costs',
        'Government scholarship and bilateral funding programs for qualifying profiles',
        'Smooth documentation, nostrification, and apostille advisory',
      ],
      levels: 'Undergraduate, Graduate & Foundation intakes',
    },
  ];

  const studentServices = [
    {
      icon: BookOpen,
      title: 'University & Course Selection',
      desc: 'Shortlisting accredited institutions matching your academic track, budget, and future career plans.',
    },
    {
      icon: Award,
      title: 'Scholarship Eligibility Guidance',
      desc: 'Transparent evaluation for verified government and institutional tuition grants without deceptive promises.',
    },
    {
      icon: FileCheck,
      title: 'Dossier & Nostrification Support',
      desc: 'Guidance on academic certificate translations, embassy legalisation, and educational equivalence validation.',
    },
    {
      icon: GraduationCap,
      title: 'Visa & Pre-Departure Preparation',
      desc: 'Embassy checklist preparation, interview simulations, student health insurance, and accommodation guidance.',
    },
  ];

  return (
    <section id="students" className="py-20 bg-brand-soft border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-royal/10 text-brand-royal text-xs font-bold uppercase tracking-wider mb-3">
            <GraduationCap className="w-4 h-4" />
            <span>Higher Education & Scholarships Abroad</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy leading-tight">
            Turn Your Educational Dreams into Global Opportunities.
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-4 leading-relaxed">
            Whether your goal is studying at recognized European universities in Czech Republic or Slovakia, or pursuing dynamic higher education in Malaysia, our team offers realistic admission planning and honest scholarship advisory.
          </p>
        </div>

        {/* 3 Target Student Destinations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {studentDestinations.map((dest, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-brand-border p-6 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl">{dest.flag}</span>
                    <h3 className="text-lg font-bold text-brand-navy">{dest.country}</h3>
                  </div>
                  <span className="text-[11px] font-semibold text-brand-teal bg-brand-teal/10 px-2.5 py-1 rounded-full">
                    Active Intakes
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-xs font-semibold text-brand-royal uppercase tracking-wider block mb-2">
                    Study Levels Available:
                  </span>
                  <p className="text-xs text-brand-slate-dark font-medium bg-brand-soft p-2 rounded-lg">
                    {dest.levels}
                  </p>
                </div>

                <div className="space-y-2 mb-6">
                  {dest.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-brand-slate">
                      <CheckCircle className="w-3.5 h-3.5 text-brand-teal flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onStartStudentApplication(dest.country)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-brand-navy bg-brand-soft hover:bg-brand-navy hover:text-white border border-brand-border transition-colors duration-200"
              >
                <span>Consult for {dest.country}</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
              </button>
            </div>
          ))}
        </div>

        {/* What We Provide for Students */}
        <div className="rounded-2xl bg-white border border-brand-border p-8 shadow-card mb-12">
          <h3 className="text-lg sm:text-xl font-bold text-brand-navy text-center mb-8">
            Complete Guidance Across the Entire Academic Journey
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="p-4 rounded-xl bg-brand-soft border border-slate-200/80">
                  <div className="w-10 h-10 rounded-lg bg-brand-navy text-brand-gold flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-brand-navy mb-1">{service.title}</h4>
                  <p className="text-xs text-brand-slate leading-relaxed">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Callout */}
        <div className="rounded-2xl bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-royal p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-brand-gold text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Personalized Student Evaluation</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Ready to Plan Your International Degree or Scholarship Route?
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
              We verify your academic qualifications, language credentials, and financial expectations before submitting applications to partner or accredited universities.
            </p>
          </div>
          <button
            onClick={() => onStartStudentApplication()}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-lg hover:shadow-glow-gold transition-all duration-200 transform hover:-translate-y-0.5 flex-shrink-0"
          >
            <span>Get Student Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Ethical Scholarship Disclaimer */}
        <div className="mt-6 flex items-start gap-2.5 text-xs text-slate-500 max-w-4xl mx-auto text-center sm:text-left">
          <ShieldCheck className="w-4 h-4 text-brand-teal flex-shrink-0 mt-0.5" />
          <p>
            <strong>Transparency Notice:</strong> FutureVision Gateway does not guarantee scholarship grants, admission offers, or visa issuance. Scholarships are awarded strictly on merit and institutional quotas by universities and government ministries.
          </p>
        </div>
      </div>
    </section>
  );
};

