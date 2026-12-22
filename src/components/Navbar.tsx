import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStudio } from '../context/StudioContext';
import Logo from './Logo';

interface NavbarProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Navbar({ onScrollTo }: NavbarProps) {
  const { theme, profile, toggleTheme } = useStudio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLight = theme === 'light';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'WORK', target: 'work' },
    { label: 'SERVICES', target: 'services' },
    { label: 'ABOUT', target: 'about' },
    { label: 'TESTIMONIALS', target: 'testimonials' },
    { label: 'FAQ', target: 'faq' },
    { label: 'INQUIRY', target: 'inquiry' },
  ];

  const [logoClicks, setLogoClicks] = useState(0);

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onScrollTo(target);
  };

  const handleLogoClick = () => {
    handleLinkClick('hero');
    const next = logoClicks + 1;
    if (next >= 5) {
      window.dispatchEvent(new CustomEvent('trigger-admin'));
      setLogoClicks(0);
    } else {
      setLogoClicks(next);
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? isLight
              ? 'py-4 bg-[#f8fafc]/90 backdrop-blur-xl border-b border-slate-200/80 shadow-md shadow-slate-200/10'
              : 'py-4 bg-slate-950/85 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/40'
            : 'py-4 md:py-6 bg-transparent'
        }`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Brand Title with dynamic values */}
          <button
            onClick={handleLogoClick}
            className={`group flex items-center gap-3 text-left select-none outline-none font-display text-xl font-extrabold tracking-tighter cursor-pointer`}
          >
            <Logo size={32} light={isLight} />
            <div className="flex flex-col -space-y-1">
              <span className={`text-sm uppercase tracking-[0.2em] font-black leading-none ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                {profile.studioName}
              </span>
              <span className="text-[8px] font-mono tracking-widest text-slate-400 font-bold uppercase">
                {profile.aboutMeName || 'SEYON TOVISODE'}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Link Cluster */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => handleLinkClick(link.target)}
                className={`group relative text-[10px] font-bold tracking-[0.25em] transition-colors duration-300 outline-none cursor-pointer ${
                  isLight 
                    ? 'text-slate-700 hover:text-cyan-500' 
                    : 'text-slate-300 hover:text-cyan-400'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-[1.5px] bg-cyan-400 group-hover:w-full transition-all duration-300`} />
              </button>
            ))}
          </div>

          {/* Available for projects + Talk CTA */}
          <div className="hidden md:flex items-center gap-8">
            <div className={`flex items-center gap-2 border-r pr-6 ${isLight ? 'border-slate-300' : 'border-white/10'}`}>
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className={`text-[10px] uppercase tracking-widest ${isLight ? 'text-slate-500 font-bold' : 'text-slate-400'}`}>Available Q2 2026</span>
            </div>

            {/* Quick Microtheme Toggler inside Nav */}
            <button
              onClick={toggleTheme}
              className={`p-1 rounded-full cursor-pointer hover:text-cyan-400 transition-colors ${isLight ? 'text-slate-600' : 'text-slate-300'}`}
              title="Change theme vibe"
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-cyan-400" />}
            </button>
            
            <button
              onClick={() => handleLinkClick('inquiry')}
              className={`relative px-6 py-2.5 text-[10px] font-bold tracking-[0.2em] border rounded-full overflow-hidden group transition-all duration-400 outline-none cursor-pointer ${
                isLight 
                  ? 'border-slate-300 text-slate-800 hover:border-cyan-500' 
                  : 'border-white/10 text-slate-300 hover:border-cyan-400'
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
                LET'S TALK
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <span className={`absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out -z-0 ${
                isLight ? 'bg-slate-100' : 'bg-gradient-to-r from-cyan-950 to-cyan-900/50'
              }`} />
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className={`p-1.5 rounded-full cursor-pointer ${isLight ? 'text-slate-700' : 'text-slate-300'}`}
            >
              {isLight ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-cyan-400" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 transition-colors cursor-pointer outline-none ${
                isLight ? 'text-slate-700' : 'text-slate-400 hover:text-cyan-400'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Floating full-screen mobile menu drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className={`fixed inset-0 z-30 md:hidden flex flex-col justify-center px-8 transition-colors duration-500 ${
              isLight ? 'bg-[#f8fafc]/98' : 'bg-slate-950/98'
            } backdrop-blur-2xl`}
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.target}
                  onClick={() => handleLinkClick(link.target)}
                  className={`text-left py-2 border-b overflow-hidden outline-none ${
                    isLight ? 'border-slate-200' : 'border-slate-900'
                  }`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 + 0.1 }}
                >
                  <span className={`block font-display text-4xl font-bold tracking-tight transition-colors ${
                    isLight ? 'text-slate-800 hover:text-cyan-600' : 'text-slate-100 hover:text-cyan-400'
                  }`}>
                    {link.label}
                  </span>
                </motion.button>
              ))}

              <motion.button
                onClick={() => handleLinkClick('inquiry')}
                className={`mt-6 flex items-center justify-between p-4 border rounded-xl text-sm font-semibold tracking-wider outline-none ${
                  isLight 
                    ? 'bg-slate-100 border-slate-200 text-slate-800' 
                    : 'bg-cyan-950/40 border-cyan-900/40 text-cyan-300'
                }`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                LET'S DISCUSS YOUR PROJECT
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
