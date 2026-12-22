import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Inquiry from './components/Inquiry';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import StudioPanel from './components/StudioPanel';
import { useStudio } from './context/StudioContext';
import { Compass, Cpu, Briefcase, MessageSquare } from 'lucide-react';

export default function App() {
  const [activeSegment, setActiveSegment] = useState('hero');
  const { theme, profile } = useStudio();
  const isLight = theme === 'light';

  // Perform performance-optimized scroll progress using spring physics
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Smooth scroll handler to target elements correctly
  const handleScrollTo = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSegment(sectionId);
    }
  };

  useEffect(() => {
    const handleScrollProgress = () => {
      const segments = ['hero', 'services', 'work', 'about', 'testimonials', 'faq', 'inquiry'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const segment of segments) {
        const element = document.getElementById(segment);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSegment(segment);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollProgress);
    return () => window.removeEventListener('scroll', handleScrollProgress);
  }, []);

  return (
    <div className={`min-h-screen font-sans antialiased overflow-x-hidden transition-colors duration-500 selection:bg-cyan-400/20 selection:text-cyan-400 ${
      isLight 
        ? 'bg-[#f8fafc] text-slate-800' 
        : 'bg-[#050505] text-slate-100'
    }`}>
      {/* Scroll indicator bar (Top of page viewport) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-cyan-400 z-50 origin-[0%]"
        style={{ scaleX }}
      />

      {/* Trailing Pointer Cursor */}
      <CustomCursor />

      {/* Global Navigation Hub */}
      <Navbar onScrollTo={handleScrollTo} />

      {/* Section 1: Hero Container */}
      <section id="hero" className={`w-full relative transition-colors duration-500 ${
        isLight 
          ? 'bg-gradient-to-b from-slate-100 via-slate-50 to-[#f8fafc]' 
          : 'bg-gradient-to-b from-[#050505] via-[#09090c] to-[#121214]/45'
      }`}>
        <Hero onScrollToWork={() => handleScrollTo('work')} />
      </section>

      {/* Section 2: Services Disciplines */}
      <section id="services" className={`w-full relative z-10 border-t transition-colors duration-500 ${
        isLight 
          ? 'bg-white/40 border-slate-200' 
          : 'bg-slate-950/20 border-white/5'
      }`}>
        <Services />
      </section>

      {/* Section 3: Portfolio Showroom Exhibit */}
      <section id="work" className={`w-full relative z-10 border-t transition-colors duration-500 ${
        isLight 
          ? 'bg-white border-slate-200/80' 
          : 'bg-[#050505] border-white/5'
      }`}>
        <Portfolio />
      </section>

      {/* Section 4: About & Precision Swiss Methodology */}
      <section id="about" className={`py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto relative border-t transition-all duration-500 ${
        isLight 
          ? 'bg-white border-slate-200/80' 
          : 'bg-[#050505] border-white/5'
      }`}>
        {/* Dynamic decorative blur backgrounds based on Lightness parameters */}
        {!isLight && (
          <div className="absolute top-[30%] right-[10%] w-[350px] h-[350px] bg-cyan-950/5 rounded-full blur-[110px] pointer-events-none" />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Column 1: Designer / Creator Spotlight */}
          <motion.div 
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[10px] font-bold tracking-[0.22em] text-cyan-400 uppercase block">
              STUDIO DESK • LEAD CREATIVE
            </span>

            {/* Portrait Card */}
            <div className={`group relative rounded-3xl overflow-hidden border p-3.5 transition-all duration-300 ${
              isLight 
                ? 'border-slate-200 bg-slate-50 shadow-sm' 
                : 'border-white/5 bg-white/[0.01]'
            }`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900/40">
                <img 
                  src={profile.aboutMeImage || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"} 
                  referrerPolicy="no-referrer"
                  alt={profile.aboutMeName || "Seyon"} 
                  className="w-full h-full object-contain bg-slate-900/10 dark:bg-black/20 brightness-100 group-hover:scale-105 transition-all duration-700 ease-[0.16, 1, 0.3, 1]"
                />
              </div>

              {/* Identity Footer */}
              <div className="pt-5 pb-1.5 px-2">
                <h3 className={`font-display text-2xl font-black uppercase tracking-tight leading-none ${
                  isLight ? 'text-slate-900' : 'text-slate-100'
                }`}>
                  {profile.aboutMeName || "Seyon"}
                </h3>
                <p className="text-[10px] font-mono tracking-wider text-slate-400 uppercase mt-2.5">
                  {profile.aboutMeTitle || "Principal Designer & Developer"}
                </p>
              </div>
            </div>

            {/* Methodology details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-2">
              <div className={`p-4 rounded-2xl border flex gap-3.5 transition-all duration-300 ${
                isLight 
                  ? 'border-slate-200 bg-slate-50 hover:bg-slate-100' 
                  : 'border-white/5 bg-white/[0.02] hover:border-cyan-400/20'
              }`}>
                <Compass className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em]">Aesthetic Accuracy</h4>
                  <p className={`text-[11px] mt-0.5 leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    Absolute alignments matching pure modernist layouts.
                  </p>
                </div>
              </div>

              <div className={`p-4 rounded-2xl border flex gap-3.5 transition-all duration-300 ${
                isLight 
                  ? 'border-slate-200 bg-slate-50 hover:bg-slate-100' 
                  : 'border-white/5 bg-white/[0.02] hover:border-cyan-400/20'
              }`}>
                <Cpu className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em]">Flawless Delivery</h4>
                  <p className={`text-[11px] mt-0.5 leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    Bespoke UI mechanics built with extreme design rigor.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Column 2: Studio Copys & Metrics */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Biography Speech */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <span className="text-[10px] font-bold tracking-[0.22em] text-cyan-400 uppercase block mb-3.5">
                  OUR METHODOLOGY & METRICS
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight leading-none uppercase">
                  ENGINEERED FOR
                  <br />
                  DIGITAL DISTINCTION
                </h2>
              </div>

              <p className={`text-sm md:text-base leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {profile.aboutText}
              </p>
            </motion.div>

            {/* Symmetrical Grid for Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className={`rounded-2xl border p-8 flex flex-col justify-between group transition-all duration-300 ${
                  isLight 
                    ? 'border-slate-200 bg-slate-50 hover:bg-slate-100 shadow-md' 
                    : 'border-white/5 bg-white/[0.02] hover:border-cyan-400/20'
                }`}>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">COMPLETED_PROJECTS</span>
                  <span className="text-4xl md:text-5xl font-display font-black text-cyan-400 mt-4 block group-hover:scale-105 transition-transform duration-300 origin-left">
                    {profile.completedProjects}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 mt-2">GLOBAL CLIENTELE</span>
                </div>

                <div className={`rounded-2xl border p-8 flex flex-col justify-between group transition-all duration-300 ${
                  isLight 
                    ? 'border-slate-200 bg-slate-50 hover:bg-slate-100 shadow-md' 
                    : 'border-white/5 bg-white/[0.02] hover:border-cyan-400/20'
                }`}>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">COUNTRIES_SERVED</span>
                  <span className={`text-4xl md:text-5xl font-display font-black mt-4 block group-hover:scale-105 transition-transform duration-300 origin-left ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                    {profile.countriesServed}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 mt-2">INTERNATIONAL REACH</span>
                </div>

                <div className={`rounded-2xl border p-8 flex flex-col justify-between group transition-all duration-300 ${
                  isLight 
                    ? 'border-slate-200 bg-slate-50 hover:bg-slate-100 shadow-md' 
                    : 'border-white/5 bg-white/[0.02] hover:border-cyan-400/20'
                }`}>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">DESIGN_AWARDS</span>
                  <span className={`text-4xl md:text-5xl font-display font-black mt-4 block group-hover:scale-105 transition-transform duration-300 origin-left ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                    {profile.designAwards}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 mt-2">AWARDS / BEHANCE</span>
                </div>

                <div className={`rounded-2xl border p-8 flex flex-col justify-between group transition-all duration-300 ${
                  isLight 
                    ? 'border-slate-200 bg-slate-50 hover:bg-slate-100 shadow-md' 
                    : 'border-white/5 bg-white/[0.02] hover:border-cyan-400/20'
                }`}>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">ESTABLISHED</span>
                  <span className="text-4xl md:text-5xl font-display font-black text-cyan-400 mt-4 block group-hover:scale-105 transition-transform duration-300 origin-left">
                    {profile.founded || '2020'}
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 mt-2">SWISS INNOVATION REGISTER</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Section: Testimonials scrolling horizontally */}
      <section id="testimonials" className={`w-full relative z-10 border-t transition-colors duration-500 ${
        isLight 
          ? 'bg-[#f8fafc] border-slate-200/80' 
          : 'bg-[#050505] border-white/5'
      }`}>
        <Testimonials />
      </section>

      {/* Section: FAQ Accordion items */}
      <section id="faq" className={`w-full relative z-10 border-t transition-colors duration-500 ${
        isLight 
          ? 'bg-white border-slate-200/80' 
          : 'bg-[#050505] border-white/5'
      }`}>
        <FAQ />
      </section>

      {/* Section 5: Inquiry & Consultation Desk */}
      <section id="inquiry" className={`w-full relative z-10 border-t transition-colors duration-500 ${
        isLight 
          ? 'bg-gradient-to-b from-slate-100 to-[#f8fafc] border-slate-200' 
          : 'bg-[#030712] border-white/5'
      }`}>
        <Inquiry />
      </section>

      {/* Footer Credentials */}
      <Footer onScrollToTop={() => handleScrollTo('hero')} />

      {/* Persistent "Let's Talk Business" Quick Access FAB */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          type="button"
          onClick={() => handleScrollTo('inquiry')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
          className={`px-5 py-3.5 rounded-full font-mono text-[10px] font-bold tracking-widest uppercase shadow-2xl flex items-center gap-2.5 cursor-pointer border backdrop-blur-md transition-all group duration-300 ${
            isLight
              ? 'bg-slate-900/95 hover:bg-slate-800 text-white border-white/10'
              : 'bg-[#0a0a0c]/90 hover:bg-[#121215]/90 text-cyan-400 border-cyan-500/20 hover:border-cyan-400'
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <Briefcase className="w-3.5 h-3.5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
          LET'S TALK BUSINESS
        </motion.button>
      </div>

      {/* Dynamic workspace control engine */}
      <StudioPanel />
    </div>
  );
}
