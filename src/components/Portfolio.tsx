import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  X, 
  Maximize2, 
  Globe, 
  Grid,
  Sparkles,
  Layers,
  Calendar,
  ExternalLink
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { Project } from '../types';

export default function Portfolio() {
  const { theme, projects } = useStudio();
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Web Development' | 'Full-Stack Apps' | 'AI & Automation' | 'UI/UX'>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  
  // High-fidelity View All Mode (The Cinematic Exhibition Floor)
  const [exhibitionMode, setExhibitionMode] = useState(false);

  const isLight = theme === 'light';

  useEffect(() => {
    if (activeProject || exhibitionMode) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject, exhibitionMode]);

  const filters: ('All' | 'Web Development' | 'Full-Stack Apps' | 'AI & Automation' | 'UI/UX')[] = [
    'All',
    'Web Development',
    'Full-Stack Apps',
    'AI & Automation',
    'UI/UX'
  ];

  const filteredProjects = projects.filter((proj) => {
    if (selectedFilter === 'All') return true;
    return proj.category === selectedFilter;
  });

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto relative">
      {/* Decorative Blur Background Element */}
      {!isLight && (
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-teal-950/10 rounded-full blur-[140px] pointer-events-none" />
      )}

      {/* Grid Aligned Title Cluster */}
      <div className={`flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 border-b pb-10 ${
        isLight ? 'border-slate-200' : 'border-slate-800/60'
      }`}>
        <div>
          <span className="text-[10px] font-bold tracking-[0.25em] text-cyan-500 uppercase block mb-3.5 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            SELECTED PROJECTS ({projects.length} EXHIBITIONS ACTIVE)
          </span>
          <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none ${
            isLight ? 'text-slate-900 border-none' : 'text-slate-100'
          }`}>
            CURATED EXHIBIT
          </h2>
        </div>

        {/* Categories Link Filters */}
        <div className="flex flex-wrap gap-2.5">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`relative px-5 py-2 text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-300 rounded-full cursor-pointer outline-none ${
                selectedFilter === filter
                  ? isLight 
                    ? 'bg-slate-900 border border-slate-900 text-white shadow-md' 
                    : 'bg-white/10 border border-white/20 text-slate-100 shadow-md shadow-cyan-950/15'
                  : isLight 
                    ? 'bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300' 
                    : 'bg-transparent border border-transparent text-slate-400 hover:text-cyan-300 hover:border-white/5'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Symmetrical modern grid display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
        <AnimatePresence mode="popLayout">
          {filteredProjects.slice(0, 4).map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative cursor-pointer"
              onClick={() => setActiveProject(project)}
            >
              <div className={`relative aspect-[16/10] md:aspect-[4/3] w-full overflow-hidden border rounded-3xl transition-all duration-500 hover:scale-[1.01] ${
                isLight 
                  ? 'bg-slate-100 border-slate-200 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)]' 
                  : 'bg-[#121214] border-white/5 hover:shadow-[0_0_50px_rgba(10,84,140,0.06)]'
              }`}>
                {/* Image display with zoom and hover styles */}
                <img
                  src={project.imageSrc}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-slate-900/10 dark:bg-black/30 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[900ms] ease-out-expo"
                />

                {/* Content Tags inside top edge corner */}
                <div className="absolute top-6 left-6 z-20">
                  <span className={`backdrop-blur-md px-3.5 py-1.5 text-[9px] font-bold tracking-widest uppercase rounded-full border ${
                    isLight 
                      ? 'bg-white/90 border-slate-200 text-slate-800' 
                      : 'bg-white/10 border-white/10 text-slate-100'
                  }`}>
                    {project.category}
                  </span>
                </div>

                <div className="absolute top-6 right-6 z-20">
                  <span className={`backdrop-blur-md px-3.5 py-1.5 text-[9px] font-mono tracking-wider uppercase rounded-full border ${
                    isLight 
                      ? 'bg-white/90 border-slate-200 text-slate-500 font-bold' 
                      : 'bg-white/10 border-white/10 text-slate-300'
                  }`}>
                    {project.year}
                  </span>
                </div>

                {/* Hover Drawer Info Display ("Little description at first") */}
                <div className="absolute bottom-6 inset-x-6 z-20 bg-slate-950/85 backdrop-blur-lg rounded-2xl border border-white/10 p-5 transform translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-sm font-bold tracking-tight text-white uppercase">
                        {project.title}
                      </h3>
                      <p className="text-[10px] font-mono text-cyan-400 tracking-widest mt-1">
                        {project.tags.slice(0, 2).join(' / ').toUpperCase()}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-cyan-400 group-hover:border-cyan-400/30 transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-[10.5px] text-slate-300 mt-2 line-clamp-2 leading-relaxed font-sans border-t border-white/5 pt-2">
                    {project.description}
                  </p>
                </div>

                {/* Ambient vignette gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent pointer-events-none" />
              </div>
              
              {/* Fallback layout label visible below card for light themes when not hovered */}
              {isLight && (
                <div className="mt-4 px-1 flex justify-between items-start">
                  <div>
                    <h4 className="font-display text-sm font-black text-slate-900 uppercase tracking-tight">{project.title}</h4>
                    <p className="text-[10px] font-sans text-slate-500 mt-0.5">{project.description}</p>
                  </div>
                  <span className="text-[9px] font-mono text-cyan-600 font-bold uppercase tracking-wider">{project.category}</span>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Cinematic CTA: Opens full Cinematic Exhibition Floor containing ALL works */}
      <div className="mt-16 text-center">
        <button
          onClick={() => setExhibitionMode(true)}
          className={`px-8 py-4 rounded-xl font-bold text-[10px] tracking-widest uppercase transition-all duration-300 border inline-flex items-center gap-2.5 cursor-pointer shadow-xl ${
            isLight 
              ? 'bg-white border-slate-300 hover:border-slate-800 text-slate-800 hover:bg-slate-50' 
              : 'bg-slate-900 border-white/5 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 hover:bg-slate-950'
          }`}
        >
          <Grid className="w-4 h-4 text-cyan-400" />
          VIEW CINEMATIC ART GALLERY ({projects.length} WORKS AVAILABLE)
        </button>
      </div>

      {/* THE IMMERSION EXHIBITION FLOOR (Full Gallery View Mode) */}
      <AnimatePresence>
        {exhibitionMode && (
          <motion.div
            className={`fixed inset-0 z-50 overflow-y-auto flex flex-col justify-between py-12 px-6 md:px-12 ${
              isLight ? 'bg-[#f8fafc]' : 'bg-[#030712]'
            }`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
          >
            {/* Gallery Top Navigation Header */}
            <div className={`max-w-7xl mx-auto w-full flex justify-between items-center border-b pb-6 mb-12 ${
              isLight ? 'border-slate-200' : 'border-white/5'
            }`}>
              <div>
                <span className="text-[9px] font-mono font-bold tracking-widest text-cyan-500 uppercase">CINEMATIC LEDGER</span>
                <h3 className={`font-display text-2xl md:text-4xl font-black uppercase tracking-tight mt-1 ${
                  isLight ? 'text-slate-900' : 'text-slate-100'
                }`}>
                  Exhibition Floor
                </h3>
              </div>

              <button
                onClick={() => setExhibitionMode(false)}
                className={`flex items-center gap-1 px-4 py-2 cursor-pointer text-[10px] font-bold tracking-widest uppercase rounded-full border transition-colors ${
                  isLight 
                    ? 'border-slate-300 hover:border-slate-800 text-slate-700' 
                    : 'border-white/10 hover:border-cyan-400 text-slate-300 hover:text-cyan-400'
                }`}
              >
                <X className="w-4 h-4" />
                EXIT GALLERY
              </button>
            </div>

            {/* Whole Art Work Grid View */}
            <div className="max-w-7xl mx-auto w-full flex-grow">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, idx) => (
                  <motion.div
                    key={`exhib-${project.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`border rounded-2xl p-4 overflow-hidden relative group cursor-pointer ${
                      isLight 
                        ? 'bg-white border-slate-200 hover:border-slate-400 shadow-md' 
                        : 'bg-slate-950/60 border-white/5 hover:border-cyan-400/20'
                    }`}
                    onClick={() => {
                      setActiveProject(project);
                    }}
                  >
                    {/* Visual Preview Frame */}
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0e162f] relative">
                      <img
                        src={project.imageSrc}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain bg-slate-900/10 dark:bg-black/30 opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-750"
                      />
                      
                      {/* Scale overlay inside design preview */}
                      <div className="absolute top-3 right-3 z-10">
                        <span className="p-1.5 rounded-full bg-slate-950/80 border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3 h-3 text-cyan-400" />
                        </span>
                      </div>
                    </div>

                    {/* Metadata Content Drawer */}
                    <div className="mt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] font-mono text-cyan-500 font-bold uppercase tracking-widest">{project.category}</span>
                        <span className="text-[9px] font-mono text-slate-500">{project.year}</span>
                      </div>
                      <h4 className={`font-display text-md font-extrabold uppercase mt-1 tracking-tight ${
                        isLight ? 'text-slate-800' : 'text-slate-100'
                      }`}>
                        {project.title}
                      </h4>
                      
                      {/* Structured little details */}
                      <p className={`text-[11px] mt-2 line-clamp-3 leading-relaxed mb-4 ${
                        isLight ? 'text-slate-600' : 'text-slate-400'
                      }`}>
                        {project.description}
                      </p>

                      <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-white/5 pt-3.5 mt-2">
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1">
                          {project.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-[8px] font-mono text-slate-500 bg-slate-100 dark:bg-slate-900 border dark:border-white/5 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Link trigger indicator */}
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[9px] font-mono text-cyan-500 hover:text-cyan-400 flex items-center gap-1"
                          >
                            LIVE LINK
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Gallery Footer block */}
            <div className={`max-w-7xl mx-auto w-full border-t text-center pt-8 mt-12 text-[9px] font-mono text-slate-500 ${
              isLight ? 'border-slate-200' : 'border-white/5'
            }`}>
              EXHIBITING ALL ENROLLED GRAPHIC, WEB, BRANDING ARTWORKS • POWERED BY SEYON ENGINE
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Case Study Lightbox Presentation */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 bg-slate-950/94 backdrop-blur-xl z-[60] flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={`border rounded-2xl max-w-4xl w-full h-[90vh] md:h-auto overflow-y-auto flex flex-col md:grid md:grid-cols-12 gap-6 p-6 md:p-10 shadow-3xl relative ${
                isLight ? 'bg-white border-slate-300 text-slate-900' : 'bg-[#060b1a] border-cyan-900/30 text-slate-100'
              }`}
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className={`absolute top-6 right-6 p-2 rounded-full border hover:scale-105 transition-all z-30 cursor-pointer ${
                  isLight 
                    ? 'bg-slate-100 border-slate-300 hover:border-slate-800 text-slate-600 hover:text-slate-900' 
                    : 'bg-slate-900 border-slate-800 hover:border-cyan-500 text-slate-400 hover:text-cyan-300'
                }`}
                aria-label="Close project specifications"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Case Study Image Showcase */}
              <div className="md:col-span-7 relative h-56 md:h-[400px] overflow-hidden bg-slate-950 border border-slate-900/40 rounded-2xl flex items-center justify-center">
                <img
                  src={activeProject.imageSrc}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Case Study Details & Project Spec sheet */}
              <div className="md:col-span-5 flex flex-col justify-between">
                <div>
                  {/* Category Chip */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="p-1 px-3 bg-cyan-950/25 border border-cyan-800/30 text-[9px] font-bold tracking-widest text-cyan-500 rounded-full uppercase">
                      {activeProject.category}
                    </span>
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                      SYSTEM_KEY_{activeProject.id.toUpperCase().slice(0,6)}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className={`font-display text-2xl md:text-3xl font-black tracking-tight uppercase mb-4 ${
                    isLight ? 'text-slate-900' : 'text-slate-100'
                  }`}>
                    {activeProject.title}
                  </h3>

                  {/* Detailed Specification description - "More when clicked" */}
                  <p className={`text-xs md:text-sm leading-relaxed mb-6 ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}>
                    {activeProject.longDescription || activeProject.description}
                  </p>

                  {/* Tag Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {activeProject.tags.map((tag) => (
                      <span key={tag} className={`text-[8px] font-mono font-bold px-2 py-1 rounded border uppercase ${
                        isLight 
                          ? 'text-slate-800 bg-slate-100 border-slate-300' 
                          : 'text-slate-300 bg-slate-900 border-slate-800/80'
                      }`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Practical Dynamic Actions table */}
                <div className={`border-t pt-4 space-y-3 ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-500">YEAR CREATED</span>
                    <span className={`font-bold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{activeProject.year}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-500">EXHIBITION LINK</span>
                    <span className="text-cyan-500 font-bold hover:underline">
                      {activeProject.link ? (
                        <a href={activeProject.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                          {activeProject.link.replace('https://', '')}
                          <Globe className="w-3 h-3 text-cyan-400" />
                        </a>
                      ) : (
                        'NONE'
                      )}
                    </span>
                  </div>

                  {/* Direct Website URL Launch Button */}
                  {activeProject.link && (
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 mt-2 rounded-xl text-xs font-bold tracking-widest uppercase text-center flex items-center justify-center gap-2 duration-350 cursor-pointer shadow-md ${
                        isLight 
                          ? 'bg-slate-900 text-white hover:bg-slate-800' 
                          : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)]'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                      LAUNCH LIVE EXHIBIT
                    </a>
                  )}

                  <button
                    onClick={() => setActiveProject(null)}
                    className={`w-full py-3 mt-1.5 flex items-center justify-center gap-2 text-xs font-bold tracking-wider rounded-xl transition-all border duration-300 cursor-pointer ${
                      isLight 
                        ? 'bg-slate-100 border-slate-300 hover:border-slate-700 text-slate-600' 
                        : 'bg-slate-900 border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300'
                    }`}
                  >
                    RETURN TO THE EXHIBIT
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
