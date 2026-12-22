import { ArrowDown, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useStudio } from '../context/StudioContext';

interface HeroProps {
  onScrollToWork: () => void;
}

export default function Hero({ onScrollToWork }: HeroProps) {
  const { theme, profile } = useStudio();
  const isLight = theme === 'light';

  // Customize dynamic split tagline/name
  const brandWords = profile.studioName.split(' ');
  const mainWord = brandWords[0] || 'SAMSTIC';

  return (
    <section className="relative min-h-[85vh] lg:min-h-screen flex items-center justify-center pt-20 pb-16 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Immersive Cool Ambient Backdrops & Atmospheric Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Dynamic ambient blurs depending on current design model */}
        {!isLight ? (
          <>
            <div className="absolute top-[20%] left-[20%] w-[600px] h-[600px] rounded-full bg-blue-950/20 blur-[130px]" />
            <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-slate-900/15 blur-[120px]" />
            <div 
              className="absolute inset-0 opacity-[0.03]" 
              style={{
                backgroundImage: `radial-gradient(#0a548c 1px, transparent 1px), linear-gradient(to right, #003359 1px, transparent 1px), linear-gradient(to bottom, #003359 1px, transparent 1px)`,
                backgroundSize: `24px 24px, 120px 120px, 120px 120px`
              }}
            />
          </>
        ) : (
          <>
            <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] rounded-full bg-blue-200/10 blur-[130px]" />
            <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-slate-200/10 blur-[120px]" />
            <div 
              className="absolute inset-0 opacity-[0.04]" 
              style={{
                backgroundImage: `radial-gradient(#0a548c 1px, transparent 1px), linear-gradient(to right, #003359 1px, transparent 1px), linear-gradient(to bottom, #003359 1px, transparent 1px)`,
                backgroundSize: `32px 32px, 160px 160px, 160px 160px`
              }}
            />
          </>
        )}
      </div>

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Agency Display Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Studio Category Tag */}
          <motion.div
            className="flex items-center gap-2 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className={`p-1.5 px-3.5 border text:[9px] font-bold tracking-[0.25em] text-cyan-400 rounded-full uppercase flex items-center gap-1.5 shadow-sm ${
              isLight ? 'bg-white border-slate-200/80 text-cyan-400' : 'bg-white/5 border-white/10 text-cyan-400'
            }`}>
              <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
              {profile.tagline}
            </span>
          </motion.div>

          {/* Majestic Hero Headline with tight typographic spacing */}
          <h1 className={`font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-[-0.05em] leading-[0.85] uppercase mb-8 ${
            isLight ? 'text-slate-900' : 'text-slate-100'
          }`}>
            <motion.span
              className="block"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              SEYON TOVISODE
            </motion.span>
            <motion.span
              className="block text-cyan-400"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {profile.studioName || 'SAMSTIC'}
            </motion.span>
            <motion.span
              className={`block font-serif font-light italic normal-case ${
                isLight ? 'text-slate-600' : 'text-slate-200'
              } text-xl sm:text-2xl tracking-normal mt-3`}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              You need the best, that's where I come in.
            </motion.span>
          </h1>

          {/* Muted luxury supporting copy with expansive spacing */}
          <motion.p
            className={`text-sm md:text-base leading-relaxed max-w-xl font-sans mb-10 ${
              isLight ? 'text-slate-600' : 'text-slate-400'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Bespoke web applications, high-performance layouts, and timeless brand monographs curated by Seyon Tovisode. We turn architectural concepts into pixel-perfect material systems.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {/* Elegant magnetic-feel explorer CTA */}
            <button
              onClick={onScrollToWork}
              className={`relative px-8 py-4 border font-bold text-[10px] tracking-[0.2em] rounded-full transition-all duration-300 overflow-hidden group outline-none cursor-pointer ${
                isLight 
                  ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800' 
                  : 'bg-slate-50 border-slate-50 text-slate-950 hover:bg-transparent hover:text-cyan-400 hover:border-cyan-400'
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
                EXPLORE SHOWCASE
                <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
              </span>
            </button>

            {/* Availability Badge */}
            <div className={`flex items-center gap-2.5 px-4 py-2 border rounded-full ${
              isLight 
                ? 'border-slate-300 bg-white shadow-sm' 
                : 'border-white/5 bg-slate-900/30 backdrop-blur-md'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-duration-1000"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span className={`text-[9px] font-bold tracking-[0.15em] uppercase ${
                isLight ? 'text-slate-700' : 'text-slate-300'
              }`}>
                ACTIVE PIPELINE • {profile.location}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Elegant, Minimalist Portfolio Presentation Frame */}
        <div className="lg:col-span-12 lg:col-start-8 lg:col-end-13 relative h-[380px] lg:h-[480px] flex items-center justify-center">
          <motion.div
            className="relative w-full h-full max-w-[340px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
             {/* Simple high-fidelity card showcasing beautiful developer setup */}
            <motion.div
              className={`absolute inset-0 rounded-3xl border overflow-hidden flex flex-col justify-between shadow-xl transition-all duration-500 group/herocard ${
                isLight 
                  ? 'bg-white border-slate-200/80 text-slate-900 shadow-slate-200/50' 
                  : 'bg-[#121214] border-white/5 text-slate-100 shadow-black/80'
              }`}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Image backdrop showing full setup */}
              <div className="absolute inset-0 z-0 overflow-hidden bg-slate-950">
                <img 
                  src={profile.aboutMeImage2 || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800"} 
                  referrerPolicy="no-referrer"
                  alt="Workspace" 
                  className="w-full h-full object-contain bg-slate-900/10 dark:bg-black/20 opacity-90 group-hover/herocard:scale-105 transition-all duration-700"
                />
                <div className={`absolute inset-0 ${
                  isLight 
                    ? 'bg-gradient-to-t from-white/95 via-white/40 to-transparent' 
                    : 'bg-gradient-to-t from-[#121214] via-transparent to-black/20'
                }`} />
              </div>

              {/* Minimal header */}
              <div className="relative z-10 p-6 flex items-center justify-between">
                <span className={`text-[9px] font-mono tracking-widest uppercase ${
                  isLight ? 'text-slate-600 bg-white/80 border border-slate-200/60' : 'text-slate-300 bg-slate-900/80 border border-white/5'
                } px-3 py-1 rounded-full backdrop-blur-sm`}>
                  DEVELOPMENT SUITE
                </span>
              </div>

              {/* Minimal bottom footer detailing location and name */}
              <div className="relative z-10 p-6 flex flex-col gap-1">
                <span className={`text-[10px] font-mono tracking-widest uppercase ${
                  isLight ? 'text-slate-500' : 'text-cyan-400'
                }`}>
                  {profile.aboutMeName || 'SEYON'}
                </span>
                <span className={`text-xs font-bold font-sans tracking-wide uppercase ${
                  isLight ? 'text-slate-800' : 'text-white'
                }`}>
                  {profile.location} • PORTFOLIO
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
