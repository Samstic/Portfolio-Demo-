import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Shield, Clock, Mail, ChevronRight, MessageSquare, ExternalLink } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

export default function Inquiry() {
  const { theme, profile } = useStudio();
  const isLight = theme === 'light';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const budgetOptions = ['$10,000 – $25,000', '$25,000 – $50,000', '$50,000 – $100,000', '$100,000+'];
  const serviceOptions = ['Web Development', 'Full-Stack Apps', 'AI & Automation', 'UI/UX Design'];

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert('Keep consistency by providing name and email.');
      return;
    }

    setIsSubmitting(true);

    // Trigger premium mail client redirection with prefilled form details
    const mailSubject = `Curated Brief Matrix - ${formData.name} (${formData.company || 'Creative Engagement'})`;
    const mailBody = `Creative Consultation Brief Specifications:%0D%0A---------------------------------------%0D%0AClient Name: ${formData.name}%0D%0AContact Details: ${formData.email}%0D%0ACompany Name: ${formData.company || 'Not Specified'}%0D%0ASelected Disciplines: ${selectedServices.length > 0 ? selectedServices.join(', ') : 'Creative Portfolio Advisory'}%0D%0ACapital Block Resources: ${selectedBudget || 'Not Specified'}%0D%0A%0D%0AProject Specification Context:%0D%0A"${formData.message || 'Direct digital consultation required.'}"`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Real window redirection trigger
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${mailBody}`;
    }, 1500);
  };

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto relative">
      {/* Decorative Cyan Radial Spotlights */}
      {!isLight && (
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-cyan-950/20 rounded-full blur-[110px] pointer-events-none" />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Side: Agency Consultation Copy & Core Values */}
        <div className="lg:col-span-12 lg:col-start-1 lg:col-end-6">
          <span className="text-[10px] font-bold tracking-widest text-cyan-500 uppercase block mb-3.5">
            INITIATE WORKFLOW
          </span>
          <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none mb-8 ${
            isLight ? 'text-slate-900 border-none' : 'text-slate-100'
          }`}>
            DISCUSS
            <br />
            PROJECT
          </h2>

          <p className={`text-sm md:text-base leading-relaxed mb-10 ${
            isLight ? 'text-slate-600' : 'text-slate-400'
          }`}>
            Formulate an exceptional digital strategy for your next digital venture. Complete the spec board brief on the right, and we will coordinate custom scoping layouts with you inside 1 business day.
          </p>

          <div className={`space-y-6 pt-8 border-t ${
            isLight ? 'border-slate-200' : 'border-slate-900'
          }`}>
            {/* Value Indicators */}
            <div className="flex gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-cyan-400 flex-shrink-0 border ${
                isLight ? 'bg-slate-100 border-slate-300' : 'bg-slate-900/80 border-slate-800'
              }`}>
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">Fast Turnaround Alignment</h4>
                <p className={`text-xs mt-1 leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  Brief matching occurs within 1 business day with precise digital layouts.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-cyan-400 flex-shrink-0 border ${
                isLight ? 'bg-slate-100 border-slate-300' : 'bg-slate-900/80 border-slate-800'
              }`}>
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">Direct NDA Guarantees</h4>
                <p className={`text-xs mt-1 leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  All details, intellectual properties, and strategic concepts remain fully encrypted.
                </p>
              </div>
            </div>

            {/* Direct Dispatch Hub for Quick Communication */}
            <div className={`mt-8 pt-8 border-t ${
              isLight ? 'border-slate-200' : 'border-slate-900'
            } space-y-4`}>
              <span className="text-[9px] font-mono font-bold text-slate-400 tracking-[0.2em] uppercase block">
                DIRECT CONTACT CHANNELS:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Email Direct link */}
                <a
                  href="mailto:seyontovisode2@gmail.com?subject=Direct Inquiry"
                  className={`px-5 py-3.5 rounded-xl border font-mono text-[9px] font-bold tracking-widest uppercase flex items-center justify-between transition-all duration-300 ${
                    isLight
                      ? 'bg-white border-slate-200 text-slate-800 hover:border-slate-400 hover:shadow-sm'
                      : 'bg-slate-900/40 border-white/5 text-slate-200 hover:border-cyan-400/30 hover:bg-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    EMAIL GMAIL
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>

                {/* WhatsApp Direct link */}
                <a
                  href="https://wa.link/zs2go6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-5 py-3.5 rounded-xl border font-mono text-[9px] font-bold tracking-widest uppercase flex items-center justify-between transition-all duration-300 ${
                    isLight
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-850 hover:bg-emerald-100 hover:border-emerald-350'
                      : 'bg-emerald-950/20 border-emerald-900/30 text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-950/30'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-500 animate-pulse" />
                    WHATSAPP CHAT
                  </span>
                  <ExternalLink className="w-3 h-3 text-emerald-500/50" />
                </a>
              </div>
            </div>

            {/* Custom Camera/Viewfinder preview showing aboutMeImage3 */}
            <motion.div 
              className={`group relative mt-10 rounded-2xl overflow-hidden border p-3.5 transition-all duration-500 ${
                isLight 
                  ? 'border-slate-200 bg-white shadow-lg shadow-slate-200/20' 
                  : 'border-white/5 bg-slate-950/20'
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
              whileHover={{ scale: 1.04, rotate: 1.5 }}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-950">
                <img 
                  src={profile.aboutMeImage3 || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800"} 
                  referrerPolicy="no-referrer"
                  alt="Workroom macro precision setup" 
                  className="w-full h-full object-contain bg-slate-900/10 dark:bg-black/20 brightness-100 group-hover:scale-105 transition-all duration-700 ease-[0.16, 1, 0.3, 1]"
                />
              </div>
              <div className="pt-3 px-1.5 flex items-center justify-between">
                <div>
                  <h5 className={`text-[10px] font-bold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                    Precision Gear & Grids
                  </h5>
                  <p className="text-[8px] font-mono uppercase tracking-widest text-slate-400 mt-0.5">
                    Tactility and material excellence
                  </p>
                </div>
                <span className="font-mono text-[9px] text-cyan-400 font-bold bg-cyan-450/10 px-2 py-0.5 rounded">
                  99.9% RAW
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Luxury Form Container & Submission states */}
        <div className="lg:col-span-12 lg:col-start-7 lg:col-end-13">
          <div className={`border p-8 md:p-10 rounded-2xl shadow-2xl transition-all duration-500 ${
            isLight 
              ? 'bg-white border-slate-200 shadow-slate-200/50' 
              : 'bg-slate-950/45 border-white/5 backdrop-blur-md shadow-cyan-950/5'
          }`}>
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  onSubmit={handleSubmit}
                  className="space-y-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Select Service Multi-Chips */}
                  <div>
                    <span className="text-[9px] font-mono font-bold text-slate-400 tracking-[0.2em] uppercase block mb-4">
                      I AM INQUIRING ABOUT:
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {serviceOptions.map((service) => {
                        const isSelected = selectedServices.includes(service);
                        return (
                          <button
                            type="button"
                            key={service}
                            onClick={() => toggleService(service)}
                            className={`px-4.5 py-2.5 text-[9px] font-bold tracking-[0.18em] uppercase rounded-full border cursor-pointer outline-none transition-all duration-300 ${
                              isSelected
                                ? isLight
                                  ? 'bg-slate-900 border-slate-900 text-white shadow'
                                  : 'bg-white/10 border-cyan-400 text-cyan-400 shadow-md'
                                : isLight
                                  ? 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300'
                                  : 'bg-slate-900/30 border-white/5 text-slate-400 hover:text-cyan-400 hover:border-white/10'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Symmetrical Grid for Name, Email, Company */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className={`text-[10px] font-bold tracking-[0.16em] uppercase ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Seyon"
                        className={`w-full rounded-xl py-3.5 px-5 text-xs outline-none transition-all focus:ring-1 focus:ring-cyan-500/20 ${
                          isLight 
                            ? 'bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-slate-400' 
                            : 'bg-slate-900/30 border border-white/5 focus:border-cyan-400 text-slate-200 placeholder-slate-500'
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className={`text-[10px] font-bold tracking-[0.16em] uppercase ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. seyon@workspace.com"
                        className={`w-full rounded-xl py-3.5 px-5 text-xs outline-none transition-all focus:ring-1 focus:ring-cyan-500/20 ${
                          isLight 
                            ? 'bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-slate-400' 
                            : 'bg-slate-900/30 border border-white/5 focus:border-cyan-400 text-slate-200 placeholder-slate-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Company Target input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="company" className={`text-[10px] font-bold tracking-[0.16em] uppercase ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Apex Studio Int."
                      className={`w-full rounded-xl py-3.5 px-5 text-xs outline-none transition-all focus:ring-1 focus:ring-cyan-500/20 ${
                        isLight 
                          ? 'bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-slate-400' 
                          : 'bg-slate-900/30 border border-white/5 focus:border-cyan-400 text-slate-200 placeholder-slate-500'
                      }`}
                    />
                  </div>

                  {/* Selected Budget Chips */}
                  <div>
                    <span className="text-[9px] font-mono font-bold text-slate-400 tracking-[0.2em] uppercase block mb-4">
                      ESTIMATED CAPITAL RESOURCE:
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {budgetOptions.map((budget) => {
                        const isSelected = selectedBudget === budget;
                        return (
                          <button
                            type="button"
                            key={budget}
                            onClick={() => setSelectedBudget(budget)}
                            className={`px-4 py-2.5 text-[9px] font-bold tracking-[0.18em] uppercase rounded-full border cursor-pointer outline-none transition-all duration-300 ${
                              isSelected
                                ? isLight
                                  ? 'bg-slate-900 border-slate-900 text-white shadow'
                                  : 'bg-white/10 border-cyan-400 text-cyan-400 shadow-md'
                                : isLight
                                  ? 'bg-slate-100 border-slate-200 text-slate-400 hover:text-slate-850 hover:border-slate-300'
                                  : 'bg-slate-900/30 border-white/5 text-slate-400 hover:text-cyan-400 hover:border-white/10'
                            }`}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message Input text */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className={`text-[10px] font-bold tracking-[0.16em] uppercase ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
                      Brief Specification Overview
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Discuss parameters, timeline expectation, or creative objectives..."
                      className={`w-full rounded-xl py-3.5 px-5 text-xs resize-none outline-none transition-all focus:ring-1 focus:ring-cyan-500/20 ${
                        isLight 
                          ? 'bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-slate-400' 
                          : 'bg-slate-900/30 border border-white/5 focus:border-cyan-400 text-slate-200 placeholder-slate-500'
                      }`}
                    />
                  </div>

                  {/* Submit Consultation CTA Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 font-bold text-[10px] tracking-[0.25em] uppercase rounded-full border transition-all duration-300 flex items-center justify-center gap-2 outline-none cursor-pointer ${
                      isLight 
                        ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800 shadow-md' 
                        : 'bg-cyan-400 hover:bg-cyan-300 border-cyan-400 text-slate-950 hover:shadow-[0_0_25px_rgba(0,229,255,0.25)]'
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className={`animate-spin -ml-1 mr-3 h-4 w-4 ${isLight ? 'text-white' : 'text-slate-950'}`} fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
						TRANSMITTING SPEC SPECS...
                      </span>
                    ) : (
                      <>
                        TRANSMIT FORM SPEC BRIEF
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                /* Animated Success Board Brief Layout */
                <motion.div
                  className="flex flex-col items-center justify-center py-10 text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 20 }}
                >
                  <div className="w-16 h-16 rounded-full bg-cyan-950/20 border border-cyan-800/40 flex items-center justify-center text-cyan-500 mb-6 font-bold shadow-glow">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className={`font-display text-2xl font-black uppercase tracking-tight mb-2 ${
                    isLight ? 'text-slate-900' : 'text-slate-100'
                  }`}>
                    BRIEF DISPATCHED
                  </h3>
                  <p className="text-[10px] font-mono text-cyan-500 tracking-widest uppercase mb-4 animate-pulse">
                    REDIRECTING EMAIL SYSTEM // 302_OK
                  </p>

                  <div className={`p-4 rounded-xl border flex gap-2.5 max-w-sm text-left text-[11px] leading-relaxed mb-6 font-mono text-slate-400 ${
                    isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/30 border-white/5'
                  }`}>
                    <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <div>
                      Your consultation details have been synthesized! Dispatch your brief directly to <span className="text-cyan-500 font-bold">seyontovisode2@gmail.com</span> or via <span className="text-emerald-500 font-bold">WhatsApp Chat</span> below.
                    </div>
                  </div>
                  
                  <div className={`max-w-md w-full border p-5 rounded-2xl text-left mb-8 text-xs font-mono space-y-2.5 ${
                    isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/50 border-slate-800/60'
                  }`}>
                    <div className="border-b border-slate-800/40 pb-2 text-[10px] text-slate-500 font-bold">PROPOSED BRIEF SPECS</div>
                    <div><span className="text-slate-500">CLIENT</span>: {formData.name}</div>
                    <div><span className="text-slate-500">REDIRECT TO</span>: seyontovisode2@gmail.com</div>
                    {formData.company && <div><span className="text-slate-500">ORGANIZATION</span>: {formData.company}</div>}
                    {selectedServices.length > 0 && <div><span className="text-slate-500">DISCIPLINES</span>: {selectedServices.join(', ')}</div>}
                    {selectedBudget && <div><span className="text-slate-500">CAPITAL BLOCK</span>: {selectedBudget}</div>}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3.5 w-full max-w-sm justify-center">
                    <a
                      href={`mailto:seyontovisode2@gmail.com?subject=Design Inquiry&body=${encodeURIComponent(`Hi Seyon, \n\nI would like to project-scope with you regarding:\n- Services: ${selectedServices.join(', ')}\n- Budget: ${selectedBudget}\n\nMessage: ${formData.message}`)}`}
                      className={`px-5 py-3.5 border text-[10px] font-bold tracking-widest uppercase rounded-full inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        isLight 
                          ? 'bg-slate-900 border-slate-900 text-white' 
                          : 'bg-white border-white text-slate-900 hover:bg-slate-200'
                      }`}
                    >
                      SEND EMAIL GMAIL
                      <Mail className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href="https://wa.link/zs2go6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3.5 border text-[10px] font-bold tracking-widest uppercase rounded-full inline-flex items-center justify-center gap-1.5 cursor-pointer bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-500"
                    >
                      SEND WHATSAPP CHAT
                      <MessageSquare className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => {
                        setFormData({ name: '', email: '', company: '', message: '' });
                        setSelectedServices([]);
                        setSelectedBudget('');
                        setIsSuccess(false);
                      }}
                      className={`px-5 py-3.5 border text-[10px] font-bold tracking-widest uppercase rounded-full cursor-pointer ${
                        isLight 
                          ? 'border-slate-300 hover:bg-slate-100 text-slate-600' 
                          : 'border-slate-800 text-slate-400 hover:text-cyan-300'
                      }`}
                    >
                      RESET FORM
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
