import React, { useState, useEffect } from 'react';
import { InquiryFormData } from '../types';
import {
  Send,
  MessageCircle,
  Mail,
  Copy,
  Check,
  ShieldCheck,
  Building,
  User,
  Phone,
  Globe,
  MapPin
} from 'lucide-react';

interface InquiryFormProps {
  initialData?: Partial<InquiryFormData>;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({ initialData }) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    whatsappNumber: '',
    email: '',
    currentCountry: 'Bangladesh',
    preferredDestination: 'Poland',
    applicationType: 'Work Visa',
    interestedPositionOrStudyLevel: 'Warehouse Worker',
    scholarshipInterest: 'No',
    message: '',
    recipientAdvisor: 'sourav',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = 'Please enter your full name';
    }
    if (!formData.whatsappNumber.trim()) {
      errs.whatsappNumber = 'Please enter your active WhatsApp number with country code';
    } else if (formData.whatsappNumber.length < 8) {
      errs.whatsappNumber = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!formData.interestedPositionOrStudyLevel.trim()) {
      errs.interestedPositionOrStudyLevel = 'Please specify the position or study program of interest';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const generateFormattedMessage = () => {
    return `*NEW INQUIRY — FUTUREVISION GATEWAY*
━━━━━━━━━━━━━━━━━━━━
*Full Name:* ${formData.fullName}
*WhatsApp:* ${formData.whatsappNumber}
*Email:* ${formData.email}
*Current Country:* ${formData.currentCountry}
*Preferred Destination:* ${formData.preferredDestination}
*Application Type:* ${formData.applicationType}
*Position / Study Level:* ${formData.interestedPositionOrStudyLevel}
${formData.applicationType === 'Student Visa' || formData.applicationType === 'Scholarship Guidance' ? `*Scholarship Interest:* ${formData.scholarshipInterest}\n` : ''}
*Message / Inquiries:*
${formData.message ? formData.message : 'N/A (Standard Consultation Request)'}
━━━━━━━━━━━━━━━━━━━━
Sent from FutureVision Gateway Web Portal.`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const formatted = generateFormattedMessage();
    const encoded = encodeURIComponent(formatted);

    // Founder numbers
    // Sourav (Czech Republic): +420 795 504 958 -> 420795504958
    // Shadhin (Malaysia): +60 17 512 5974 -> 60175125974
    const phone = formData.recipientAdvisor === 'shadhin' ? '60175125974' : '420795504958';
    const whatsappUrl = `https://wa.me/${phone}?text=${encoded}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedMessage(formatted);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 600);
  };

  const handleCopy = () => {
    const text = generateFormattedMessage();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="contact-form" className="py-20 bg-white border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/15 text-brand-navy text-xs font-bold uppercase tracking-wider mb-3 border border-brand-gold/40">
            <Send className="w-3.5 h-3.5 text-brand-gold" />
            <span>Direct Application & Inquiry Desk</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            Start Your Consultation Request
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-3 leading-relaxed max-w-2xl mx-auto">
            Fill out your details below. Your information is formatted into a direct inquiry dossier and transmitted directly to our founders in Europe or Malaysia via WhatsApp and email.
          </p>
        </div>

        {/* Success / Next-Steps Alert if submitted */}
        {submittedMessage && (
          <div className="mb-8 p-6 rounded-2xl bg-teal-50 border-2 border-brand-teal text-teal-950 shadow-md animate-fadeIn">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-brand-teal flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-base font-bold text-teal-900">
                  Inquiry Form Prepared Successfully!
                </h4>
                <p className="text-xs sm:text-sm text-teal-800 mt-1 leading-relaxed">
                  WhatsApp was launched with your pre-formatted application dossier addressed to{' '}
                  <strong>{formData.recipientAdvisor === 'shadhin' ? 'Md Shadhin Islam (Malaysia Desk)' : 'Ruhul Amin Sourav (Czech Republic Desk)'}</strong>.
                  If WhatsApp did not open automatically, you can copy the text below and send it directly.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-white border border-teal-300 text-teal-900 hover:bg-teal-100 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied to Clipboard!' : 'Copy Dossier Text'}</span>
                  </button>
                  <a
                    href={`mailto:futurevisiongateway@gmail.com?subject=${encodeURIComponent(
                      `Inquiry from ${formData.fullName} - ${formData.applicationType}`
                    )}&body=${encodeURIComponent(submittedMessage)}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-brand-navy text-white hover:bg-brand-royal transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send via Email Instead</span>
                  </a>
                  <button
                    onClick={() => setSubmittedMessage(null)}
                    className="px-3 py-2 text-xs font-semibold text-teal-700 hover:text-teal-900 ml-auto"
                  >
                    Edit / Submit Another
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* The Form Card */}
        <div className="bg-brand-soft rounded-3xl border border-brand-border p-6 sm:p-10 shadow-card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Select Advisor */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200">
              <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                Select Your Direct Consultation Desk:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    formData.recipientAdvisor === 'sourav'
                      ? 'border-brand-royal bg-brand-royal/5 ring-1 ring-brand-royal text-brand-navy font-semibold'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="recipientAdvisor"
                    value="sourav"
                    checked={formData.recipientAdvisor === 'sourav'}
                    onChange={() => setFormData({ ...formData, recipientAdvisor: 'sourav' })}
                    className="text-brand-royal focus:ring-brand-royal"
                  />
                  <div>
                    <span className="text-sm font-bold block">🇨🇿 Ruhul Amin Sourav</span>
                    <span className="text-[11px] text-slate-500">Founder • Living in Czech Republic</span>
                  </div>
                </label>

                <label
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    formData.recipientAdvisor === 'shadhin'
                      ? 'border-brand-royal bg-brand-royal/5 ring-1 ring-brand-royal text-brand-navy font-semibold'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="recipientAdvisor"
                    value="shadhin"
                    checked={formData.recipientAdvisor === 'shadhin'}
                    onChange={() => setFormData({ ...formData, recipientAdvisor: 'shadhin' })}
                    className="text-brand-royal focus:ring-brand-royal"
                  />
                  <div>
                    <span className="text-sm font-bold block">🇲🇾 Md Shadhin Islam</span>
                    <span className="text-[11px] text-slate-500">Co-Founder • Living in Malaysia</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Row 1: Name & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-brand-royal" />
                  <span>Full Name *</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mohammad Rahim"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.fullName ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 focus:ring-brand-gold'
                  }`}
                />
                {errors.fullName && <p className="text-red-600 text-xs mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-brand-royal" />
                  <span>WhatsApp Number (with country code) *</span>
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +880 1712 345678"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.whatsappNumber ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 focus:ring-brand-gold'
                  }`}
                />
                {errors.whatsappNumber && <p className="text-red-600 text-xs mt-1">{errors.whatsappNumber}</p>}
              </div>
            </div>

            {/* Row 2: Email & Current Country */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-brand-royal" />
                  <span>Email Address *</span>
                </label>
                <input
                  type="email"
                  placeholder="e.g. name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.email ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 focus:ring-brand-gold'
                  }`}
                />
                {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-royal" />
                  <span>Your Current Country *</span>
                </label>
                <select
                  value={formData.currentCountry}
                  onChange={(e) => setFormData({ ...formData, currentCountry: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
                >
                  <option value="Bangladesh">🇧🇩 Bangladesh</option>
                  <option value="Malaysia">🇲🇾 Malaysia</option>
                  <option value="Czech Republic">🇨🇿 Czech Republic</option>
                  <option value="Slovakia">🇸🇰 Slovakia</option>
                  <option value="Poland">🇵🇱 Poland</option>
                  <option value="Other">🌍 Other</option>
                </select>
              </div>
            </div>

            {/* Row 3: Application Type & Preferred Destination */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-brand-royal" />
                  <span>Application Type *</span>
                </label>
                <select
                  value={formData.applicationType}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      applicationType: e.target.value as any,
                      interestedPositionOrStudyLevel:
                        e.target.value === 'Work Visa'
                          ? 'Warehouse Worker'
                          : e.target.value === 'Student Visa'
                          ? "Bachelor's Degree Program"
                          : prevInterested(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
                >
                  <option value="Work Visa">Work Visa (e.g. Poland / Slovakia Warehouse)</option>
                  <option value="Student Visa">Student Visa (Higher Education)</option>
                  <option value="Scholarship Guidance">Scholarship Guidance</option>
                  <option value="General Consultation">General Overseas Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-brand-royal" />
                  <span>Preferred Destination *</span>
                </label>
                <select
                  value={formData.preferredDestination}
                  onChange={(e) => setFormData({ ...formData, preferredDestination: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
                >
                  <option value="Poland">🇵🇱 Poland (Warehouse Worker Opportunity)</option>
                  <option value="Slovakia">🇸🇰 Slovakia (Warehouse Worker Opportunity)</option>
                  <option value="Czech Republic">🇨🇿 Czech Republic (Study / Work Consultation)</option>
                  <option value="Malaysia">🇲🇾 Malaysia (Study / Work Consultation)</option>
                  <option value="Other European / Asian Destinations">🌍 Other Selected Destination</option>
                </select>
              </div>
            </div>

            {/* Row 4: Interested Position or Study Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                  Interested Position or Study Level *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Warehouse Worker or Bachelor of Computer Science"
                  value={formData.interestedPositionOrStudyLevel}
                  onChange={(e) => setFormData({ ...formData, interestedPositionOrStudyLevel: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.interestedPositionOrStudyLevel
                      ? 'border-red-400 focus:ring-red-300'
                      : 'border-slate-300 focus:ring-brand-gold'
                  }`}
                />
                {errors.interestedPositionOrStudyLevel && (
                  <p className="text-red-600 text-xs mt-1">{errors.interestedPositionOrStudyLevel}</p>
                )}
              </div>

              {(formData.applicationType === 'Student Visa' || formData.applicationType === 'Scholarship Guidance') && (
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                    Are you seeking Scholarship Assistance?
                  </label>
                  <select
                    value={formData.scholarshipInterest}
                    onChange={(e) => setFormData({ ...formData, scholarshipInterest: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
                  >
                    <option value="Yes - Interested in partial/merit scholarship">Yes — Partial or Merit-based</option>
                    <option value="Yes - Government bilateral funding if eligible">Yes — Government Schemes</option>
                    <option value="Self-funded student admission">No — Self-Funded Admission</option>
                  </select>
                </div>
              )}
            </div>

            {/* Message Area */}
            <div>
              <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span>Additional Message or Profile Details (Optional)</span>
                <span className="text-[11px] text-slate-400 font-normal">Passport validity, qualifications, etc.</span>
              </label>
              <textarea
                rows={3}
                placeholder="Include your current passport status, educational background, or questions regarding our packages or payment stages..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-2xl text-base font-extrabold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-lg hover:shadow-glow-gold transition-all duration-200 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Preparing Your WhatsApp Dossier...</span>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5 text-brand-navy" />
                    <span>Send Application via WhatsApp to {formData.recipientAdvisor === 'shadhin' ? 'Malaysia Desk' : 'Czechia Desk'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Form Integrity & Privacy Notice */}
            <div className="flex items-start gap-2 text-xs text-slate-500 pt-2 border-t border-slate-200/80">
              <ShieldCheck className="w-4 h-4 text-brand-teal flex-shrink-0 mt-0.5" />
              <p>
                <strong>Privacy Commitment:</strong> We connect your inquiry directly with our leadership. We do not sell your personal contact info or store unencrypted files. No hidden agent fees are ever requested.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

function prevInterested(type: string): string {
  if (type === 'Student Visa') return "Bachelor's Degree Program";
  if (type === 'Work Visa') return 'Warehouse Worker';
  return 'General Overseas Inquiry';
}
