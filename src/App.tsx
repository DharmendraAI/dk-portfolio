import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Code2,
  Database,
  BarChart3,
  Wrench,
  Globe,
  ExternalLink,
  X,
  ChevronRight,
  Award,
  Briefcase,
  GraduationCap,
  Send,
  CheckCircle2,
  Menu,
  Terminal,
  Sparkles,
  FileText,
  Layers,
  ShieldCheck,
  Eye,
  Server
} from 'lucide-react';

// ==========================================
// TYPES
// ==========================================

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  accent: string;
  badgeColor: string;
  icon: React.ComponentType<{ className?: string }>;
  tech: string[];
  summary: string;
  highlights: string[];
  github: string;
  live: string | null;
}

interface ToastState {
  message: string;
  type: 'success' | 'error';
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

// ==========================================
// DATA SECTION (Derived from Resume & GitHub)
// ==========================================

const PROFILE = {
  name: 'Dharmendra Kumar',
  initials: 'DK',
  role: 'Software Developer | MERN Stack & Python Enthusiast',
  tagline:
    'B.Voc Software Development student (SGPA 9.5) building database-driven web applications, AI/Computer Vision systems, and data analytics solutions.',
  location: 'Unnao, Uttar Pradesh, India',
  email: 'humdharmendra@gmail.com',
  phone: '+91 7318313568',
  phoneRaw: '7318313568',
  github: 'https://github.com/DharmendraAI/',
  linkedin: 'https://linkedin.com/in/dharmendra-kumar78',
  photoUrl: './profile.jpeg',
  objective:
    'Software Development student (B.Voc, SGPA 9.5) with hands-on experience building database-driven applications in Python, MySQL, and PHP, plus working knowledge of the MERN stack (MongoDB, Express.js, React, Node.js), FastAPI, PostgreSQL, OpenCV, and data analytics (Pandas, Power BI, Tableau). Passionate about writing clean code, designing relational schemas, and solving real-world problems through production-ready software.',
  stats: [
    { label: 'SGPA (4th Sem)', value: '9.5' },
    { label: 'Major Projects', value: '5+' },
    { label: 'Internships', value: '4' },
    { label: 'Certifications', value: '3' }
  ],
  languages: [
    { name: 'Hindi', level: 'Proficient & Fluent Speaking', pct: 98 },
    { name: 'English', level: 'Good Written & Conversational', pct: 80 }
  ]
};

const SKILL_CATEGORIES = [
  {
    id: 'all',
    label: 'All Skills',
    icon: Layers,
    items: [] as string[]
  },
  {
    id: 'languages',
    label: 'Languages',
    icon: Code2,
    items: ['Python', 'Java', 'C', 'PHP']
  },
  {
    id: 'web',
    label: 'Web & MERN',
    icon: Globe,
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'FastAPI']
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: Database,
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLAlchemy', 'PyMySQL']
  },
  {
    id: 'analytics',
    label: 'Data Analytics & ML',
    icon: BarChart3,
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'scikit-learn', 'EDA', 'Data Visualization', 'Power BI', 'Tableau']
  },
  {
    id: 'cv',
    label: 'Computer Vision',
    icon: Eye,
    items: ['OpenCV', 'face_recognition', 'Tkinter GUI']
  },
  {
    id: 'tools',
    label: 'Tools & Dev',
    icon: Wrench,
    items: ['VS Code', 'MySQL Workbench', 'pgAdmin', 'Jupyter Notebook', 'Git / GitHub', 'IDLE', 'MS Office']
  }
];

const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack / MERN & AI',
  'AI / Computer Vision',
  'Python / Core',
  'Data Analytics'
];

const PROJECTS: Project[] = [
  {
    id: 'cyberrakshak',
    title: 'CyberRakshak AI',
    subtitle: 'Cyber Fraud Detection & Awareness Platform',
    category: 'Full-Stack / MERN & AI',
    accent: 'from-cyan-500/20 to-indigo-500/20',
    badgeColor: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30',
    icon: ShieldCheck,
    tech: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'SQLAlchemy', 'JavaScript'],
    summary:
      'A full-stack web application designed to analyze suspicious messages, detect potential cyber-fraud patterns, and track historical fraud cases with an interactive analytics dashboard.',
    highlights: [
      'Built REST APIs using FastAPI for fraud analysis, case management, and historical data tracking.',
      'Integrated PostgreSQL with SQLAlchemy ORM to persist fraud cases, categories, and analysis history.',
      'Developed an interactive React.js dashboard featuring real-time statistics, fraud risk distribution, and analytical insights.',
      'Designed dedicated responsive modules for message scanning, case logs, history, and awareness analytics.'
    ],
    github: 'https://github.com/DharmendraAI/',
    live: null
  },
  {
    id: 'face-attendance',
    title: 'Face Recognition & Smart Attendance System',
    subtitle: 'Real-Time Computer Vision Attendance App',
    category: 'AI / Computer Vision',
    accent: 'from-emerald-500/20 to-cyan-500/20',
    badgeColor: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30',
    icon: Eye,
    tech: ['Python', 'Tkinter', 'OpenCV', 'face_recognition', 'MySQL', 'NumPy', 'PyMySQL'],
    summary:
      'A GUI-based smart attendance system powered by real-time webcam facial recognition, admin authentication, and MySQL database storage with duplicate prevention.',
    highlights: [
      'Developed a desktop GUI application with secure admin authentication, student registration, and facial encoding pipeline.',
      'Implemented real-time webcam face recognition using OpenCV and face_recognition to automatically mark attendance.',
      'Integrated MySQL via PyMySQL to store attendance records (name, date, time) with duplicate-attendance prevention logic.',
      'Built an interactive admin records viewer to search, filter, and review stored attendance logs.'
    ],
    github: 'https://github.com/DharmendraAI/',
    live: null
  },
  {
    id: 'student-ms',
    title: 'Student Management System',
    subtitle: 'Relational Database CRUD Application',
    category: 'Python / Core',
    accent: 'from-indigo-500/20 to-purple-500/20',
    badgeColor: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/30',
    icon: Database,
    tech: ['Python', 'MySQL', 'CRUD', 'SQL'],
    summary:
      'A streamlined database-driven application with a clean user interface to add, edit, delete, and instantly search student records backed by MySQL.',
    highlights: [
      'Engineered complete CRUD operations (Create, Read, Update, Delete) with instant record search.',
      'Used a normalized relational MySQL schema to ensure data integrity and consistency.',
      'Designed user-friendly workflows for fast data entry and administrative management.'
    ],
    github: 'https://github.com/DharmendraAI/',
    live: null
  },
  {
    id: 'hotel-ms',
    title: 'Hotel Management System',
    subtitle: 'OOP-Based Booking & Billing Engine',
    category: 'Python / Core',
    accent: 'from-amber-500/20 to-orange-500/20',
    badgeColor: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
    icon: Terminal,
    tech: ['Python', 'OOP', 'Billing Logic'],
    summary:
      'A console-based Object-Oriented Programming application managing customer profiles, room bookings, and automated multi-service billing.',
    highlights: [
      'Architected modular Python classes applying core OOP principles (encapsulation, methods, state management).',
      'Built billing modules for restaurant, laundry, and gaming services.',
      'Implemented automatic final bill generation inclusive of applicable service charges.'
    ],
    github: 'https://github.com/DharmendraAI/',
    live: null
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics Dashboard Suite',
    subtitle: 'Exploratory Data Analysis & Visualization',
    category: 'Data Analytics',
    accent: 'from-pink-500/20 to-indigo-500/20',
    badgeColor: 'text-pink-300 bg-pink-500/10 border-pink-500/30',
    icon: BarChart3,
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'EDA', 'Power BI'],
    summary:
      'A collection of comprehensive Exploratory Data Analysis (EDA) notebooks and visual dashboards across Titanic, Udemy Courses, Movies, and Netflix datasets.',
    highlights: [
      'Cleaned, transformed, and analyzed multi-domain real-world datasets using Pandas and NumPy.',
      'Uncovered key trends, correlations, and distributions using Matplotlib and Seaborn visualizations.',
      'Structured insights into clear visual storytelling dashboards for quick decision-making.'
    ],
    github: 'https://github.com/DharmendraAI/',
    live: null
  }
];

const INTERNSHIPS = [
  {
    role: 'Software Development Intern',
    company: 'Code Orbit',
    period: 'Internship',
    description:
      'Contributed to software development workflows, problem solving, and building clean, maintainable application modules.'
  },
  {
    role: 'Frontend Development Intern',
    company: 'Sqrock IT Solutions',
    period: 'Internship',
    description:
      'Designed and implemented responsive user interfaces using modern HTML5, CSS3, and JavaScript best practices.'
  },
  {
    role: 'SQL Intern',
    company: 'TechnGlobal',
    period: 'Internship',
    description:
      'Worked on relational database querying, data filtering, joins, and schema optimization using SQL.'
  },
  {
    role: 'ML Intern',
    company: 'InternShala',
    period: 'Internship',
    description:
      'Worked on data cleaning and ML model training on raw datasets, handling outliers to achieve strong accuracy and performance.'
  }
];

const CERTIFICATIONS = [
  {
    title: 'MySQL Database Management',
    issuer: 'Skill Course Academy',
    details:
      'Completed hands-on training in relational database management, complex SQL queries, joins, subqueries, aggregate functions, data integrity, and table relationships.'
  },
  {
    title: 'Python Programming',
    issuer: 'Skill Course Academy',
    details:
      'Completed practical training covering core Python programming, Object-Oriented Programming (OOP), data structures, file handling, debugging, and problem-solving.'
  },
  {
    title: 'MERN Stack',
    issuer: 'Barronz Learning Academy',
    details:
      'Completed practical training in full-stack development with MongoDB, Express.js, React.js, and Node.js—covering UI design, backend APIs, and database management.'
  }
];

const EDUCATION = [
  {
    degree: 'B.Voc in Software Development',
    institution: 'Sunrise Institute of Engineering Technology & Management',
    location: 'Unnao',
    period: '2024 – Present',
    score: 'SGPA: 9.5 (4th Semester)',
    highlight: true
  },
  {
    degree: 'Intermediate (12th)',
    institution: 'Maya Devi Inter College Tapkapur',
    location: 'Gursahayganj',
    period: '2022',
    score: '72.4%',
    highlight: false
  },
  {
    degree: 'High School (10th)',
    institution: 'Maya Devi Inter College Tapkapur',
    location: 'Gursahayganj',
    period: '2020',
    score: '81.5%',
    highlight: false
  }
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState('all');
  const [activeProjectFilter, setActiveProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [imgError, setImgError] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Scroll listener for navbar translucency
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filtered projects
  const filteredProjects =
    activeProjectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeProjectFilter);

  // Filtered skill categories
  const visibleSkillGroups =
    activeSkillTab === 'all'
      ? SKILL_CATEGORIES.filter((c) => c.id !== 'all')
      : SKILL_CATEGORIES.filter((c) => c.id === activeSkillTab);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  // Contact Form submit handler (Simulated MERN API call)
  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast('Please fill in your name, email, and message.', 'error');
      return;
    }
    setFormSubmitting(true);
    setTimeout(() => {
      setFormSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      showToast('Message sent successfully! I will get back to you soon.', 'success');
    }, 900);
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden relative">
      {/* Subtle Ambient Background Grid & Glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />
      <div className="pointer-events-none fixed top-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] z-0" />
      <div className="pointer-events-none fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px] z-0" />

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl border backdrop-blur-xl shadow-2xl transition-all duration-300 ${
            toast.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-950/90 border-rose-500/40 text-rose-200'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-2 text-slate-400 hover:text-white"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0a0f]/85 backdrop-blur-lg border-b border-white/10 shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-1.5 group"
          >
            <span className="text-cyan-400 font-mono">&lt;DK /&gt;</span>
            <span className="hidden sm:inline text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors">
              Dharmendra Kumar
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-cyan-500/20"
            >
              <FileText className="w-4 h-4" />
              Hire Me
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0e0e16]/95 backdrop-blur-xl border-b border-white/10 px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ================= HERO SECTION ================= */}
        <section id="hero" className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
              {/* Left Text Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-cyan-300 mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Internships &amp; Entry-Level Roles
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                  Hi, I&apos;m{' '}
                  <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent">
                    {PROFILE.name}
                  </span>
                </h1>

                <p className="mt-4 text-lg sm:text-xl font-medium text-slate-300">
                  {PROFILE.role}
                </p>

                <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  {PROFILE.tagline}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  {PROFILE.location}
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-sm hover:opacity-90 transition-all shadow-lg shadow-cyan-500/25"
                  >
                    View Projects
                    <ChevronRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all"
                  >
                    Contact Me
                  </a>
                </div>

                {/* Social Icon Row */}
                <div className="mt-8 flex items-center justify-center lg:justify-start gap-3">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                  <a
                    href={`tel:${PROFILE.phoneRaw}`}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all"
                    aria-label="Phone"
                  >
                    <Phone className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Right Profile Photo Frame */}
              <div className="relative shrink-0">
                <div className="w-64 h-[460px] sm:w-72 sm:h-[520px] lg:w-80 lg:h-[580px] rounded-2xl p-1 bg-gradient-to-tr from-cyan-400 via-emerald-400 to-indigo-500 shadow-2xl shadow-cyan-500/20">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-slate-900 flex items-center justify-center relative">
                    {!imgError ? (
                      <img
                        src={PROFILE.photoUrl}
                        alt={PROFILE.name}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-4">
                        <span className="text-6xl font-black bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent font-mono">
                          {PROFILE.initials}
                        </span>
                        <span className="mt-2 text-xs text-slate-400">
                          Drop photo as profile.jpg
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                {/* Floating Stack Badge */}
                <div className="absolute -bottom-3 -right-3 px-3.5 py-2 rounded-xl bg-[#0e0e16]/95 border border-white/15 backdrop-blur-md shadow-xl flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-white">MERN &amp; Python</span>
                </div>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-center hover:border-cyan-400/30 transition-colors"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              eyebrow="Introduction"
              title="About Me"
              subtitle="Building reliable, data-driven software with modern web & Python technologies."
            />

            <div className="mt-10 grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-cyan-400" />
                  Career Objective
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {PROFILE.objective}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['MERN Stack', 'Python Developer', 'SQL & Databases', 'Computer Vision', 'Data Analytics'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-emerald-400" />
                    Languages
                  </h3>
                  <div className="space-y-4">
                    {PROFILE.languages.map((lang) => (
                      <div key={lang.name}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-medium text-white">{lang.name}</span>
                          <span className="text-xs text-slate-400">{lang.level}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                            style={{ width: `${lang.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 text-xs text-slate-400 flex items-center gap-2">
                  <Server className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Full-stack ready: REST APIs, relational &amp; NoSQL DBs.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SKILLS SECTION ================= */}
        <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              eyebrow="Capabilities"
              title="Technical Skills"
              subtitle="A well-rounded toolkit spanning Full-Stack MERN, Python, Databases, and Data Analytics."
            />

            {/* Skill Category Filter Tabs */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {SKILL_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = activeSkillTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveSkillTab(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all border ${
                      active
                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50 shadow-sm shadow-cyan-500/20'
                        : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Skill Cards Grid */}
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleSkillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.id}
                    className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-cyan-400/30 transition-all group"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-semibold text-white">{group.label}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-slate-200 border border-white/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= PROJECTS SECTION ================= */}
        <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              eyebrow="Portfolio"
              title="Featured Projects"
              subtitle="Selected software, AI/Computer Vision, and analytics projects from my GitHub."
            />

            {/* Project Filter Buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {PROJECT_CATEGORIES.map((category) => {
                const active = activeProjectFilter === category;
                return (
                  <button
                    key={category}
                    onClick={() => setActiveProjectFilter(category)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all border ${
                      active
                        ? 'bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 text-white border-cyan-400/50'
                        : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Project Cards Grid */}
            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => {
                const Icon = project.icon;
                return (
                  <div
                    key={project.id}
                    className="flex flex-col rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden hover:border-cyan-400/40 transition-all group"
                  >
                    {/* Card Top Banner */}
                    <div
                      className={`h-28 p-5 bg-gradient-to-br ${project.accent} border-b border-white/5 flex items-start justify-between`}
                    >
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${project.badgeColor}`}
                      >
                        {project.category}
                      </span>
                      <div className="p-2 rounded-xl bg-black/30 text-white backdrop-blur-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-400 mt-1">{project.subtitle}</p>
                      <p className="mt-3 text-sm text-slate-300 leading-relaxed flex-1">
                        {project.summary}
                      </p>

                      {/* Tech Badges */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/5 text-slate-300 border border-white/10"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/5 text-slate-400">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 transition-colors"
                        >
                          View Details
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          GitHub
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE & CERTIFICATIONS ================= */}
        <section id="experience" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              eyebrow="Journey"
              title="Experience & Certifications"
              subtitle="Hands-on internships and industry-recognized technical training."
            />

            <div className="mt-10 grid lg:grid-cols-2 gap-8">
              {/* Internships Column */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-cyan-400" />
                  Internships
                </h3>
                <div className="space-y-4 border-l border-white/10 pl-5 ml-2">
                  {INTERNSHIPS.map((item) => (
                    <div
                      key={item.company}
                      className="relative p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-cyan-400/30 transition-colors"
                    >
                      <span className="absolute -left-[27px] top-6 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-[#0a0a0f]" />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base font-semibold text-white">{item.role}</h4>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-emerald-400 mt-1">{item.company}</p>
                      <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications Column */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-400" />
                  Certifications
                </h3>
                <div className="space-y-4">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-emerald-400/30 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-base font-semibold text-white">{cert.title}</h4>
                          <p className="text-sm font-medium text-emerald-400 mt-0.5">
                            {cert.issuer}
                          </p>
                        </div>
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                          <Award className="w-5 h-5" />
                        </div>
                      </div>
                      <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {cert.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= EDUCATION SECTION ================= */}
        <section id="education" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              eyebrow="Academics"
              title="Education"
              subtitle="Strong academic foundation in Software Development and Computer Science."
            />

            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className={`p-6 rounded-2xl border backdrop-blur-md transition-all ${
                    edu.highlight
                      ? 'bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border-cyan-400/40'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-slate-200">
                      {edu.period}
                    </span>
                    <GraduationCap
                      className={`w-5 h-5 ${edu.highlight ? 'text-cyan-400' : 'text-slate-400'}`}
                    />
                  </div>
                  <h3 className="text-base font-bold text-white">{edu.degree}</h3>
                  <p className="text-sm text-slate-300 mt-1">{edu.institution}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{edu.location}</p>
                  <div className="mt-4 pt-3 border-t border-white/10 text-sm font-semibold text-emerald-400">
                    {edu.score}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              eyebrow="Get in Touch"
              title="Contact Me"
              subtitle="Have an opportunity, internship, or project idea? Let's connect."
            />

            <div className="mt-10 grid lg:grid-cols-5 gap-8">
              {/* Contact Info Cards */}
              <div className="lg:col-span-2 space-y-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Email</div>
                    <div className="text-sm font-medium text-white break-all">{PROFILE.email}</div>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/40 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Phone</div>
                    <div className="text-sm font-medium text-white">{PROFILE.phone}</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Location</div>
                    <div className="text-sm font-medium text-white">{PROFILE.location}</div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-slate-200 hover:text-white hover:border-cyan-400/40 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-slate-200 hover:text-white hover:border-cyan-400/40 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Interactive Contact Form */}
              <form
                onSubmit={handleContactSubmit}
                className="lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Rahul Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="rahul@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Software Developer Opportunity"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-all shadow-lg shadow-cyan-500/20"
                  >
                    <Send className="w-4 h-4" />
                    {formSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                  <span className="text-[11px] text-slate-500">
                    Ready to connect with Express/MongoDB <code className="text-cyan-400">/api/contact</code>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-4 text-center text-xs sm:text-sm text-slate-400">
        <p>
          &copy; 2026 <span className="text-white font-semibold">{PROFILE.name}</span>. Built with
          React &amp; Tailwind CSS.
        </p>
      </footer>

      {/* ================= PROJECT DETAIL MODAL ================= */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#11111b] border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className={`p-6 bg-gradient-to-r ${selectedProject.accent} border-b border-white/10 flex items-start justify-between gap-4`}
            >
              <div>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-2 ${selectedProject.badgeColor}`}
                >
                  {selectedProject.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg bg-black/30 text-slate-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Overview
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.summary}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Key Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 text-cyan-200 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-white/10 bg-black/20 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                Close
              </button>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <Github className="w-4 h-4" />
                View on GitHub
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// REUSABLE SECTION HEADER
// ==========================================

function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
        {eyebrow}
      </span>
      <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-sm sm:text-base text-slate-400">{subtitle}</p>}
    </div>
  );
}

const Github = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);