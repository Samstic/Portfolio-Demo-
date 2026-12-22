import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data';

export interface StudioProfile {
  studioName: string;
  tagline: string;
  aboutText: string;
  email: string;
  location: string;
  founded: string;
  completedProjects: string;
  countriesServed: string;
  designAwards: string;
  aboutMeName?: string;
  aboutMeTitle?: string;
  aboutMeImage?: string;
  aboutMeImage2?: string;
  aboutMeImage3?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export type ThemeType = 'light' | 'dark';

interface StudioContextType {
  profile: StudioProfile;
  projects: Project[];
  theme: ThemeType;
  faqItems: FAQItem[];
  testimonials: Testimonial[];
  updateProfile: (updated: Partial<StudioProfile>) => void;
  importProfileXMLorJSON: (data: string) => boolean;
  addProject: (project: Omit<Project, 'id'>) => void;
  toggleTheme: () => void;
  deleteUploadedProject: (id: string) => void;
  addFAQItem: (faq: Omit<FAQItem, 'id'>) => void;
  updateFAQItem: (id: string, updated: Partial<FAQItem>) => void;
  deleteFAQItem: (id: string) => void;
  addTestimonial: (testimonial: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: string, updated: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;
}

const DEFAULT_PROFILE: StudioProfile = {
  studioName: 'SAMSTIC',
  tagline: 'SEYON TOVISODE SAMSTIC',
  aboutText: 'You need the best, that\'s where I come in. SEYON TOVISODE SAMSTIC is a high-performance full-stack web development and creative technology laboratory. We build pristine digital installations, premium responsive web applications, and state-of-the-art AI-powered user interfaces.',
  email: 'seyontovisode2@gmail.com',
  location: 'LAGOS, NG',
  founded: '2020',
  completedProjects: '140+',
  countriesServed: '18',
  designAwards: '12',
  aboutMeName: 'Seyon Tovisode',
  aboutMeTitle: 'Principal Full-Stack Developer & Technical Architect',
  aboutMeImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
  aboutMeImage2: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800',
  aboutMeImage3: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800'
};

const DEFAULT_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is your typical project timeline?',
    answer: 'Most high-performance applications take between 3 to 6 weeks of dedicated engineering and design sprint intervals.'
  },
  {
    id: 'faq-2',
    question: 'Do you offer ongoing post-launch maintenance?',
    answer: 'Absolutely. We offer tailored SLAs and active telemetry surveillance maintenance to ensure persistent peak operating performance.'
  },
  {
    id: 'faq-3',
    question: 'What core technology stacks do you deploy?',
    answer: 'We specialize in React, Node.js, TypeScript, Next.js, Tailwind CSS, high-scale Cloud architectures, and bespoke AI Agent frameworks.'
  },
  {
    id: 'faq-4',
    question: 'Are you available for international contracts?',
    answer: 'Yes, our creative agency operates on a fully distributed framework, serving premier organizations globally from Lagos, NG.'
  }
];

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Marcus Thorne',
    role: 'Chief Technology Officer',
    company: 'Nexis Creative',
    content: "Seyon's work is absolute perfection. He turned our complex design architecture into a hyper-fast, beautiful responsive application ahead of schedule.",
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Elena Rostova',
    role: 'VP of Digital Experience',
    company: 'Veloce AG',
    content: "The aesthetic polish and engineering rigor Seyon brings is completely unmatched. A high-fidelity architectural artist.",
    rating: 5
  },
  {
    id: 'test-3',
    name: 'David Adebayo',
    role: 'Founder & Managing Director',
    company: 'ApexLabs',
    content: "We've worked with many developers, but Seyon's attention to details, clean typography, and delivery speed are in an absolute league of their own.",
    rating: 5
  },
  {
    id: 'test-4',
    name: 'Sarah Jenkins',
    role: 'Creative Director',
    company: 'Incase Design Corp',
    content: "A masterclass in modern frontend engineering. Seyon transformed our brand manual into a living, breathing immersive digital work of art.",
    rating: 5
  }
];

const StudioContext = createContext<StudioContextType | undefined>(undefined);

export function StudioProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<StudioProfile>(() => {
    const saved = localStorage.getItem('aether_studio_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.studioName === 'AETHER STUDIO' || parsed.studioName === 'Aether Studio' || parsed.studioName === 'Aether Collective') {
          localStorage.removeItem('aether_studio_profile');
          return DEFAULT_PROFILE;
        }
        if (parsed.aboutText && parsed.aboutText.includes('visual brand manuals')) {
          const migrated = {
            ...parsed,
            aboutText: DEFAULT_PROFILE.aboutText,
            aboutMeTitle: DEFAULT_PROFILE.aboutMeTitle
          };
          localStorage.setItem('aether_studio_profile', JSON.stringify(migrated));
          return migrated;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('aether_studio_projects');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const hasOldProjects = parsed.some((p: any) => p.id === 'lumina-framework' && p.category === 'Web Design');
        if (hasOldProjects) {
          localStorage.setItem('aether_studio_projects', JSON.stringify(PROJECTS));
          return PROJECTS;
        }
        return parsed;
      } catch (e) {
        return PROJECTS;
      }
    }
    return PROJECTS;
  });

  const [theme, setTheme] = useState<ThemeType>(() => {
    const saved = localStorage.getItem('aether_studio_theme') as ThemeType;
    return saved || 'dark';
  });

  const [faqItems, setFaqItems] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem('samstic_studio_faqs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_FAQS;
      }
    }
    return DEFAULT_FAQS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('samstic_studio_testimonials');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_TESTIMONIALS;
      }
    }
    return DEFAULT_TESTIMONIALS;
  });

  // Keep theme synced with document state for global styling classes
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('theme-light', 'theme-dark');
    root.classList.add(`theme-${theme}`);
    localStorage.setItem('aether_studio_theme', theme);
  }, [theme]);

  const addFAQItem = (newFaq: Omit<FAQItem, 'id'>) => {
    const item: FAQItem = {
      ...newFaq,
      id: `faq-${Date.now()}`
    };
    setFaqItems(prev => {
      const updated = [...prev, item];
      localStorage.setItem('samstic_studio_faqs', JSON.stringify(updated));
      return updated;
    });
  };

  const updateFAQItem = (id: string, updated: Partial<FAQItem>) => {
    setFaqItems(prev => {
      const updatedList = prev.map(item => item.id === id ? { ...item, ...updated } : item);
      localStorage.setItem('samstic_studio_faqs', JSON.stringify(updatedList));
      return updatedList;
    });
  };

  const deleteFAQItem = (id: string) => {
    setFaqItems(prev => {
      const filtered = prev.filter(item => item.id !== id);
      localStorage.setItem('samstic_studio_faqs', JSON.stringify(filtered));
      return filtered;
    });
  };

  const addTestimonial = (newTest: Omit<Testimonial, 'id'>) => {
    const item: Testimonial = {
      ...newTest,
      id: `test-${Date.now()}`
    };
    setTestimonials(prev => {
      const updated = [...prev, item];
      localStorage.setItem('samstic_studio_testimonials', JSON.stringify(updated));
      return updated;
    });
  };

  const updateTestimonial = (id: string, updated: Partial<Testimonial>) => {
    setTestimonials(prev => {
      const updatedList = prev.map(item => item.id === id ? { ...item, ...updated } : item);
      localStorage.setItem('samstic_studio_testimonials', JSON.stringify(updatedList));
      return updatedList;
    });
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials(prev => {
      const filtered = prev.filter(item => item.id !== id);
      localStorage.setItem('samstic_studio_testimonials', JSON.stringify(filtered));
      return filtered;
    });
  };

  const updateProfile = (updated: Partial<StudioProfile>) => {
    setProfile(prev => {
      const next = { ...prev, ...updated };
      localStorage.setItem('aether_studio_profile', JSON.stringify(next));
      return next;
    });
  };

  const importProfileXMLorJSON = (data: string): boolean => {
    try {
      // Standardize input, handle simulated JSON
      const parsed = JSON.parse(data);
      const imported: Partial<StudioProfile> = {};
      
      if (parsed.studioName || parsed.name) imported.studioName = parsed.studioName || parsed.name;
      if (parsed.tagline || parsed.title) imported.tagline = parsed.tagline || parsed.title;
      if (parsed.aboutText || parsed.bio) imported.aboutText = parsed.aboutText || parsed.bio;
      if (parsed.email) imported.email = parsed.email;
      if (parsed.location) imported.location = parsed.location;
      if (parsed.completedProjects) imported.completedProjects = parsed.completedProjects;
      if (parsed.countriesServed) imported.countriesServed = parsed.countriesServed;
      if (parsed.designAwards) imported.designAwards = parsed.designAwards;
      if (parsed.founded) imported.founded = parsed.founded;
      if (parsed.aboutMeName) imported.aboutMeName = parsed.aboutMeName;
      if (parsed.aboutMeTitle) imported.aboutMeTitle = parsed.aboutMeTitle;
      if (parsed.aboutMeImage) imported.aboutMeImage = parsed.aboutMeImage;
      if (parsed.aboutMeImage2) imported.aboutMeImage2 = parsed.aboutMeImage2;
      if (parsed.aboutMeImage3) imported.aboutMeImage3 = parsed.aboutMeImage3;

      if (Object.keys(imported).length === 0) return false;

      updateProfile(imported);
      return true;
    } catch (e) {
      // Direct raw XML or text key-value parser for simple strings
      try {
        const lines = data.split('\n');
        const imported: Partial<StudioProfile> = {};
        lines.forEach(line => {
          const separatorIdx = line.indexOf(':');
          if (separatorIdx !== -1) {
            const k = line.slice(0, separatorIdx).trim().toLowerCase();
            const v = line.slice(separatorIdx + 1).trim();
            if (k === 'studio' || k === 'studioname' || k === 'name') imported.studioName = v;
            if (k === 'tagline' || k === 'subtitle') imported.tagline = v;
            if (k === 'about' || k === 'bio' || k === 'abouttext') imported.aboutText = v;
            if (k === 'email') imported.email = v;
            if (k === 'location') imported.location = v;
            if (k === 'projects' || k === 'completed') imported.completedProjects = v;
            if (k === 'awards') imported.designAwards = v;
          }
        });

        if (Object.keys(imported).length > 0) {
          updateProfile(imported);
          return true;
        }
      } catch (err) {
        // Fallback fail
      }
      return false;
    }
  };

  const addProject = (newProj: Omit<Project, 'id'>) => {
    const target: Project = {
      ...newProj,
      id: `custom-${Date.now()}`
    };
    setProjects(prev => {
      const updated = [target, ...prev];
      localStorage.setItem('aether_studio_projects', JSON.stringify(updated));
      return updated;
    });
  };

  const deleteUploadedProject = (id: string) => {
    // Prevent deleting default hardcoded works unless desired, but allow custom deletion
    setProjects(prev => {
      const filtered = prev.filter(p => p.id !== id);
      localStorage.setItem('aether_studio_projects', JSON.stringify(filtered));
      return filtered;
    });
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <StudioContext.Provider value={{
      profile,
      projects,
      theme,
      faqItems,
      testimonials,
      updateProfile,
      importProfileXMLorJSON,
      addProject,
      toggleTheme,
      deleteUploadedProject,
      addFAQItem,
      updateFAQItem,
      deleteFAQItem,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial
    }}>
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const context = useContext(StudioContext);
  if (!context) {
    throw new Error('useStudio must be used within a StudioProvider');
  }
  return context;
}
