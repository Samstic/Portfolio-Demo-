export interface Project {
  id: string;
  title: string;
  category: 'Web Development' | 'Full-Stack Apps' | 'AI & Automation' | 'UI/UX';
  description: string;
  longDescription?: string;
  imageSrc: string;
  tags: string[];
  link?: string;
  year: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}
