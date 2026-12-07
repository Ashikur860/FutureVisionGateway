import React, { useState } from 'react';
import { VisaSuccessItem, VisaStage } from '../types';
import {
  X,
  Lock,
  Plus,
  Trash2,
  Edit,
  AlertCircle,
  FileCheck,
  RotateCcw,
  LogOut
} from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: VisaSuccessItem[];
  onSaveItems: (items: VisaSuccessItem[]) => void;
  onResetItems: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  items,
  onSaveItems,
  onResetItems,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Editing or adding new item
  const [isEditing, setIsEditing] = useState(false);
  const [activeItem, setActiveItem] = useState<Partial<VisaSuccessItem>>({
    stage: 'offer_letter',
    stageLabel: 'Step 1: Official Offer Letter',
    destination: 'Malaysia',
    destinationFlag: '🇲🇾',
    category: 'Student Visa',
    blurSensitiveInfo: true,
    candidateName: '',
    title: '',
    institutionOrEmployer: '',
    issueDate: '',
    imageSrc: '/assets/visa-success.png',
    notes: '',
  });

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      (username === 'admin' && password === 'futurevision2026') ||
      (username === 'shadhin' && password === 'malaysia2026') ||
      (username === 'sourav' && password === 'czech2026')
    ) {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Access denied.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  const handleStageChange = (stage: VisaStage) => {
    let label = 'Step 1: Official Offer Letter';
    let defaultCat: 'Student Visa' | 'Work Visa' = 'Student Visa';
    let defaultDest: 'Malaysia' | 'Poland' | 'Slovakia' | 'Czech Republic' = 'Malaysia';
    let flag = '🇲🇾';

    if (stage === 'eval') {
      label = 'Step 2: EMGS eVAL Approval';
      defaultCat = 'Student Visa';
      defaultDest = 'Malaysia';
      flag = '🇲🇾';
    } else if (stage === 'evisa') {
      label = 'Step 3: Official e-Visa (SEV)';
      defaultCat = 'Student Visa';
      defaultDest = 'Malaysia';
      flag = '🇲🇾';
    } else if (stage === 'visa_sticker') {
      label = 'Step 4: Visa Success & Arrival';
      defaultCat = 'Student Visa';
      defaultDest = 'Malaysia';
      flag = '🇲🇾';
    } else if (stage === 'work_permit') {
      label = 'European Work Permit';
      defaultCat = 'Work Visa';
      defaultDest = 'Poland';
      flag = '🇵🇱';
    }

    setActiveItem((prev) => ({
      ...prev,
      stage,
      stageLabel: label,
      category: defaultCat,
      destination: defaultDest,
      destinationFlag: flag,
    }));
  };

  const handleDestinationChange = (destination: 'Malaysia' | 'Poland' | 'Slovakia' | 'Czech Republic') => {
    let flag = '🇲🇾';
    if (destination === 'Poland') flag = '🇵🇱';
    else if (destination === 'Slovakia') flag = '🇸🇰';
    else if (destination === 'Czech Republic') flag = '🇨🇿';

    setActiveItem((prev) => ({
      ...prev,
      destination,
      destinationFlag: flag,
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setActiveItem((prev) => ({
          ...prev,
          imageSrc: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeItem.title || !activeItem.candidateName) {
      alert('Please fill out document title and candidate name.');
      return;
    }

    const newItem: VisaSuccessItem = {
      id: activeItem.id || `doc-${Date.now()}`,
      title: activeItem.title || 'Official Visa Document',
      stage: activeItem.stage || 'offer_letter',
      stageLabel: activeItem.stageLabel || 'Verified Document',
      destination: activeItem.destination || 'Malaysia',
      destinationFlag: activeItem.destinationFlag || '🇲🇾',
      category: activeItem.category || 'Student Visa',
      candidateName: activeItem.candidateName || 'Confidential Applicant',
      institutionOrEmployer: activeItem.institutionOrEmployer || 'Official Authority',
      issueDate: activeItem.issueDate || 'Current Session',
      imageSrc: activeItem.imageSrc || '/assets/visa-success.png',
      blurSensitiveInfo: activeItem.blurSensitiveInfo ?? true,
      notes: activeItem.notes || 'Verified document milestone.',
      featured: true,
    };

    let updated: VisaSuccessItem[];
    if (activeItem.id) {
      updated = items.map((it) => (it.id === activeItem.id ? newItem : it));
    } else {
      updated = [newItem, ...items];
    }

    onSaveItems(updated);
    setIsEditing(false);
    setActiveItem({
      stage: 'offer_letter',
      stageLabel: 'Step 1: Official Offer Letter',
      destination: 'Malaysia',
      destinationFlag: '🇲🇾',
      category: 'Student Visa',
      blurSensitiveInfo: true,
      candidateName: '',
      title: '',
      institutionOrEmployer: '',
      issueDate: '',
      imageSrc: '/assets/visa-success.png',
      notes: '',
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this document from the success gallery?')) {
      const updated = items.filter((it) => it.id !== id);
      onSaveItems(updated);
    }
  };

  const handleStartEdit = (item: VisaSuccessItem) => {
    setActiveItem(item);
    setIsEditing(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-navy/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-brand-border flex flex-col animate-fadeIn"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-brand-navy p-5 text-white flex items-center justify-between border-b border-brand-gold/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gold/20 text-brand-gold flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider block">
                Executive Portal
              </span>
              <h3 className="text-lg font-bold text-white">
                FutureVision Gateway Admin Management Desk
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!isAuthenticated ? (
            /* Login Form */
            <div className="max-w-md mx-auto py-8">
              <div className="text-center mb-6">
                <h4 className="text-xl font-bold text-brand-navy">Founder & Admin Login</h4>
                <p className="text-xs text-brand-slate mt-1">
                  Access the document control desk to upload, redact, and publish verified visa successes.
                </p>
              </div>

              {authError && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                    Admin Username
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. admin, shadhin, or sourav"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-md transition-all"
                >
                  Log In to Executive Desk
                </button>
              </form>
            </div>
          ) : (
            /* Logged-in Management Dashboard */
            <div className="space-y-8">
              {/* Top Action Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
                <div>
                  <h4 className="text-base font-bold text-brand-navy">
                    Document & Visa Milestone Manager
                  </h4>
                  <p className="text-xs text-slate-500">
                    Logged in as <strong>{username}</strong> (Director Access)
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setIsEditing(!isEditing);
                      setActiveItem({
                        stage: 'offer_letter',
                        stageLabel: 'Step 1: Official Offer Letter',
                        destination: 'Malaysia',
                        destinationFlag: '🇲🇾',
                        category: 'Student Visa',
                        blurSensitiveInfo: true,
                        candidateName: '',
                        title: '',
                        institutionOrEmployer: '',
                        issueDate: '',
                        imageSrc: '/assets/visa-success.png',
                        notes: '',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white bg-brand-navy hover:bg-brand-royal transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isEditing ? 'Cancel Editor' : 'Add New Document'}</span>
                  </button>
                  <button
                    onClick={onResetItems}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200"
                    title="Reset to default authentic showcase"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Exit</span>
                  </button>
                </div>
              </div>

              {/* Add / Edit Form Drawer */}
              {isEditing && (
                <div className="p-6 rounded-2xl bg-brand-soft border-2 border-brand-gold/60 shadow-md">
                  <h5 className="font-bold text-brand-navy text-sm mb-4 flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-brand-teal" />
                    <span>{activeItem.id ? 'Edit Document Entry' : 'Upload & Publish New Visa Milestone'}</span>
                  </h5>

                  <form onSubmit={handleSaveItem} className="space-y-4">
                    {/* Stage selector */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                          Document Milestone Stage *
                        </label>
                        <select
                          value={activeItem.stage}
                          onChange={(e) => handleStageChange(e.target.value as VisaStage)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-medium"
                        >
                          <option value="offer_letter">1. University Offer Letter (Malaysia / Europe)</option>
                          <option value="eval">2. eVAL (EMGS Visa Approval Letter)</option>
                          <option value="evisa">3. e-Visa (Single Entry Visa — SEV)</option>
                          <option value="visa_sticker">4. Student Visa Stamping & Passport Endorsement</option>
                          <option value="work_permit">5. European Work Permit (Poland / Slovakia)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                          Destination Country *
                        </label>
                        <select
                          value={activeItem.destination}
                          onChange={(e) => handleDestinationChange(e.target.value as any)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-medium"
                        >
                          <option value="Malaysia">🇲🇾 Malaysia</option>
                          <option value="Poland">🇵🇱 Poland</option>
                          <option value="Slovakia">🇸🇰 Slovakia</option>
                          <option value="Czech Republic">🇨🇿 Czech Republic</option>
                        </select>
                      </div>
                    </div>

                    {/* Title & Candidate Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                          Document Title *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. University Offer Letter or EMGS eVAL"
                          value={activeItem.title}
                          onChange={(e) => setActiveItem({ ...activeItem, title: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                          Candidate Display Name (Redacted Initials) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Tanvir A**** (Student Intake)"
                          value={activeItem.candidateName}
                          onChange={(e) => setActiveItem({ ...activeItem, candidateName: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-mono"
                        />
                      </div>
                    </div>

                    {/* Authority & Issue Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                          Issuing Institution / Authority / Employer
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. EMGS, High Commission of Malaysia, Voivodeship Office"
                          value={activeItem.institutionOrEmployer}
                          onChange={(e) => setActiveItem({ ...activeItem, institutionOrEmployer: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                          Issue Date / Intake Session
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. November 2026 or Spring 2027 Intake"
                          value={activeItem.issueDate}
                          onChange={(e) => setActiveItem({ ...activeItem, issueDate: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs"
                        />
                      </div>
                    </div>

                    {/* Image / PDF Upload & Blurry Toggle */}
                    <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                          Upload Document Image / PDF Page
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-brand-royal file:text-white hover:file:bg-brand-navy"
                          />
                          <span className="text-[11px] text-slate-400">or use default showcase document</span>
                        </div>
                      </div>

                      {/* Secret Info Blurry Redaction Toggle */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-brand-navy block">
                            🔒 Confidential Sensitive Data Blur Filter
                          </span>
                          <span className="text-[11px] text-slate-500">
                            Automatically redacts and blurs personal passport numbers, national IDs, and barcodes.
                          </span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={activeItem.blurSensitiveInfo ?? true}
                            onChange={(e) =>
                              setActiveItem({ ...activeItem, blurSensitiveInfo: e.target.checked })
                            }
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-teal"></div>
                        </label>
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                        Casework Summary Notes
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Brief description of the approval or intake program..."
                        value={activeItem.notes}
                        onChange={(e) => setActiveItem({ ...activeItem, notes: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-sm"
                      >
                        Save & Publish Document
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Existing Items Table */}
              <div className="space-y-3">
                <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                  Published Visa Documents & Milestones ({items.length})
                </h5>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden bg-white">
                  {items.map((it) => (
                    <div
                      key={it.id}
                      className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl flex-shrink-0">{it.destinationFlag}</span>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-xs text-brand-navy">{it.title}</span>
                            <span className="text-[10px] bg-brand-royal/10 text-brand-royal font-semibold px-2 py-0.5 rounded">
                              {it.stageLabel}
                            </span>
                            {it.blurSensitiveInfo && (
                              <span className="text-[10px] bg-teal-50 text-teal-800 border border-teal-200 px-1.5 py-0.2 rounded font-medium">
                                🔒 Redacted
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            Applicant: <strong>{it.candidateName}</strong> • {it.institutionOrEmployer} ({it.issueDate})
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          onClick={() => handleStartEdit(it)}
                          className="p-1.5 text-slate-500 hover:text-brand-royal rounded-lg hover:bg-slate-100"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(it.id)}
                          className="p-1.5 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
