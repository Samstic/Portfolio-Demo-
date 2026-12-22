import { useState } from 'react';
import { motion } from 'motion/react';
import { useStudio } from '../context/StudioContext';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const { testimonials, theme } = useStudio();
  const isLight = theme === 'light';
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate testimonials to ensure seamless looping marquee
  const marqueeItems = [...testimonials, ...testimonials, ...testimonials];

  if (testimonials.length === 0) return null;

  return (
    <div className="py-24 md:py-32 overflow-hidden relative">
      {/* Visual Accent Blurs */}
      {!isLight && (
        <>
          <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] bg-cyan-950/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-cyan-950/5 rounded-full blur-[120px] pointer-events-none" />
        </>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center md:text-left">
        <span className="text-[10px] font-bold tracking-[0.22em] text-cyan-400 uppercase block mb-3">
          CLIENT SATISFACTION
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight leading-none uppercase">
          TRUSTED BY LEADERS
          <br />
          <span className="text-cyan-400">GLOBAL TESTIMONIALS</span>
        </h2>
        <p className={`text-xs md:text-sm font-mono mt-4 uppercase tracking-wider ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
          WHAT EXECUTIVES SAY ABOUT THE SAMSTIC PLATFORM
        </p>
      </div>

      {/* Horizontally Scrolling Marquee */}
      <div className="relative w-full overflow-hidden py-4 flex flex-col justify-center">
        {/* Shadow Overlays to fade the marquee edges */}
        <div className={`absolute left-0 top-0 bottom-0 w-16 md:w-48 z-10 pointer-events-none bg-gradient-to-r ${
          isLight ? 'from-[#f8fafc] to-transparent' : 'from-[#050505] to-transparent'
        }`} />
        <div className={`absolute right-0 top-0 bottom-0 w-16 md:w-48 z-10 pointer-events-none bg-gradient-to-l ${
          isLight ? 'from-[#f8fafc] to-transparent' : 'from-[#050505] to-transparent'
        }`} />

        <motion.div
          className="flex gap-6 w-max px-4"
          animate={isPaused ? {} : { x: ['0%', '-33.333%'] }}
          transition={{
            ease: 'linear',
            duration: 35,
            repeat: Infinity,
          }}
          onHoverStart={() => setIsPaused(true)}
          onHoverEnd={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {marqueeItems.map((testimonial, idx) => (
            <div
              key={`${testimonial.id}-${idx}`}
              className={`w-[320px] md:w-[420px] flex-shrink-0 p-8 rounded-3xl border flex flex-col justify-between transition-all duration-500 relative overflow-hidden group select-none ${
                isLight
                  ? 'border-slate-200/80 bg-white hover:bg-slate-50 hover:shadow-lg shadow-slate-200/40 hover:-translate-y-1'
                  : 'border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-cyan-400/20 hover:-translate-y-1'
              }`}
            >
              {/* Giant decorative Quote sign */}
              <Quote className={`absolute right-6 top-6 w-16 h-16 pointer-events-none transition-colors duration-500 ${
                isLight ? 'text-slate-100 group-hover:text-cyan-50' : 'text-white/[0.01] group-hover:text-cyan-400/[0.02]'
              }`} />

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
                  ))}
                </div>

                {/* Content */}
                <p className={`text-sm leading-relaxed font-sans italic ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                  "{testimonial.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-6 border-t border-dashed relative z-10 flex items-center justify-between gap-4 border-slate-200/40 dark:border-white/5">
                <div>
                  <h4 className={`text-xs font-black uppercase tracking-wider font-mono ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {testimonial.role}, <span className="text-cyan-400">{testimonial.company}</span>
                  </p>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                  isLight ? 'bg-slate-100 text-slate-800' : 'bg-white/5 text-cyan-400'
                }`}>
                  {testimonial.name[0]}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
