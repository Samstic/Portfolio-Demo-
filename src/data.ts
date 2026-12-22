import { Project, Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'WEB DEVELOPMENT',
    description: 'Immersive, ultra-high performance full-stack applications engineered for modern web standards and heavy user volume.',
    iconName: 'Globe',
    features: [
      'Tailored Creative & Technical Direction',
      'Ultra-Fast Responsive React & Next.js Systems',
      'State-of-the-art State Synchronizations',
      'Interactive Micro-Animations & Layouts',
      'Frictionless Production Bundling & SEO'
    ]
  },
  {
    id: 'software-engineering',
    title: 'FULL-STACK APPS',
    description: 'Robust server architectures, scalable databases, and tailored API layers optimized for speed, security, and low latency.',
    iconName: 'Compass',
    features: [
      'Secure Node.js & Serverless Architectures',
      'Advanced GraphQL & RESTful API Gateways',
      'Durable Firestore & PostgreSQL Databases',
      'Cloud Integration & Distributed Compute',
      'Real-Time Live Event Sockets & Messaging'
    ]
  },
  {
    id: 'ai-automation',
    title: 'AI & AUTOMATION',
    description: 'Tailored automation engines, intelligence agents, and smart model workflows powering state-of-the-art decision structures.',
    iconName: 'Infinity',
    features: [
      'Gemini LLM Cognitive Integrations',
      'Autonomous Multi-Agent Systems',
      'Vector Databases & Context Search Systems',
      'Background Task Schedulers & Automations',
      'Intelligent Content & Code Generators'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'aether-cognitive-suite',
    title: 'AETHER COGNITIVE SUITE',
    category: 'AI & Automation',
    description: 'A distributed intelligent agent system orchestrating real-time multi-modal AI workflows.',
    longDescription: 'A gorgeous full-stack automation showcase deploying Gemini cognitive orchestrators. It maps system workflows, executes contextual memory retrievals from vector databases, and synchronizes persistent state layers in real-time across multiple client nodes.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgvVBIDOJQe12xDimzSo2chGwitoBk2KDfYA0qPtNjt9PtVlVT1lc3JRVcoQKER7HSSYthAWsO38B8pyaBLVuBBmE1nbS_5nLHcefl0M9khYLvtpRf4dmw_f41B2rQkhS13Kt5zIjVuAZPOMPrb0dYpx1rqaxPJhUTGUf4qKZrCd-S9vfRhHlEi__M7wx8bd8_P_BqzkOoiJZ46mwXcKajSPU7ZVFzIxpEvScBnF6KHIS-cmM7tmtigiv65pLBc-btSOXVraMyx_A_',
    tags: ['Gemini API', 'AI Agents', 'Vector Search', 'React'],
    link: 'https://cognitive.samstic.ch',
    year: '2026'
  },
  {
    id: 'synapse-platform',
    title: 'SYNAPSE INTERACTIVE PLATFORM',
    category: 'Full-Stack Apps',
    description: 'A highly responsive, real-time developer portal displaying live system telemetry and container logs.',
    longDescription: 'An immersive interactive portal displaying server logs, telemetry overlays, and background task outputs. Configured with sharp borders, glassy visual accents, and beautiful custom chart representations.',
    imageSrc: '/src/assets/images/futuristic_glass_mockup_1779748482039.png',
    tags: ['Full-Stack', 'Next.js', 'WebSockets', 'GraphQL'],
    link: 'https://synapse.samstic.ch',
    year: '2026'
  },
  {
    id: 'lumina-compiler',
    title: 'LUMINA HIGH-SPEED COMPILER',
    category: 'Web Development',
    description: 'A lightning-fast, client-side code bundler and hot-module replacement engine.',
    longDescription: 'A custom-built, ultra-high-speed asset bundler compiled to WebAssembly. Features customizable file-graph trees, beautiful visual compilation metrics, and deep static code analysis tools.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDByGSKWOGTrwvsA0RZCug_UQU-X5CJrAEjG8yQQu5dvT8vFBS6c2qMROiBABkoqhtr6QfI8-q8KP1kYPqByOh1mQ37McOz4Kxdbx1vfS3dwL1vjal22idu7KahmBfCuBWNPaK9SaaNWhYAAFszk4h1nZv7KzCEVKGSbiXzVqkuv8esC5S8TISW9vDei3uNdIUdbCFatcZbvSj1QtM1FlNKQ2PPpp-mTpiuDJJw-O-orDHKMRbWX4F6RHzY4Hd-elRR5GyAbL_tEDE',
    tags: ['WebAssembly', 'Rust', 'Vite', 'Build Systems'],
    link: 'https://compiler.samstic.ch',
    year: '2025'
  },
  {
    id: 'chronos-task-engine',
    title: 'CHRONOS CRON MANAGER',
    category: 'AI & Automation',
    description: 'An advanced scheduling dashboard displaying active worker states, execution intervals, and failure recovery logs.',
    longDescription: 'A specialized automation ledger built to schedule and track long-running system triggers. Contains an elegant high-contrast list, instant state overrides, and clean visual indicators for background tasks.',
    imageSrc: '/src/assets/images/brand_identity_cards_1779748501350.png',
    tags: ['Automation', 'Cron Scheduling', 'Node.js', 'System Logs'],
    link: 'https://chronos.samstic.ch',
    year: '2025'
  },
  {
    id: 'abstract-dashboard',
    title: 'AETHER METRICS DASHBOARD',
    category: 'UI/UX',
    description: 'A sophisticated user interface designed for granular cloud resource visualization.',
    longDescription: 'A high-fidelity layout system engineered to manage dynamic workspace nodes, server loads, and live API usage charts. Crafted with premium responsive cards, glowing neon indicator states, and rich CSS transitions.',
    imageSrc: '/src/assets/images/abstract_web_interface_1779748527388.png',
    tags: ['UI/UX', 'Glassmorphic Design', 'Tailwind', 'Responsive Grid'],
    link: 'https://metrics.samstic.ch',
    year: '2026'
  }
];

export const TEAM_STATISTICS = {
  projectsCompleted: '140+',
  countriesServed: '18',
  designAwards: '12',
  agencyFounded: '2020'
};
