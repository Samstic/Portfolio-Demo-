import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStudio } from '../context/StudioContext';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const { faqItems, theme } = useStudio();
  const isLight = theme === 'light';
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  if (faqItems.length === 0) return null;

  return (
    <div className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto relative">
      {/* Visual background accents */}
      {!isLight && (
        <div className="absolute top-[40%] right-[-5%] w-[350px] h-[350px] bg-cyan-950/5 rounded-full blur-[130px] pointer-events-none" />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left column - Heading & Info */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <span className="text-[10px] font-bold tracking-[0.22em] text-cyan-400 uppercase block">
            KNOWLEDGE BASE
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight leading-none uppercase">
            COMMON INQUIRIES
            <br />
            <span className="text-cyan-400">& CONVENTIONS</span>
          </h2>
          <p className={`text-sm leading-relaxed max-w-md ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
            Explore our operating frameworks, service expectations, and creative delivery protocols. If you have unique business criteria, connect with us at the consultation desk.
          </p>

          <div className={`p-5 rounded-2xl border flex gap-4 ${
            isLight ? 'border-slate-200 bg-slate-50' : 'border-white/5 bg-white/[0.01]'
          }`}>
            <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider font-mono">Need Custom Answers?</h4>
              <p className="text-[11px] text-slate-400 font-mono mt-1">
                Our lead architect is available for custom technical scopes and custom system design briefings.
              </p>
            </div>
          </div>
        </div>

        {/* Right column - Collapsible accordion list */}
        <div className="lg:col-span-7 space-y-4">
          {faqItems.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? isLight
                      ? 'border-slate-900 bg-white shadow-md'
                      : 'border-cyan-500/30 bg-white/[0.02]'
                    : isLight
                    ? 'border-slate-200 bg-slate-50 hover:bg-slate-100/50'
                    : 'border-white/5 bg-white/[0.01] hover:border-white/10'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left p-6 md:p-8 flex justify-between items-center gap-6 cursor-pointer outline-none group"
                >
                  <span className={`font-mono text-sm md:text-base font-bold uppercase tracking-tight transition-colors duration-300 ${
                    isOpen ? 'text-cyan-400' : isLight ? 'text-slate-800' : 'text-slate-200'
                  }`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                    isOpen
                      ? 'bg-cyan-400/10 text-cyan-400 rotate-180'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-550 group-hover:bg-slate-200/50 dark:group-hover:bg-white/10'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className={`px-6 pb-6 md:px-8 md:pb-8 pt-0 text-sm leading-relaxed border-t border-slate-200/40 dark:border-white/5 font-mono text-xs ${
                        isLight ? 'text-slate-600' : 'text-slate-400'
                      }`}>
                        <p className="whitespace-pre-wrap">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
