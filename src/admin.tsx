import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { VisaSuccessItem, VisaStage } from './types';
import { DEFAULT_VISA_SUCCESS_ITEMS } from './data/content';
import {
  Lock,
  Plus,
  Trash2,
  Edit,
  AlertCircle,
  FileCheck,
  RotateCcw,
  LogOut,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

const AdminApp: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('fvg_admin_auth') === 'true';
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Success Items State
  const [items, setItems] = useState<VisaSuccessItem[]>(() => {
    try {
      const saved = localStorage.getItem('futurevision_visa_success_items');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_VISA_SUCCESS_ITEMS;
  });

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

  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('futurevision_visa_success_items', JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  }, [items]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      (username === 'admin' && password === 'futurevision2026') ||
      (username === 'shadhin' && password === 'malaysia2026') ||
      (username === 'sourav' && password === 'czech2026')
    ) {
      setIsAuthenticated(true);
      sessionStorage.setItem('fvg_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Access Denied. Invalid username or password.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('fvg_admin_auth');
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

    if (activeItem.id) {
      setItems(items.map((it) => (it.id === activeItem.id ? newItem : it)));
    } else {
      setItems([newItem, ...items]);
    }

    setIsEditing(false);
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 4000);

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
      setItems(items.filter((it) => it.id !== id));
    }
  };

  const handleResetToDefaults = () => {
    if (confirm('Reset gallery to default verified documents?')) {
      setItems(DEFAULT_VISA_SUCCESS_ITEMS);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Top Bar */}
      <header className="bg-brand-navy border-b border-brand-royal/40 py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-white p-0.5 border border-brand-gold/50 flex-shrink-0">
            <img src="/assets/logo.jpg" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <span>FutureVision Gateway</span>
              <span className="text-[10px] bg-brand-gold text-brand-navy px-2 py-0.5 rounded font-extrabold uppercase tracking-wider">
                Executive Desk
              </span>
            </h1>
            <p className="text-xs text-slate-400">Separate Management Portal</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 transition-colors"
          >
            <span>Open Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 hover:text-white bg-red-900/30 hover:bg-red-800 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {!isAuthenticated ? (
          /* Separate Login Card */
          <div className="max-w-md mx-auto my-16 bg-brand-navy rounded-3xl border border-brand-royal/40 p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-2xl bg-brand-royal/20 text-brand-gold flex items-center justify-center mx-auto mb-4 border border-brand-gold/30">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-extrabold text-white">Director Authentication</h2>
              <p className="text-xs text-slate-300 mt-1">
                Authorized access only for Md Ruhul Amin Sourav & Md Shadhin Islam.
              </p>
            </div>

            {authError && (
              <div className="mb-5 p-3 rounded-xl bg-red-900/50 border border-red-700 text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Director Username
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Security Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-lg transition-all mt-2"
              >
                Access Executive Management Desk
              </button>
            </form>
          </div>
        ) : (
          /* Logged In Dashboard */
          <div className="space-y-8">
            {/* Notification if saved */}
            {saveSuccessMsg && (
              <div className="p-4 rounded-2xl bg-teal-900/60 border border-teal-500 text-teal-100 text-xs flex items-center justify-between animate-fadeIn">
                <span className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  <span>Document saved successfully! It is now live on the public website.</span>
                </span>
                <a
                  href="/#/success"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold text-teal-200"
                >
                  View on Public Site
                </a>
              </div>
            )}

            {/* Dashboard Control Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-800 gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Visa Milestones & Documents Desk</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Upload, redact sensitive data, and publish documents directly to the public website.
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
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover transition-colors shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isEditing ? 'Close Upload Form' : 'Upload New Document'}</span>
                </button>
                <button
                  onClick={handleResetToDefaults}
                  className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-400 bg-slate-800 hover:bg-slate-700"
                  title="Reset to default showcase"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Upload / Edit Form */}
            {isEditing && (
              <div className="bg-brand-navy rounded-3xl border border-brand-gold/40 p-6 sm:p-8 shadow-xl animate-fadeIn">
                <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-brand-teal" />
                  <span>{activeItem.id ? 'Edit Document Entry' : 'Upload & Publish New Visa Milestone'}</span>
                </h3>

                <form onSubmit={handleSaveItem} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                        Document Milestone Stage *
                      </label>
                      <select
                        value={activeItem.stage}
                        onChange={(e) => handleStageChange(e.target.value as VisaStage)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs"
                      >
                        <option value="offer_letter">1. University Offer Letter (Malaysia / Europe)</option>
                        <option value="eval">2. eVAL (EMGS Visa Approval Letter)</option>
                        <option value="evisa">3. e-Visa (Single Entry Visa — SEV)</option>
                        <option value="visa_sticker">4. Student Visa Stamping & Passport Endorsement</option>
                        <option value="work_permit">5. European Work Permit (Poland / Slovakia)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                        Destination Country *
                      </label>
                      <select
                        value={activeItem.destination}
                        onChange={(e) => handleDestinationChange(e.target.value as any)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs"
                      >
                        <option value="Malaysia">🇲🇾 Malaysia</option>
                        <option value="Poland">🇵🇱 Poland</option>
                        <option value="Slovakia">🇸🇰 Slovakia</option>
                        <option value="Czech Republic">🇨🇿 Czech Republic</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                        Document Title *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. University Offer Letter or EMGS eVAL Approval"
                        value={activeItem.title}
                        onChange={(e) => setActiveItem({ ...activeItem, title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                        Candidate Display Name (Redacted Initials) *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Tanvir A**** (Student Intake)"
                        value={activeItem.candidateName}
                        onChange={(e) => setActiveItem({ ...activeItem, candidateName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                        Issuing Institution / Authority / Employer
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. EMGS, High Commission of Malaysia, Wojewoda Office"
                        value={activeItem.institutionOrEmployer}
                        onChange={(e) => setActiveItem({ ...activeItem, institutionOrEmployer: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                        Issue Date / Intake Session
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. November 2026 or Spring 2027 Intake"
                        value={activeItem.issueDate}
                        onChange={(e) => setActiveItem({ ...activeItem, issueDate: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs"
                      />
                    </div>
                  </div>

                  {/* Upload Image & Blur Toggle */}
                  <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                        Select Document Photo / Scan / PDF Page
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-brand-gold file:text-brand-navy hover:file:bg-brand-gold-hover"
                      />
                    </div>

                    {/* Sensitive Info Blur Switch */}
                    <div className="pt-3 border-t border-slate-700 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-white block">
                          🔒 Confidential Sensitive Data Blur Filter
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Automatically blurs candidate passport number, national ID, and barcodes on the public website.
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
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-teal"></div>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                      Casework Notes & Summary
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Brief description of the approval or intake program..."
                      value={activeItem.notes}
                      onChange={(e) => setActiveItem({ ...activeItem, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-gold-hover shadow-md transition-all"
                    >
                      Save & Publish Live
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* List of Published Documents */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Currently Published Milestones ({items.length})
              </h3>

              <div className="divide-y divide-slate-800 border border-slate-800 rounded-2xl overflow-hidden bg-brand-navy">
                {items.map((it) => (
                  <div
                    key={it.id}
                    className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-3xl flex-shrink-0">{it.destinationFlag}</span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm text-white">{it.title}</span>
                          <span className="text-[10px] bg-brand-royal/20 text-brand-gold border border-brand-royal/40 font-semibold px-2 py-0.5 rounded">
                            {it.stageLabel}
                          </span>
                          {it.blurSensitiveInfo && (
                            <span className="text-[10px] bg-teal-900/40 text-teal-300 border border-teal-700/50 px-2 py-0.5 rounded font-medium">
                              🔒 Confidential Redacted
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400 block mt-1">
                          Applicant: <strong className="text-slate-200">{it.candidateName}</strong> • {it.institutionOrEmployer} ({it.issueDate})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => {
                          setActiveItem(it);
                          setIsEditing(true);
                          window.scrollTo({ top: 150, behavior: 'smooth' });
                        }}
                        className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(it.id)}
                        className="p-2 text-red-400 hover:text-red-200 bg-red-950/40 hover:bg-red-900/60 rounded-lg transition-colors"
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
      </main>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('admin-root') as HTMLElement).render(
  <React.StrictMode>
    <AdminApp />
  </React.StrictMode>
);
