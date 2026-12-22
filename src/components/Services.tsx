import { Globe, Compass, Infinity as InfinityIcon, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { useStudio } from '../context/StudioContext';

const iconMap: { [key: string]: any } = {
  Globe: Globe,
  Compass: Compass,
  Infinity: InfinityIcon,
};

export default function Services() {
  const { theme } = useStudio();
  const isLight = theme === 'light';

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto relative">
      {/* Decorative backdrop elements */}
      {!isLight && (
        <div className="absolute top-[40%] right-[-5%] w-[400px] h-[400px] bg-cyan-950/10 rounded-full blur-[120px] pointer-events-none" />
      )}

      {/* Grid Header aligned with Swiss Design guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-end">
        <div className="lg:col-span-5">
          <motion.span
            className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase block mb-3.5"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            DISCIPLINES & CAPABILITIES
          </motion.span>
          <motion.h2
            className={`font-display text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none ${
              isLight ? 'text-slate-900' : 'text-slate-100'
            }`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            OUR CORE
            <br />
            SERVICES
          </motion.h2>
        </div>
        <div className="lg:col-span-7">
          <motion.p
            className={`text-base md:text-lg leading-relaxed max-w-lg ${
              isLight ? 'text-slate-600' : 'text-slate-400'
            }`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We operate at the intersections of aesthetic purity and structural science. Our Swiss-inspired digital products are fine-tuned to engage elite luxury audiences.
          </motion.p>
        </div>
      </div>

      {/* Grid of Interactive Matte-Glass Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => {
          const IconComponent = iconMap[service.iconName] || Globe;
          return (
            <motion.div
              key={service.id}
              className={`group relative rounded-2xl border p-8 md:p-10 flex flex-col justify-between overflow-hidden shadow-2xl hover:border-cyan-400/30 transition-all duration-500 hover:-translate-y-2 cursor-default ${
                isLight 
                  ? 'bg-white border-slate-200/80' 
                  : 'bg-white/[0.02] border-white/5 backdrop-blur-md'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Subtle Ambient Hover Glow Accent in background */}
              <div className="absolute inset-x-0 -top-40 h-[100px] bg-gradient-to-b from-cyan-400/5 to-transparent blur-2xl group-hover:block hidden transition-all" />

              <div>
                {/* Editorial Info Header */}
                <div className="flex justify-between items-center mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-400">
                    0{index + 1} / {service.title}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/30 group-hover:bg-cyan-400 group-hover:scale-125 transition-all duration-300"></div>
                </div>

                {/* Icon wrapper with minimal aesthetics */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-400 mb-6 border ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 text-slate-500 group-hover:text-cyan-600 group-hover:border-cyan-400/30' 
                    : 'bg-slate-900/50 border-white/5 text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-400/30'
                }`}>
                  <IconComponent className="w-5 h-5 transition-transform duration-500 group-hover:scale-110" />
                </div>

                {/* Service Title */}
                <h3 className={`font-display text-xl font-bold tracking-tight uppercase mb-4 ${
                  isLight ? 'text-slate-800' : 'text-slate-100'
                }`}>
                  {service.title}
                </h3>

                {/* Service Copy */}
                <p className={`text-xs md:text-sm leading-relaxed mb-6 ${
                  isLight ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {service.description}
                </p>

                {/* Feature bullet checklist with neat icons */}
                <ul className={`space-y-2.5 pt-6 border-t flex-1 ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-400">
                      <span className="w-1 h-1 rounded-full bg-cyan-400/60 flex-shrink-0" />
                      <span className={`transition-colors duration-300 ${
                        isLight ? 'text-slate-500 group-hover:text-slate-800' : 'text-slate-400 group-hover:text-slate-300'
                      }`}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Unique layout specs */}
              <div className="mt-8 pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500 tracking-wider">
                <span>SYSTEM_{service.id.toUpperCase()}</span>
                <span className="group-hover:text-cyan-400 transition-colors duration-300">ACTIVATE //0{index + 1}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
