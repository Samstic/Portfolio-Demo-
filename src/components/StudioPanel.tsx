import React, { useState, useRef, useEffect } from 'react';
import { useStudio, StudioProfile } from '../context/StudioContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Settings, 
  Sun, 
  Moon, 
  Upload, 
  Plus, 
  Check, 
  Mail, 
  MapPin, 
  FileCode, 
  Trash2, 
  Link as LinkIcon, 
  Database,
  Info,
  Lock,
  Unlock,
  TrendingUp,
  Users,
  Activity,
  Eye,
  ShieldAlert,
  Monitor,
  Smartphone,
  Tablet,
  RefreshCw,
  Bell,
  Inbox,
  AlertTriangle,
  Flame
} from 'lucide-react';
import { Project } from '../types';
import { 
  loadAnalytics, 
  saveAnalytics, 
  simulateMockVisitor, 
  triggerAdminAlert,
  VisitorLog, 
  AdminAlert 
} from '../utils/analytics';

export default function StudioPanel() {
  const { 
    profile, 
    projects, 
    theme, 
    updateProfile, 
    importProfileXMLorJSON, 
    addProject, 
    toggleTheme,
    deleteUploadedProject,
    faqItems,
    testimonials,
    addFAQItem,
    deleteFAQItem,
    addTestimonial,
    deleteTestimonial
  } = useStudio();

  // Admin Security interlock gates - scoped to sessionStorage to prevent cross-tab or cross-platform leaking
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return sessionStorage.getItem('aether_is_admin') === 'true';
  });
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  // FAQ Form States
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');
  const [faqFormError, setFaqFormError] = useState('');

  // Testimonials Form States
  const [newTestName, setNewTestName] = useState('');
  const [newTestRole, setNewTestRole] = useState('');
  const [newTestCompany, setNewTestCompany] = useState('');
  const [newTestContent, setNewTestContent] = useState('');
  const [newTestRating, setNewTestRating] = useState(5);
  const [testFormError, setTestFormError] = useState('');

  // Active keyboard, param, and window event listeners
  useEffect(() => {
    const handleTriggerAdmin = () => {
      setShowPasscodeModal(true);
    };

    window.addEventListener('trigger-admin', handleTriggerAdmin);

    // Keyboard shortcut helper: Ctrl+Shift+A (or Command+Shift+A) for admin doors
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setShowPasscodeModal(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // URL parameter lookups
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true' || params.get('edit') === 'true' || params.get('editor') === 'true') {
      setShowPasscodeModal(true);
      // Immediately clear query parameters from browser's address bar to avoid propagation to other platforms/tabs
      const newUrl = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, newUrl);
    }

    return () => {
      window.removeEventListener('trigger-admin', handleTriggerAdmin);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLockDesk = () => {
    sessionStorage.removeItem('aether_is_admin');
    setIsAuthorized(false);
    setIsOpen(false);
    setFeedbackMsg('Workspace interlock activated. Studio Desk is now hidden.');
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanValue = passcode.trim().toLowerCase();
    if (cleanValue === 'seyon2026' || cleanValue === 'seyon') {
      sessionStorage.setItem('aether_is_admin', 'true');
      setIsAuthorized(true);
      setShowPasscodeModal(false);
      setPasscode('');
      setPasscodeError('');
      setIsOpen(true);
      setFeedbackMsg('Access authorized. Welcome to your Studio Desk!');
      setTimeout(() => setFeedbackMsg(''), 4000);
      
      // Dispatch real security telemetry log
      triggerAdminAlert(
        'security', 
        'Console Access Unlocked', 
        `Authorized operator entered the console with valid code: "${cleanValue}".`, 
        'medium'
      );
    } else {
      setPasscodeError('Invalid passcode. Access denied.');
      setTimeout(() => setPasscodeError(''), 4000);
      
      // Dispatch intrusion warning alert
      triggerAdminAlert(
        'security', 
        'Intrusion Blocked', 
        `Failed access attempt recorded with input value: "${passcode}".`, 
        'high'
      );
    }
  };

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'import' | 'admin_dashboard'>('profile');
  const [analyticsData, setAnalyticsData] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      setAnalyticsData(loadAnalytics());
    }

    const handleAnalyticsUpdate = (e: any) => {
      setAnalyticsData(e.detail);
    };

    window.addEventListener('samstic_analytics_updated', handleAnalyticsUpdate);

    // Live visitor tracking simulator: runs every 4 seconds when admin telemetry tab is active
    let simulatorInterval: any = null;
    if (isOpen && activeTab === 'admin_dashboard') {
      simulatorInterval = setInterval(() => {
        simulateMockVisitor(); // This automatically dispatches 'samstic_analytics_updated' custom event
      }, 4000);
    }

    return () => {
      window.removeEventListener('samstic_analytics_updated', handleAnalyticsUpdate);
      if (simulatorInterval) {
        clearInterval(simulatorInterval);
      }
    };
  }, [isOpen, activeTab]);
  
  // Custom project upload states
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState<'Web Development' | 'Full-Stack Apps' | 'AI & Automation' | 'UI/UX'>('Web Development');
  const [projYear, setProjYear] = useState('2026');
  const [projTags, setProjTags] = useState('');
  const [projLink, setProjLink] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projLongDesc, setProjLongDesc] = useState('');
  const [projImage, setProjImage] = useState<string | null>(null);
  
  // XML/JSON Import states
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef1 = useRef<HTMLInputElement>(null);
  const fileInputRef2 = useRef<HTMLInputElement>(null);
  const fileInputRef3 = useRef<HTMLInputElement>(null);

  // Form profile state (populated when panel opens)
  const [draftProfile, setDraftProfile] = useState<StudioProfile | null>(null);

  // Sync draft profile when open or when master profile changes
  useEffect(() => {
    if (!isOpen) return;
    
    setDraftProfile({
      studioName: profile.studioName,
      tagline: profile.tagline,
      aboutText: profile.aboutText,
      email: profile.email,
      location: profile.location,
      founded: profile.founded || '2020',
      completedProjects: profile.completedProjects || '140+',
      countriesServed: profile.countriesServed || '18',
      designAwards: profile.designAwards || '12',
      aboutMeName: profile.aboutMeName || 'Seyon',
      aboutMeTitle: profile.aboutMeTitle || 'Principal Designer & Developer',
      aboutMeImage: profile.aboutMeImage || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
      aboutMeImage2: profile.aboutMeImage2 || 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800',
      aboutMeImage3: profile.aboutMeImage3 || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800',
    });
  }, [isOpen, profile]);

  // Profile image upload handlers
  const handleProfileImageUpload1 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDraftProfile(prev => prev ? { ...prev, aboutMeImage: reader.result as string } : null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileImageUpload2 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDraftProfile(prev => prev ? { ...prev, aboutMeImage2: reader.result as string } : null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileImageUpload3 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDraftProfile(prev => prev ? { ...prev, aboutMeImage3: reader.result as string } : null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (draftProfile) {
      updateProfile(draftProfile);
      setFeedbackMsg('Studio specifications updated successfully.');
      setTimeout(() => setFeedbackMsg(''), 3000);
    }
  };

  const handleImportPreset = (presetType: 'seyon' | 'tokyo' | 'reset') => {
    let preset = '';
    if (presetType === 'seyon') {
      preset = JSON.stringify({
        studioName: 'SEYON CREATIVE',
        tagline: 'ULTRA-MINIMAL DESIGN • VISUAL ENGINEERING',
        aboutText: 'Fusing clean Swiss grids and modernist proportions. Seyon Creative helps premium tech products build lasting brand authority through bespoke high-contrast web development.',
        email: 'seyontovisode2@gmail.com',
        location: 'GENEVA, CH',
        founded: '2026',
        completedProjects: '190+',
        countriesServed: '24',
        designAwards: '16',
        aboutMeName: 'Seyon',
        aboutMeTitle: 'Creative Director & Founder',
        aboutMeImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
        aboutMeImage2: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800',
        aboutMeImage3: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800'
      }, null, 2);
    } else if (presetType === 'tokyo') {
      preset = JSON.stringify({
        studioName: 'SORA GRAPHICS',
        tagline: 'TOKYO PRECISION • TECHNICAL GRIDS',
        aboutText: 'Precision-grade digital graphics engineered for global systems. We build high-definition media layouts, creative WebGL art packages, and tactile stationery kits for fast-growth tech teams.',
        email: 'tokyo@soratraining.jp',
        location: 'TOKYO, JP',
        founded: '2023',
        completedProjects: '85+',
        countriesServed: '9',
        designAwards: '10',
        aboutMeName: 'Sora Takahashi',
        aboutMeTitle: 'Technical Art Director',
        aboutMeImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
        aboutMeImage2: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80',
        aboutMeImage3: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
      }, null, 2);
    } else {
      preset = JSON.stringify({
        studioName: 'AETHER STUDIO',
        tagline: 'SWISS MINIMALISM • TOKYO PRECISION',
        aboutText: 'We reject generic frameworks. Each solution we develop is treated as a unique custom blueprint, hand-crafted using modern UI science and high-contrast typographic grids.',
        email: 'seyontovisode2@gmail.com',
        location: 'GENEVA, CH',
        founded: '2020',
        completedProjects: '140+',
        countriesServed: '18',
        designAwards: '12',
        aboutMeName: 'Seyon',
        aboutMeTitle: 'Principal Designer & Developer',
        aboutMeImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
        aboutMeImage2: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800',
        aboutMeImage3: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800'
      }, null, 2);
    }
    
    setImportText(preset);
  };

  const executeImport = () => {
    if (!importText.trim()) {
      setImportStatus('error');
      setFeedbackMsg('Content spectrum cannot be blank.');
      return;
    }

    const success = importProfileXMLorJSON(importText);
    if (success) {
      setImportStatus('success');
      setFeedbackMsg('Studio configurations imported successfully!');
      setTimeout(() => {
        setImportStatus('idle');
        setFeedbackMsg('');
      }, 3000);
    } else {
      setImportStatus('error');
      setFeedbackMsg('Formatting error: Please supply valid JSON parameters or key:value strings.');
      setTimeout(() => setImportStatus('idle'), 4000);
    }
  };

  const handleDismissAlert = (alertId: string) => {
    if (!analyticsData) return;
    const updatedAlerts = analyticsData.alerts.filter((a: any) => a.id !== alertId);
    const updated = { ...analyticsData, alerts: updatedAlerts };
    setAnalyticsData(updated);
    saveAnalytics(updated);
  };

  const handleMarkAllAlertsRead = () => {
    if (!analyticsData) return;
    const updatedAlerts = analyticsData.alerts.map((a: any) => ({ ...a, read: true }));
    const updated = { ...analyticsData, alerts: updatedAlerts };
    setAnalyticsData(updated);
    saveAnalytics(updated);
  };

  const handleSimulateVisitor = () => {
    const newVisitor = simulateMockVisitor();
    setFeedbackMsg(`Live simulated traffic: visitor from ${newVisitor.location} using ${newVisitor.browser}!`);
    setTimeout(() => setFeedbackMsg(''), 5050);
  };

  const handleResetAnalytics = () => {
    localStorage.removeItem('samstic_analytics_data');
    setAnalyticsData(loadAnalytics());
    setFeedbackMsg('Telemetry database re-initialized with standard baseline specs.');
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProjImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projDesc.trim()) {
      alert('Kindly configure title, category, and introductory description.');
      return;
    }

    // Default static image fallback if no file is uploaded
    const imgUrl = projImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgvVBIDOJQe12xDimzSo2chGwitoBk2KDfYA0qPtNjt9PtVlVT1lc3JRVcoQKER7HSSYthAWsO38B8pyaBLVuBBmE1nbS_5nLHcefl0M9khYLvtpRf4dmw_f41B2rQkhS13Kt5zIjVuAZPOMPrb0dYpx1rqaxPJhUTGUf4qKZrCd-S9vfRhHlEi__M7wx8bd8_P_BqzkOoiJZ46mwXcKajSPU7ZVFzIxpEvScBnF6KHIS-cmM7tmtigiv65pLBc-btSOXVraMyx_A_';

    addProject({
      title: projTitle.toUpperCase(),
      category: projCategory,
      description: projDesc,
      longDescription: projLongDesc || projDesc,
      imageSrc: imgUrl,
      tags: projTags ? projTags.split(',').map(t => t.trim()) : [projCategory, 'Branding'],
      link: projLink || 'https://example.com',
      year: projYear
    });

    // Reset fields
    setProjTitle('');
    setProjTags('');
    setProjLink('');
    setProjDesc('');
    setProjLongDesc('');
    setProjImage(null);
    setFeedbackMsg('Artwork uploaded to modern exhibition ledger.');
    setTimeout(() => setFeedbackMsg(''), 3000);
  };

  // Helper theme styling classes
  const isLight = theme === 'light';

  return (
    <>
      {/* Passcode Unlock Modal Door */}
      <AnimatePresence>
        {showPasscodeModal && (
          <>
            {/* Dark glass backdrop overlay */}
            <motion.div
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-xl z-50 flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className={`w-full max-w-sm border p-8 rounded-3xl shadow-3xl ${
                  isLight 
                    ? 'bg-white border-slate-200 text-slate-900' 
                    : 'bg-[#0c0c0e]/90 border-cyan-500/10 text-slate-100'
                }`}
                initial={{ scale: 0.95, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 15, opacity: 0 }}
                transition={{ type: 'spring', damping: 20 }}
              >
                <div className="text-center space-y-5">
                  <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-cyan-500/10 border border-cyan-400/30 text-cyan-400">
                    <Lock className="w-5 h-5 animate-pulse" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display font-black text-sm uppercase tracking-[0.16em]">
                      CREATIVE INTERLOCK
                    </h3>
                    <p className="text-[9px] font-mono tracking-wider text-slate-400 uppercase">
                      ENTER ACCESS TOKEN FOR DECRYPTION
                    </p>
                  </div>

                  <form onSubmit={handlePasscodeSubmit} className="space-y-4">
                    <div className="relative">
                      <input
                        type="password"
                        placeholder="ENTER PASSCODE"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        autoFocus
                        className={`w-full py-3 px-4 text-center font-mono text-xs rounded-xl border outline-none duration-300 transition-all ${
                          isLight 
                            ? 'bg-slate-100 border-slate-300 text-slate-800 focus:border-slate-800' 
                            : 'bg-slate-950/80 border-white/5 text-slate-100 focus:border-cyan-400/50 focus:shadow-[0_0_15px_rgba(0,229,255,0.1)]'
                        }`}
                      />
                    </div>

                    {passcodeError && (
                      <p className="text-[9px] font-mono font-bold text-red-400 uppercase tracking-wider animate-bounce">
                        {passcodeError}
                      </p>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setShowPasscodeModal(false);
                          setPasscode('');
                          setPasscodeError('');
                        }}
                        className={`py-2.5 rounded-full text-[9px] font-mono tracking-widest font-bold uppercase border transition-all cursor-pointer ${
                          isLight 
                            ? 'border-slate-300 hover:bg-slate-100 text-slate-600' 
                            : 'border-white/5 hover:bg-white/5 text-slate-400'
                        }`}
                      >
                        CANCEL
                      </button>
                      
                      <button
                        type="submit"
                        className={`py-2.5 rounded-full text-[9px] font-mono tracking-widest font-bold uppercase transition-all cursor-pointer ${
                          isLight 
                            ? 'bg-slate-900 text-white hover:bg-slate-800' 
                            : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                        }`}
                      >
                        DECRYPT
                      </button>
                    </div>
                  </form>

                  <p className="text-[8px] font-mono text-slate-500 leading-normal pt-2">
                    HINT: SYSTEM DESK AUTHORIZED OPERATOR SCREEN
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Absolute beautifully floating trigger button (visible only to authors) */}
      {isAuthorized && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsOpen(true)}
            className={`flex items-center gap-2 px-5 py-3 cursor-pointer select-none rounded-full font-bold shadow-2xl tracking-widest text-[10px] uppercase border transition-all duration-300 ${
              isLight 
                ? 'bg-slate-900 border-slate-800 text-slate-100 hover:bg-slate-800'
                : 'bg-white border-white/10 text-slate-900 hover:bg-slate-200'
            }`}
          >
            <Settings className={`w-3.5 h-3.5 ${isOpen ? 'animate-spin' : ''}`} />
            STUDIO DESK
          </button>
        </div>
      )}

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop filter overlay */}
            <motion.div
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-md z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Sidebar drawer container */}
            <motion.div
              className={`fixed top-0 right-0 bottom-0 w-full max-w-md md:max-w-lg z-50 flex flex-col justify-between shadow-3xl overflow-y-auto ${
                isLight 
                  ? 'bg-[#f8fafc] text-slate-900 border-l border-slate-200'
                  : 'bg-[#060b1a] text-slate-100 border-l border-white/5'
              }`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            >
              {/* Header section with brand customization and theme switch */}
              <div className={`p-6 border-b flex items-center justify-between ${
                isLight ? 'border-slate-200 bg-slate-100/50' : 'border-white/5 bg-slate-950/30'
              }`}>
                <div>
                  <h3 className="font-display font-black text-lg uppercase tracking-tight flex items-center gap-2">
                    <Database className="w-4 h-4 text-cyan-400" />
                    Creative Workspace
                  </h3>
                  <p className="text-[10px] font-mono tracking-wider text-slate-400">
                    PERSONALIZE STUDIO DESIGN ENVIRONMENT
                  </p>
                </div>
                
                <div className="flex gap-2">
                  {/* Theme Switcher Button */}
                  <button
                    onClick={toggleTheme}
                    className={`p-2.5 rounded-full border cursor-pointer transition-colors duration-300 ${
                      isLight 
                        ? 'border-slate-300 hover:border-slate-500 text-slate-800' 
                        : 'border-white/10 hover:border-cyan-400 text-slate-300'
                    }`}
                    title={isLight ? 'Activate Dark Mode' : 'Activate Light Theme'}
                  >
                    {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-cyan-400" />}
                  </button>

                  {/* Close Side Panel Button */}
                  <button
                    onClick={() => setIsOpen(false)}
                    className={`p-2.5 rounded-full border cursor-pointer transition-colors ${
                      isLight 
                        ? 'border-slate-300 hover:border-slate-500 text-slate-800' 
                        : 'border-white/10 hover:border-cyan-400 text-slate-300'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Central Tabbed Layout Nav */}
              <div className={`grid grid-cols-4 text-center border-b font-mono text-[8px] sm:text-[9px] font-bold tracking-widest ${
                isLight ? 'border-slate-200 bg-slate-50' : 'border-white/5 bg-slate-950/50'
              }`}>
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className={`py-3 uppercase border-r cursor-pointer transition-all ${
                    activeTab === 'profile' 
                      ? isLight ? 'bg-white text-slate-900 border-b-2 border-slate-900' : 'bg-slate-900 text-cyan-400 border-b-2 border-cyan-400' 
                      : 'text-slate-550 hover:text-slate-350'
                  } ${isLight ? 'border-slate-200' : 'border-white/5'}`}
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className={`py-3 uppercase border-r cursor-pointer transition-all ${
                    activeTab === 'projects'
                      ? isLight ? 'bg-white text-slate-900 border-b-2 border-slate-900' : 'bg-slate-900 text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-slate-550 hover:text-slate-350'
                  } ${isLight ? 'border-slate-200' : 'border-white/5'}`}
                >
                  Works
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('import')}
                  className={`py-3 uppercase border-r cursor-pointer transition-all ${
                    activeTab === 'import'
                      ? isLight ? 'bg-white text-slate-900 border-b-2 border-slate-900' : 'bg-slate-900 text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-slate-550 hover:text-slate-350'
                  } ${isLight ? 'border-slate-200' : 'border-white/5'}`}
                >
                  Import
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('admin_dashboard')}
                  className={`py-3 uppercase cursor-pointer transition-all ${
                    activeTab === 'admin_dashboard'
                      ? isLight ? 'bg-white text-emerald-650 border-b-2 border-slate-900' : 'bg-slate-900 text-emerald-400 border-b-2 border-emerald-400'
                      : 'text-slate-550 hover:text-slate-350'
                  }`}
                >
                  Admin ⚡
                </button>
              </div>

              {/* Dynamic Tab Workspace Window */}
              <div className="flex-1 p-6 overflow-y-auto space-y-6">
                
                {feedbackMsg && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3.5 rounded-xl text-center text-xs font-bold leading-relaxed flex items-center justify-center gap-2 ${
                      isLight ? 'bg-cyan-50 border border-cyan-200 text-cyan-800' : 'bg-cyan-950/50 border border-cyan-800/40 text-cyan-400'
                    }`}
                  >
                    <Info className="w-4 h-4" />
                    {feedbackMsg}
                  </motion.div>
                )}

                {/* TAB 1: Profile Customizer form */}
                {activeTab === 'profile' && draftProfile && (
                  <form onSubmit={handleProfileSave} className="space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Studio Name</label>
                      <input
                        type="text"
                        value={draftProfile.studioName}
                        onChange={(e) => setDraftProfile(prev => prev ? { ...prev, studioName: e.target.value } : null)}
                        className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                          isLight 
                            ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                            : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Slogan Tagline</label>
                      <input
                        type="text"
                        value={draftProfile.tagline}
                        onChange={(e) => setDraftProfile(prev => prev ? { ...prev, tagline: e.target.value } : null)}
                        className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                          isLight 
                            ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                            : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Base Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-3 w-3.5 h-3.5 text-slate-400" />
                        <input
                          type="text"
                          value={draftProfile.location}
                          onChange={(e) => setDraftProfile(prev => prev ? { ...prev, location: e.target.value } : null)}
                          className={`w-full py-2.5 pl-10 pr-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Redirect Contact Email *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-slate-400" />
                        <input
                          type="email"
                          value={draftProfile.email}
                          onChange={(e) => setDraftProfile(prev => prev ? { ...prev, email: e.target.value } : null)}
                          required
                          className={`w-full py-2.5 pl-10 pr-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>
                      <span className="text-[8px] text-slate-400 leading-relaxed max-w-[95%]">
                        * All portfolio contact points and "LET'S TALK" redirects will route directly to this custom mailbox address.
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Leader / Name</label>
                        <input
                          type="text"
                          value={draftProfile.aboutMeName}
                          onChange={(e) => setDraftProfile(prev => prev ? { ...prev, aboutMeName: e.target.value } : null)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>
                      
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Professional Title</label>
                        <input
                          type="text"
                          value={draftProfile.aboutMeTitle}
                          onChange={(e) => setDraftProfile(prev => prev ? { ...prev, aboutMeTitle: e.target.value } : null)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Symmetrical Grid for Stats Editing */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Established Year</label>
                        <input
                          type="text"
                          value={draftProfile.founded}
                          onChange={(e) => setDraftProfile(prev => prev ? { ...prev, founded: e.target.value } : null)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>
                      
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Completed Projects</label>
                        <input
                          type="text"
                          value={draftProfile.completedProjects}
                          onChange={(e) => setDraftProfile(prev => prev ? { ...prev, completedProjects: e.target.value } : null)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Countries Served</label>
                        <input
                          type="text"
                          value={draftProfile.countriesServed}
                          onChange={(e) => setDraftProfile(prev => prev ? { ...prev, countriesServed: e.target.value } : null)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>
                      
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Design Awards</label>
                        <input
                          type="text"
                          value={draftProfile.designAwards}
                          onChange={(e) => setDraftProfile(prev => prev ? { ...prev, designAwards: e.target.value } : null)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Profile Visual Asset Manager - UPLOAD ZONE */}
                    <div className="space-y-4 pt-1">
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">
                        Visual Assets & Gallery Upload
                      </span>

                      {/* Visual Asset 1: Studio Avatar */}
                      <div className={`p-4 rounded-xl border ${
                        isLight ? 'bg-white border-slate-200' : 'bg-slate-950/20 border-white/5'
                      }`}>
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-900/20 border border-white/5 flex-shrink-0">
                            {draftProfile.aboutMeImage ? (
                              <img src={draftProfile.aboutMeImage} alt="Avatar" className="w-full h-full object-contain bg-slate-900/10 dark:bg-black/30" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-500 text-[10px]">NO IMG</div>
                            )}
                          </div>
                          <div className="flex-1 space-y-2">
                            <label className="text-[8px] uppercase tracking-wider text-slate-400 font-bold block">1. STUDIO AVATAR / PORTRAIT</label>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => fileInputRef1.current?.click()}
                                className={`px-2.5 py-1.5 rounded-lg font-mono text-[9px] font-bold tracking-wider uppercase transition-all duration-300 border flex items-center gap-1.5 cursor-pointer ${
                                  isLight 
                                    ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800' 
                                    : 'bg-white/5 hover:bg-white/10 border-white/5 text-cyan-400'
                                }`}
                              >
                                <Upload className="w-3 h-3" />
                                Click to Upload
                              </button>
                              <input
                                type="file"
                                ref={fileInputRef1}
                                onChange={handleProfileImageUpload1}
                                accept="image/*"
                                className="hidden"
                              />
                            </div>
                            <input
                              type="text"
                              value={draftProfile.aboutMeImage}
                              onChange={(e) => setDraftProfile(prev => prev ? { ...prev, aboutMeImage: e.target.value } : null)}
                              placeholder="Or specify raw URL link"
                              className={`w-full py-1.5 px-3 text-[10px] rounded-lg border outline-none duration-300 ${
                                isLight 
                                  ? 'bg-slate-50 border-slate-250 text-slate-800 focus:border-slate-800' 
                                  : 'bg-slate-950/40 border-white/5 text-slate-300 focus:border-cyan-400'
                              }`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Visual Asset 2: Workspace Focus (Hero) */}
                      <div className={`p-4 rounded-xl border ${
                        isLight ? 'bg-white border-slate-200' : 'bg-slate-950/20 border-white/5'
                      }`}>
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-900/20 border border-white/5 flex-shrink-0">
                            {draftProfile.aboutMeImage2 ? (
                              <img src={draftProfile.aboutMeImage2} alt="Workspace Focus" className="w-full h-full object-contain bg-slate-900/10 dark:bg-black/30" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-500 text-[10px]">NO IMG</div>
                            )}
                          </div>
                          <div className="flex-1 space-y-2">
                            <label className="text-[8px] uppercase tracking-wider text-slate-400 font-bold block">2. WORKSPACE HERO DETAIL</label>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => fileInputRef2.current?.click()}
                                className={`px-2.5 py-1.5 rounded-lg font-mono text-[9px] font-bold tracking-wider uppercase transition-all duration-300 border flex items-center gap-1.5 cursor-pointer ${
                                  isLight 
                                    ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800' 
                                    : 'bg-white/5 hover:bg-white/10 border-white/5 text-cyan-400'
                                }`}
                              >
                                <Upload className="w-3 h-3" />
                                Click to Upload
                              </button>
                              <input
                                type="file"
                                ref={fileInputRef2}
                                onChange={handleProfileImageUpload2}
                                accept="image/*"
                                className="hidden"
                              />
                            </div>
                            <input
                              type="text"
                              value={draftProfile.aboutMeImage2}
                              onChange={(e) => setDraftProfile(prev => prev ? { ...prev, aboutMeImage2: e.target.value } : null)}
                              placeholder="Or specify raw URL link"
                              className={`w-full py-1.5 px-3 text-[10px] rounded-lg border outline-none duration-300 ${
                                isLight 
                                  ? 'bg-slate-50 border-slate-250 text-slate-800 focus:border-slate-800' 
                                  : 'bg-slate-950/40 border-white/5 text-slate-300 focus:border-cyan-400'
                              }`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Visual Asset 3: Precision Detail Workspace (Inquiry) */}
                      <div className={`p-4 rounded-xl border ${
                        isLight ? 'bg-white border-slate-200' : 'bg-slate-950/20 border-white/5'
                      }`}>
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-900/20 border border-white/5 flex-shrink-0">
                            {draftProfile.aboutMeImage3 ? (
                              <img src={draftProfile.aboutMeImage3} alt="Inquiry Detail" className="w-full h-full object-contain bg-slate-900/10 dark:bg-black/30" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-500 text-[10px]">NO IMG</div>
                            )}
                          </div>
                          <div className="flex-1 space-y-2">
                            <label className="text-[8px] uppercase tracking-wider text-slate-400 font-bold block">3. PRECISION DETAIL FOCUS</label>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => fileInputRef3.current?.click()}
                                className={`px-2.5 py-1.5 rounded-lg font-mono text-[9px] font-bold tracking-wider uppercase transition-all duration-300 border flex items-center gap-1.5 cursor-pointer ${
                                  isLight 
                                    ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800' 
                                    : 'bg-white/5 hover:bg-white/10 border-white/5 text-cyan-400'
                                }`}
                              >
                                <Upload className="w-3 h-3" />
                                Click to Upload
                              </button>
                              <input
                                type="file"
                                ref={fileInputRef3}
                                onChange={handleProfileImageUpload3}
                                accept="image/*"
                                className="hidden"
                              />
                            </div>
                            <input
                              type="text"
                              value={draftProfile.aboutMeImage3}
                              onChange={(e) => setDraftProfile(prev => prev ? { ...prev, aboutMeImage3: e.target.value } : null)}
                              placeholder="Or specify raw URL link"
                              className={`w-full py-1.5 px-3 text-[10px] rounded-lg border outline-none duration-300 ${
                                isLight 
                                  ? 'bg-slate-50 border-slate-250 text-slate-800 focus:border-slate-800' 
                                  : 'bg-slate-950/40 border-white/5 text-slate-300 focus:border-cyan-400'
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">About Speech Description</label>
                      <textarea
                        value={draftProfile.aboutText}
                        onChange={(e) => setDraftProfile(prev => prev ? { ...prev, aboutText: e.target.value } : null)}
                        rows={3}
                        className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 resize-none ${
                          isLight 
                            ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                            : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-3.5 mt-2 rounded-full cursor-pointer font-bold text-[10px] tracking-widest uppercase text-center transition-all ${
                        isLight 
                          ? 'bg-slate-900 text-slate-100 hover:bg-slate-800 shadow-md' 
                          : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]'
                      }`}
                    >
                      SAVE PROFILE SETTINGS
                    </button>
                  </form>
                )}

                {/* TAB 2: Upload new custom works form */}
                {activeTab === 'projects' && (
                  <div className="space-y-6">
                    <form onSubmit={handleAddProject} className="space-y-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Project / Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. SEYON LOGISTICS CORP"
                          value={projTitle}
                          onChange={(e) => setProjTitle(e.target.value)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Category</label>
                          <select
                            value={projCategory}
                            onChange={(e) => setProjCategory(e.target.value as any)}
                            className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none cursor-pointer duration-300 ${
                              isLight 
                                ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                                : 'bg-slate-900 border-white/5 text-slate-200 focus:border-cyan-400'
                            }`}
                          >
                            <option value="Web Development">Web Development</option>
                            <option value="Full-Stack Apps">Full-Stack Apps</option>
                            <option value="AI & Automation">AI & Automation</option>
                            <option value="UI/UX">UI/UX</option>
                          </select>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Creation Year</label>
                          <input
                            type="text"
                            required
                            value={projYear}
                            onChange={(e) => setProjYear(e.target.value)}
                            className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                              isLight 
                                ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                                : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Functional Website Link</label>
                        <div className="relative">
                          <LinkIcon className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-slate-400" />
                          <input
                            type="url"
                            placeholder="https://seyon-project.com"
                            value={projLink}
                            onChange={(e) => setProjLink(e.target.value)}
                            className={`w-full py-2.5 pl-10 pr-4 text-xs rounded-xl border outline-none duration-300 ${
                              isLight 
                                ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                                : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Tags (Comma-separated)</label>
                        <input
                          type="text"
                          placeholder="e.g. NextJS, WebGL, Creative, UI Integration"
                          value={projTags}
                          onChange={(e) => setProjTags(e.target.value)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>

                      {/* Little Description */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Intro Description (Short at first)</label>
                        <input
                          type="text"
                          required
                          placeholder="Short one-line review shown directly on grid list."
                          value={projDesc}
                          onChange={(e) => setProjDesc(e.target.value)}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>

                      {/* Luxurious Long Description (when clicked) */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Detailed Specifications (More when clicked)</label>
                        <textarea
                          placeholder="Write detailed specifications regarding development parameters, WebGL integrations, or artistic frameworks..."
                          value={projLongDesc}
                          onChange={(e) => setProjLongDesc(e.target.value)}
                          rows={3}
                          className={`w-full py-2.5 px-4 text-xs rounded-xl border outline-none resize-none duration-300 ${
                            isLight 
                              ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                              : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                          }`}
                        />
                      </div>

                      {/* File Import Image / Drop Upload Box */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Physical Artwork Visual (Uploadable Work)</label>
                        <div 
                          onClick={() => fileInputRef.current?.click()}
                          className={`border-2 border-dashed py-6 px-4 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${
                            projImage 
                              ? 'border-cyan-500/50 bg-[#00e5ff]/5' 
                              : isLight 
                                ? 'border-slate-300 hover:border-slate-800 bg-white/50' 
                                : 'border-white/10 hover:border-cyan-400 bg-slate-900/40'
                          }`}
                        >
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            accept="image/*"
                            className="hidden"
                          />
                          {projImage ? (
                            <div className="text-center">
                              <img
                                src={projImage}
                                alt="Pre-render mockup preview"
                                className="w-20 h-14 object-contain bg-slate-900/10 dark:bg-black/30 rounded-md mx-auto mb-2 border border-cyan-400/30"
                              />
                              <p className="text-[9px] text-cyan-400 font-mono tracking-widest uppercase">IMAGE ACQUIRED ✓</p>
                              <p className="text-[8px] text-slate-400 select-none">Click box again to alter visual source file</p>
                            </div>
                          ) : (
                            <div className="text-center select-none">
                              <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                              <p className="text-[9px] text-slate-400 font-mono tracking-widest uppercase">DRAG & DROP OR EXPLORE FILE</p>
                              <p className="text-[8px] text-slate-500 mt-1">Accepts standard PNG, JPG, or SVG vectors</p>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className={`w-full py-3.5 mt-2 rounded-full cursor-pointer font-bold text-[10px] tracking-widest uppercase text-center transition-all ${
                          isLight 
                            ? 'bg-slate-900 text-slate-100 hover:bg-slate-800 shadow-md' 
                            : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]'
                        }`}
                      >
                        PUBLISH EXHIBIT PIECE
                      </button>
                    </form>

                    {/* Manage previously uploaded works */}
                    <div className="border-t border-white/5 pt-4">
                      <h4 className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                        CURRENT LEDGER ({projects.length} WORKS ENROLLED)
                      </h4>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {projects.map(p => (
                          <div 
                            key={p.id}
                            className={`flex items-center justify-between p-2.5 rounded-xl border text-[10px] ${
                              isLight ? 'bg-white border-slate-200' : 'bg-slate-950/40 border-white/5'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <img src={p.imageSrc} className="w-8 h-8 object-contain bg-slate-900/10 dark:bg-black/30 rounded-md border border-white/10" />
                              <div>
                                <h5 className={`font-bold uppercase ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>{p.title}</h5>
                                <p className="text-[8px] text-slate-500 font-mono">{p.category} // {p.year}</p>
                              </div>
                            </div>
                            
                            <button 
                              onClick={() => deleteUploadedProject(p.id)}
                              className="p-1 px-2 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-md transition-colors font-mono text-[8px]"
                              title="Delete project"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: Advanced XML/JSON Profile Importer */}
                {activeTab === 'import' && (
                  <div className="space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                          <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                          RAW PROFILE DATA
                        </label>
                        <span className="text-[8px] font-mono text-slate-400">SUPPORTED: XML • JSON • KEY:VALUE</span>
                      </div>
                      
                      {/* Presets to quickly import beautiful structures */}
                      <div className="grid grid-cols-3 gap-2 pb-2">
                        <button
                          type="button"
                          onClick={() => handleImportPreset('seyon')}
                          className={`py-1.5 px-2.5 rounded-full text-[8px] font-mono font-bold tracking-wider text-center cursor-pointer border transition-colors ${
                            isLight ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700' : 'bg-slate-900 border-white/5 hover:bg-slate-850 text-slate-300'
                          }`}
                        >
                          LOAD SEYON
                        </button>
                        <button
                          type="button"
                          onClick={() => handleImportPreset('tokyo')}
                          className={`py-1.5 px-2.5 rounded-full text-[8px] font-mono font-bold tracking-wider text-center cursor-pointer border transition-colors ${
                            isLight ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700' : 'bg-slate-900 border-white/5 hover:bg-slate-850 text-slate-300'
                          }`}
                        >
                          LOAD TOKYO
                        </button>
                        <button
                          type="button"
                          onClick={() => handleImportPreset('reset')}
                          className={`py-1.5 px-2.5 rounded-full text-[8px] font-mono font-bold tracking-wider text-center cursor-pointer border transition-colors ${
                            isLight ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700' : 'bg-slate-900 border-white/5 hover:bg-slate-850 text-slate-300'
                          }`}
                        >
                          LOAD AETHER
                        </button>
                      </div>

                      <textarea
                        value={importText}
                        onChange={(e) => setImportText(e.target.value)}
                        placeholder="Paste JSON database object or key:value specifications here to simulate profile importing..."
                        rows={10}
                        className={`w-full py-2.5 px-3.5 text-xs font-mono rounded-xl border outline-none duration-300 resize-y ${
                          isLight 
                            ? 'bg-white border-slate-300 text-slate-800 focus:border-slate-900' 
                            : 'bg-slate-900/40 border-white/5 text-slate-200 focus:border-cyan-400'
                        }`}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={executeImport}
                      className={`w-full py-3.5 mt-2 rounded-full cursor-pointer font-bold text-[10px] tracking-widest uppercase text-center transition-all ${
                        isLight 
                          ? 'bg-slate-900 text-slate-100 hover:bg-slate-800' 
                          : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                      }`}
                    >
                      EXECUTE PROFILE PARSE & IMPORT
                    </button>
                    
                    <div className={`p-4 rounded-xl border flex gap-3 text-xs leading-relaxed ${
                      isLight ? 'bg-slate-100 border-slate-200' : 'bg-slate-950/20 border-white/5'
                    }`}>
                      <Info className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <div className="text-[10px] font-mono text-slate-400 space-y-1">
                        <p className="font-bold text-slate-300">IMPORT INSTRUCTIONS:</p>
                        <p>1. Copy any custom profile configuration formatted in JSON (keys: studioName, email, biological layout specs).</p>
                        <p>2. Paste or click any of the 3 presets above to test the interactive parser instantly.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: Fully Functional Admin Telemetry Dashboard */}
                {activeTab === 'admin_dashboard' && analyticsData && (
                  <div className="space-y-6">
                    
                    {/* Header Controls */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-[10px] font-mono tracking-widest text-slate-450 font-bold uppercase">
                          OPERATIONS TELEMETRY
                        </h4>
                        <p className="text-[8px] font-mono text-cyan-400">REAL-TIME DATA DISPATCH HUB</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={handleSimulateVisitor}
                          className="px-3 py-1.5 rounded-full text-[9px] font-mono font-bold uppercase bg-emerald-600/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-650 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 animate-pulse"
                        >
                          <Flame className="w-3 h-3 text-emerald-400 group-hover:text-white" />
                          Simulate View
                        </button>
                        <button
                          type="button"
                          onClick={handleResetAnalytics}
                          className="px-3 py-1.5 rounded-full text-[9px] font-mono font-bold uppercase bg-slate-900/40 border border-white/5 text-slate-450 hover:text-red-400 hover:border-red-500/20 transition-all cursor-pointer flex items-center gap-1.5"
                          title="Reset Telemetry Data"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Reset
                        </button>
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 gap-3.5">
                      {/* Metric 1 */}
                      <div className={`p-4 rounded-xl border relative overflow-hidden ${
                        isLight ? 'bg-white border-slate-200' : 'bg-slate-950/40 border-white/5'
                      }`}>
                        <div className="flex justify-between items-start">
                          <span className="text-[8px] font-mono font-bold text-slate-450 uppercase tracking-widest">Page Views</span>
                          <Eye className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div className="mt-2.5">
                          <span className={`text-2xl font-black font-display ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>
                            {analyticsData.totalViews}
                          </span>
                          <span className="text-[8px] font-mono text-emerald-450 block mt-0.5 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3 text-emerald-400" /> +14.2% today
                          </span>
                        </div>
                      </div>

                      {/* Metric 2 */}
                      <div className={`p-4 rounded-xl border relative overflow-hidden ${
                        isLight ? 'bg-white border-slate-200' : 'bg-slate-950/40 border-white/5'
                      }`}>
                        <div className="flex justify-between items-start">
                          <span className="text-[8px] font-mono font-bold text-slate-450 uppercase tracking-widest">Unique Visitors</span>
                          <Users className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div className="mt-2.5">
                          <span className={`text-2xl font-black font-display ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>
                            {analyticsData.uniqueVisitors}
                          </span>
                          <span className="text-[8px] font-mono text-slate-500 block mt-0.5">
                            Standard engagement
                          </span>
                        </div>
                      </div>

                      {/* Metric 3 */}
                      <div className={`p-4 rounded-xl border relative overflow-hidden ${
                        isLight ? 'bg-white border-slate-200' : 'bg-slate-950/40 border-white/5'
                      }`}>
                        <div className="flex justify-between items-start">
                          <span className="text-[8px] font-mono font-bold text-slate-450 uppercase tracking-widest">Active Leads</span>
                          <Inbox className="w-4 h-4 text-purple-400" />
                        </div>
                        <div className="mt-2.5">
                          <span className={`text-2xl font-black font-display ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>
                            {analyticsData.alerts.filter((a: any) => a.type === 'inquiry').length}
                          </span>
                          <span className="text-[8px] font-mono text-cyan-400 block mt-0.5">
                            Form briefs
                          </span>
                        </div>
                      </div>

                      {/* Metric 4 */}
                      <div className={`p-4 rounded-xl border relative overflow-hidden ${
                        isLight ? 'bg-white border-slate-200' : 'bg-slate-950/40 border-white/5'
                      }`}>
                        <div className="flex justify-between items-start">
                          <span className="text-[8px] font-mono font-bold text-slate-450 uppercase tracking-widest">Bounce Rate</span>
                          <Activity className="w-4 h-4 text-rose-400" />
                        </div>
                        <div className="mt-2.5">
                          <span className={`text-2xl font-black font-display ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>
                            {analyticsData.bounceRate}%
                          </span>
                          <span className="text-[8px] font-mono text-slate-500 block mt-0.5">
                            Avg: {analyticsData.avgDuration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Highly-Stylized SVG Traffic Chart */}
                    <div className={`p-4 rounded-xl border ${
                      isLight ? 'bg-slate-100/50 border-slate-200' : 'bg-slate-950/30 border-white/5'
                    }`}>
                      <span className="text-[8px] font-mono font-bold text-slate-450 uppercase tracking-widest block mb-4">
                        7-DAY TRAFFIC SPECTRUM
                      </span>
                      <div className="h-28 w-full flex items-end justify-between gap-1 px-1 pt-4 relative">
                        {(() => {
                          const stats = analyticsData.dailyStats || [];
                          const maxViews = Math.max(...stats.map((s: any) => s.views), 1);
                          return stats.map((day: any, idx: number) => {
                            const percentHeight = (day.views / maxViews) * 100;
                            const percentVisitorHeight = (day.visitors / maxViews) * 100;
                            return (
                              <div key={day.date} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                                {/* Tooltip on Hover */}
                                <div className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[8px] font-mono rounded p-1.5 pointer-events-none z-10 w-24 text-center shadow-lg border border-white/10">
                                  <p className="font-bold border-b border-white/5 pb-0.5 mb-0.5 text-cyan-400">{day.date}</p>
                                  <p>Views: {day.views}</p>
                                  <p>Users: {day.visitors}</p>
                                  {day.inquiries > 0 && <p className="text-emerald-400">Leads: {day.inquiries}</p>}
                                </div>

                                {/* Stacked double bars */}
                                <div className="w-full relative h-full flex items-end justify-center gap-0.5">
                                  <div 
                                    style={{ height: `${percentHeight}%` }} 
                                    className="w-2 rounded-t-sm bg-gradient-to-t from-cyan-600 to-cyan-400/80 transition-all duration-1000 group-hover:from-cyan-500 group-hover:to-cyan-300"
                                  />
                                  <div 
                                    style={{ height: `${percentVisitorHeight}%` }} 
                                    className="w-1 rounded-t-xs bg-emerald-500/70 transition-all duration-1000 group-hover:bg-emerald-400"
                                  />
                                </div>

                                <span className="text-[7px] font-mono font-bold text-slate-500 mt-2 select-none">
                                  {day.date.split(' ')[1]}
                                </span>
                              </div>
                            );
                          });
                        })()}
                      </div>
                    </div>

                    {/* Alerts & Notifications Hub */}
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] font-mono font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                          <Bell className="w-3.5 h-3.5 text-rose-400 animate-bounce" />
                          ALERTS & NOTIFICATIONS
                        </span>
                        {analyticsData.alerts.some((a: any) => !a.read) && (
                          <button
                            type="button"
                            onClick={handleMarkAllAlertsRead}
                            className="text-[8px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>

                      <div className="max-h-48 overflow-y-auto space-y-2 pr-1.5">
                        {analyticsData.alerts.length === 0 ? (
                          <div className={`p-4 rounded-xl border text-center text-[9px] font-mono text-slate-500 ${
                            isLight ? 'bg-white border-slate-200' : 'bg-slate-950/20 border-white/5'
                          }`}>
                            No active alerts or notifications.
                          </div>
                        ) : (
                          analyticsData.alerts.map((alert: any) => (
                            <div 
                              key={alert.id} 
                              className={`p-3 rounded-xl border flex items-start gap-2.5 transition-all relative group ${
                                alert.read 
                                  ? isLight ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-slate-950/10 border-white/5 opacity-50'
                                  : isLight ? 'bg-white border-slate-300 shadow-sm' : 'bg-slate-900/60 border-cyan-500/20'
                              }`}
                            >
                              <div className="mt-0.5">
                                {alert.type === 'inquiry' && <Mail className="w-3.5 h-3.5 text-emerald-400" />}
                                {alert.type === 'security' && <ShieldAlert className="w-3.5 h-3.5 text-amber-400 animate-pulse" />}
                                {alert.type === 'system' && <Database className="w-3.5 h-3.5 text-cyan-400" />}
                                {alert.type === 'interaction' && <Activity className="w-3.5 h-3.5 text-purple-400" />}
                              </div>

                              <div className="flex-1 space-y-0.5">
                                <div className="flex items-center justify-between">
                                  <h5 className={`text-[10px] font-bold ${isLight ? 'text-slate-800' : 'text-slate-200'} uppercase font-mono tracking-tight`}>
                                    {alert.title}
                                  </h5>
                                  <span className="text-[7px] font-mono text-slate-550">
                                    {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </span>
                                </div>
                                <p className="text-[9px] text-slate-400 font-mono leading-relaxed select-text">
                                  {alert.message}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleDismissAlert(alert.id)}
                                className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-all cursor-pointer"
                                title="Dismiss Alert"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Viewer Details (Live Logs) */}
                    <div className="space-y-3.5">
                      <span className="text-[8px] font-mono font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-cyan-400" />
                        RECENT VISITORS LOG
                      </span>

                      <div className="max-h-60 overflow-y-auto border border-white/5 rounded-xl divide-y divide-white/5 select-text">
                        {analyticsData.visitorLogs.map((log: any) => (
                          <div 
                            key={log.id} 
                            className={`p-3 text-[9px] font-mono flex flex-col gap-1 transition-colors duration-300 ${
                              isLight ? 'bg-white hover:bg-slate-50' : 'bg-slate-900/30 hover:bg-slate-950/50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                                {log.device === 'Desktop' && <Monitor className="w-3 h-3 text-cyan-450" />}
                                {log.device === 'Mobile' && <Smartphone className="w-3 h-3 text-cyan-450" />}
                                {log.device === 'Tablet' && <Tablet className="w-3 h-3 text-cyan-450" />}
                                {log.location}
                              </span>
                              <span className="text-slate-550">
                                {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-1 text-slate-400 text-[8px] pl-4">
                              <div><span className="text-slate-600">ACTION:</span> <span className="text-slate-300 font-bold">{log.action}</span></div>
                              <div><span className="text-slate-600">CLIENT:</span> {log.browser} // {log.os}</div>
                              <div><span className="text-slate-600">LOCATION:</span> {log.pageSection.toUpperCase()} SCREEN</div>
                              <div><span className="text-slate-600">REFERRAL:</span> {log.referrer}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* FAQ & Testimonials Manager Section */}
                    <div className="pt-6 border-t border-dashed border-slate-200/30 dark:border-white/5 space-y-6">
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-mono tracking-widest text-slate-400 font-bold uppercase">
                          STUDIO CONTENT DATABASES
                        </h4>
                        <p className="text-[8px] font-mono text-cyan-400">MANAGE FAQS & TESTIMONIALS DIRECTLY</p>
                      </div>

                      {/* FAQ EDITOR */}
                      <div className={`p-4 rounded-xl border ${isLight ? 'bg-white border-slate-200' : 'bg-slate-950/20 border-white/5'} space-y-4`}>
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono font-bold text-slate-350 uppercase tracking-widest">
                            FAQ DATABASE
                          </span>
                          <span className="text-[8px] font-mono text-cyan-400 font-bold">{faqItems.length} ITEMS</span>
                        </div>

                        {/* List of current FAQs */}
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-1.5">
                          {faqItems.length === 0 ? (
                            <p className="text-[8px] font-mono text-slate-500 text-center py-2">No FAQ items found.</p>
                          ) : (
                            faqItems.map(faq => (
                              <div key={faq.id} className={`p-2.5 rounded-lg border flex items-start justify-between gap-4 ${
                                isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/40 border-white/5'
                              }`}>
                                <div className="space-y-1">
                                  <h5 className={`text-[10px] font-bold font-mono ${isLight ? 'text-slate-800' : 'text-slate-250'}`}>Q: {faq.question}</h5>
                                  <p className="text-[9px] text-slate-400 font-mono leading-normal">A: {faq.answer}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteFAQItem(faq.id);
                                    triggerAdminAlert('system', 'FAQ Removed', `Removed FAQ question: "${faq.question}"`, 'low');
                                  }}
                                  className="text-[8px] font-mono font-black text-red-400 hover:text-red-300 transition-colors uppercase border border-red-500/10 px-2 py-1 rounded hover:bg-red-500/10 cursor-pointer flex-shrink-0"
                                >
                                  Delete
                                </button>
                              </div>
                            ))
                          )}
                        </div>

                        {/* Add FAQ Form */}
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) {
                            setFaqFormError('Both fields are required');
                            setTimeout(() => setFaqFormError(''), 3000);
                            return;
                          }
                          addFAQItem({ question: newFaqQuestion.trim(), answer: newFaqAnswer.trim() });
                          triggerAdminAlert('system', 'FAQ Added', `Added FAQ question: "${newFaqQuestion.trim()}"`, 'low');
                          setNewFaqQuestion('');
                          setNewFaqAnswer('');
                          setFaqFormError('');
                        }} className="space-y-3 pt-3 border-t border-dashed border-white/5">
                          <span className="text-[8px] font-mono text-slate-500 font-bold uppercase tracking-wider block">Add New FAQ</span>
                          <input
                            type="text"
                            placeholder="FAQ QUESTION"
                            value={newFaqQuestion}
                            onChange={(e) => setNewFaqQuestion(e.target.value)}
                            className={`w-full p-2.5 rounded-lg border font-mono text-[9px] outline-none text-slate-100 focus:border-cyan-400/50 ${
                              isLight ? 'bg-slate-100 border-slate-350 text-slate-900 focus:bg-white' : 'bg-slate-900/60 border-white/5 text-slate-100'
                            }`}
                          />
                          <textarea
                            placeholder="FAQ ANSWER"
                            rows={2}
                            value={newFaqAnswer}
                            onChange={(e) => setNewFaqAnswer(e.target.value)}
                            className={`w-full p-2.5 rounded-lg border font-mono text-[9px] outline-none text-slate-100 focus:border-cyan-400/50 ${
                              isLight ? 'bg-slate-100 border-slate-350 text-slate-900 focus:bg-white' : 'bg-slate-900/60 border-white/5 text-slate-100'
                            }`}
                          />
                          {faqFormError && (
                            <p className="text-[8px] font-mono text-red-400 font-bold uppercase">{faqFormError}</p>
                          )}
                          <button
                            type="submit"
                            className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-[9px] font-black uppercase tracking-widest rounded-lg cursor-pointer transition-colors"
                          >
                            + Add FAQ to database
                          </button>
                        </form>
                      </div>

                      {/* TESTIMONIALS EDITOR */}
                      <div className={`p-4 rounded-xl border ${isLight ? 'bg-white border-slate-200' : 'bg-slate-950/20 border-white/5'} space-y-4`}>
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono font-bold text-slate-350 uppercase tracking-widest">
                            TESTIMONIALS DATABASE
                          </span>
                          <span className="text-[8px] font-mono text-cyan-400 font-bold">{testimonials.length} ITEMS</span>
                        </div>

                        {/* List of current Testimonials */}
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-1.5">
                          {testimonials.length === 0 ? (
                            <p className="text-[8px] font-mono text-slate-500 text-center py-2">No testimonials found.</p>
                          ) : (
                            testimonials.map(test => (
                              <div key={test.id} className={`p-2.5 rounded-lg border flex items-start justify-between gap-4 ${
                                isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/40 border-white/5'
                              }`}>
                                <div className="space-y-1">
                                  <h5 className={`text-[10px] font-bold font-mono ${isLight ? 'text-slate-800' : 'text-slate-250'}`}>{test.name}</h5>
                                  <p className="text-[8px] text-cyan-400/85 font-mono">{test.role}, {test.company}</p>
                                  <p className="text-[9px] text-slate-400 font-mono leading-normal italic">"{test.content}"</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteTestimonial(test.id);
                                    triggerAdminAlert('system', 'Testimonial Removed', `Removed testimonial from: "${test.name}"`, 'low');
                                  }}
                                  className="text-[8px] font-mono font-black text-red-400 hover:text-red-300 transition-colors uppercase border border-red-500/10 px-2 py-1 rounded hover:bg-red-500/10 cursor-pointer flex-shrink-0"
                                >
                                  Delete
                                </button>
                              </div>
                            ))
                          )}
                        </div>

                        {/* Add Testimonial Form */}
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          if (!newTestName.trim() || !newTestRole.trim() || !newTestCompany.trim() || !newTestContent.trim()) {
                            setTestFormError('All fields are required');
                            setTimeout(() => setTestFormError(''), 3000);
                            return;
                          }
                          addTestimonial({
                            name: newTestName.trim(),
                            role: newTestRole.trim(),
                            company: newTestCompany.trim(),
                            content: newTestContent.trim(),
                            rating: newTestRating
                          });
                          triggerAdminAlert('system', 'Testimonial Added', `Added testimonial from: "${newTestName.trim()} (${newTestCompany.trim()})"`, 'low');
                          setNewTestName('');
                          setNewTestRole('');
                          setNewTestCompany('');
                          setNewTestContent('');
                          setNewTestRating(5);
                          setTestFormError('');
                        }} className="space-y-3 pt-3 border-t border-dashed border-white/5">
                          <span className="text-[8px] font-mono text-slate-500 font-bold uppercase tracking-wider block">Add New Testimonial</span>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="CLIENT NAME"
                              value={newTestName}
                              onChange={(e) => setNewTestName(e.target.value)}
                              className={`w-full p-2.5 rounded-lg border font-mono text-[9px] outline-none focus:border-cyan-400/50 ${
                                isLight ? 'bg-slate-100 border-slate-350 text-slate-900 focus:bg-white' : 'bg-slate-900/60 border-white/5 text-slate-100'
                              }`}
                            />
                            <input
                              type="text"
                              placeholder="CLIENT ROLE"
                              value={newTestRole}
                              onChange={(e) => setNewTestRole(e.target.value)}
                              className={`w-full p-2.5 rounded-lg border font-mono text-[9px] outline-none focus:border-cyan-400/50 ${
                                isLight ? 'bg-slate-100 border-slate-350 text-slate-900 focus:bg-white' : 'bg-slate-900/60 border-white/5 text-slate-100'
                              }`}
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="CLIENT COMPANY"
                              value={newTestCompany}
                              onChange={(e) => setNewTestCompany(e.target.value)}
                              className={`w-full p-2.5 rounded-lg border font-mono text-[9px] outline-none focus:border-cyan-400/50 ${
                                isLight ? 'bg-slate-100 border-slate-350 text-slate-900 focus:bg-white' : 'bg-slate-900/60 border-white/5 text-slate-100'
                              }`}
                            />
                            <div className={`flex items-center justify-between px-2.5 border rounded-lg font-mono text-[9px] ${
                              isLight ? 'bg-slate-100 border-slate-350 text-slate-900' : 'bg-slate-900/60 border-white/5 text-slate-100'
                            }`}>
                              <span className="text-slate-500 uppercase">Rating:</span>
                              <select
                                value={newTestRating}
                                onChange={(e) => setNewTestRating(Number(e.target.value))}
                                className={`bg-transparent font-bold text-cyan-400 outline-none cursor-pointer text-xs ${
                                  isLight ? 'text-cyan-600' : 'text-cyan-400'
                                }`}
                              >
                                <option value="5">5 Stars</option>
                                <option value="4">4 Stars</option>
                                <option value="3">3 Stars</option>
                              </select>
                            </div>
                          </div>
                          <textarea
                            placeholder="TESTIMONIAL REVIEW CONTENT"
                            rows={3}
                            value={newTestContent}
                            onChange={(e) => setNewTestContent(e.target.value)}
                            className={`w-full p-2.5 rounded-lg border font-mono text-[9px] outline-none focus:border-cyan-400/50 ${
                              isLight ? 'bg-slate-100 border-slate-350 text-slate-900 focus:bg-white' : 'bg-slate-900/60 border-white/5 text-slate-100'
                            }`}
                          />
                          {testFormError && (
                            <p className="text-[8px] font-mono text-red-400 font-bold uppercase">{testFormError}</p>
                          )}
                          <button
                            type="submit"
                            className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-[9px] font-black uppercase tracking-widest rounded-lg cursor-pointer transition-colors"
                          >
                            + Add Testimonial to database
                          </button>
                        </form>
                      </div>
                    </div>

                  </div>
                )}
              </div>

              {/* Status footer inside panel */}
              <div className={`p-4 border-t text-center font-mono text-[8px] text-slate-500 tracking-wider flex items-center justify-between ${
                isLight ? 'border-slate-200 bg-slate-50' : 'border-white/5 bg-slate-950/20'
              }`}>
                <span>SYS_THEME_{theme.toUpperCase()}</span>
                <button
                  type="button"
                  onClick={handleLockDesk}
                  className="px-2.5 py-1 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-md transition-all font-bold uppercase tracking-widest cursor-pointer"
                >
                  LOCK DESK
                </button>
                <span>SYS_STATUS: ACTIVE</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
