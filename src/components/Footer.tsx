import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const { theme, profile } = useStudio();
  const isLight = theme === 'light';
  const [clicks, setClicks] = useState(0);

  const handleLogoClick = () => {
    const next = clicks + 1;
    if (next >= 5) {
      window.dispatchEvent(new CustomEvent('trigger-admin'));
      setClicks(0);
    } else {
      setClicks(next);
    }
  };

  const socialLinks = [
    { label: 'WhatsApp', href: 'https://wa.link/zs2go6', external: true },
    { label: 'Gmail', href: 'mailto:seyontovisode2@gmail.com', external: false },
    { label: 'LinkedIn', href: '#' },
  ];

  return (
    <footer className={`transition-colors duration-500 border-t ${
      isLight 
        ? 'bg-[#f4f2eb] border-slate-200 text-slate-800' 
        : 'bg-slate-950/40 border-slate-900 relative'
    }`}>
      {/* Footer Ambient Glow */}
      {!isLight && (
        <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-blue-950/10 rounded-full blur-[100px] pointer-events-none" />
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-12 items-end border-b pb-16 ${
          isLight ? 'border-slate-200/60' : 'border-slate-900/60'
        }`}>
          
          {/* Brand/Title column */}
          <div className="md:col-span-6 space-y-4">
            <h3 
              onClick={handleLogoClick}
              className={`font-display text-3xl font-black tracking-tighter uppercase cursor-pointer select-none ${
                isLight ? 'text-slate-900' : 'text-slate-100'
              }`}
            >
              {profile.studioName}
            </h3>
            <p className="text-xs text-slate-500 tracking-wider uppercase font-medium">
              LUXURY DIGITAL ARCHITECTURE • EST. {profile.founded || '2020'}
            </p>
          </div>

          {/* Social lists column */}
          <div className="md:col-span-6 flex flex-wrap gap-8 justify-start md:justify-end">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`text-[10px] font-bold uppercase tracking-widest transition-all outline-none ${
                  isLight ? 'text-slate-600 hover:text-cyan-600' : 'text-slate-400 hover:text-cyan-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

        </div>

        {/* Bottom Credits with Geneva Status Pulse */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-10 text-[10px] font-mono text-slate-500">
          <div className="flex flex-wrap items-center gap-4 justify-center sm:justify-start">
            <span>© 2026 {profile.studioName}. ALL RIGHTS RESERVED.</span>
            <span className="hidden sm:inline text-slate-450">•</span>
            <span className="flex items-center gap-1.5 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block animate-pulse" />
              OPERATING FROM {profile.location}
            </span>
          </div>

          <button
            onClick={onScrollToTop}
            className={`flex items-center gap-2 group transition-colors uppercase cursor-pointer outline-none ${
              isLight ? 'text-slate-600 hover:text-slate-950' : 'text-slate-400 hover:text-cyan-400'
            }`}
          >
            RETURN TO TOP
            <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${
              isLight 
                ? 'bg-white border-slate-300 group-hover:border-slate-800 text-slate-600' 
                : 'bg-slate-900 border-slate-800 flex items-center justify-center group-hover:border-cyan-500/30 text-slate-400'
            }`}>
              <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
