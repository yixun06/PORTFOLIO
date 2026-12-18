import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  ExternalLink,
  Download,
  Code2,
  Database,
  Smartphone,
  Globe,
  Award,
  BookOpen,
  ArrowRight,
  Menu,
  X,
  Layers,
  Star,
  Terminal,
  Coffee,
  Trash2,
} from 'lucide-react';
import JourneyGallery from './components/JourneyGallery';
import type { JourneyItem } from './components/JourneyLightbox';
import SmartPocketSpotlight from './components/SmartPocketSpotlight';
import ProjectsShowcase from './components/ProjectsShowcase';
import TechnicalArsenal from './components/TechnicalArsenal';
import { SiPython, SiStreamlit, SiPostgresql, SiSqlalchemy, SiLinux, SiReact, SiFastapi, SiDocker } from 'react-icons/si';

// Base URL for GitHub Pages subdirectory deployment
const BASE_URL = '/PORTFOLIO/';
const SMART_POCKET_LINKEDIN_POST = 'https://www.linkedin.com/posts/khew0328_smartpocket-finalyearproject-goldaward-ugcPost-7476619408979808256-0ckX/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFnHAgUBy77INWYhO4yuvL8ibbb8iJ5EXpM';
const SMART_POCKET_WEB_APP = 'https://smart-pocket-sooty-psi.vercel.app/#/dashboard';
const SMART_POCKET_APK = 'https://github.com/yixun06/SMART-POCKET/releases/latest/download/app-release.apk';

type ProjectCategory = 'Mobile App' | 'Native Android App' | 'E-commerce Web' | 'Web Forms System' | 'Content Platform' | 'Full Stack Web';
export type ProjectItem = {
  title: string;
  date: string;
  category: ProjectCategory;
  desc: string;
  tech: string[];
  demoUrl: string | null;
  demoLabel?: string;
  githubUrl: string | null;
  featured: boolean;
  myPart?: string[];
  teamPart?: string[];
  codeLines?: string[];
};

// ─── Floating Cursor Glow ───────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const step = target / 40;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
          }, 30);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, idx, featured }: { project: ProjectItem; idx: number; featured: boolean }) {
  const [hovered, setHovered] = useState(false);

  const categoryIcons: Record<ProjectCategory, React.ReactNode> = {
    'Mobile App': <Smartphone size={12} />,
    'Native Android App': <Smartphone size={12} />,
    'E-commerce Web': <Globe size={12} />,
    'Web Forms System': <Terminal size={12} />,
    'Content Platform': <BookOpen size={12} />,
    'Full Stack Web': <Layers size={12} />,
  };
  const hasContributionDetails = Boolean(project.myPart?.length || project.teamPart?.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`group relative flex flex-col bg-slate-900/50 rounded-2xl border overflow-hidden transition-all duration-300
        ${featured
          ? 'border-indigo-500/40 shadow-xl shadow-indigo-500/10 lg:col-span-2'
          : 'border-slate-800 hover:border-slate-600'}`}
    >
      {/* Top accent bar */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-left"
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {project.title === 'CarGo' && (
        <img src={`${BASE_URL}cargo-screenshots/01-booking-page.png`} alt="CarGo car booking page" loading="lazy" width={1895} height={948} className="aspect-video w-full object-cover object-top" />
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-6 py-4 text-xs text-slate-300">
        <span className="inline-flex items-center gap-2">{categoryIcons[project.category]} {project.category}</span>
        <span>{project.date}</span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6">
        <h3 className={`font-bold text-white mb-2 tracking-tight group-hover:text-indigo-400 transition-colors ${featured ? 'text-2xl' : 'text-xl'}`}>
          {project.title}
        </h3>
        <p className={`text-slate-400 leading-relaxed mb-5 flex-grow ${featured ? 'text-base' : 'text-sm'}`}>
          {project.desc}
        </p>

        {hasContributionDetails && (
          <details className="mb-5 border-y border-slate-800/60 py-4">
            <summary className="cursor-pointer font-semibold text-indigo-200">View contributions</summary>
            <div className="mt-4 space-y-4">
            {project.myPart?.length ? (
              <div>
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.22em] text-emerald-400">My part</p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300">
                  {project.myPart.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.teamPart?.length ? (
              <div>
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">Team part</p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-slate-400">
                  {project.teamPart.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            </div>
          </details>
        )}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t: string) => (
            <span key={t} className="text-[11px] font-mono text-slate-400 border border-slate-700/60 bg-slate-800/50 px-2.5 py-1 rounded-md hover:border-indigo-500/40 hover:text-indigo-300 transition-colors">
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        {project.demoUrl || project.githubUrl ? (
          <div className="flex items-center gap-4 flex-wrap pt-4 border-t border-slate-800/50">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer"
                className="inline-flex items-center space-x-2 text-sm font-bold text-white hover:text-indigo-400 transition-colors group/link">
                <ExternalLink size={14} className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
                <span>{project.demoLabel ?? 'Live Demo'}</span>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors group/link">
                <Github size={14} className="group-hover/link:-translate-y-0.5 transition-transform" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        ) : (
          <div className="flex items-center space-x-2 pt-4 border-t border-slate-800/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-sm text-slate-500 italic">In Development</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const EMAIL_ADDRESS = 'yixunkhew0328@gmail.com';
  const EMAIL_COMPOSE_URL = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent('Portfolio Inquiry')}`;
  const [emailCopyStatus, setEmailCopyStatus] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileImageError, setProfileImageError] = useState(false);
  const [portraitPrankPhase, setPortraitPrankPhase] = useState<'ready' | 'not-found' | 'prank'>('ready');
  const [portraitDragging, setPortraitDragging] = useState(false);
  const portraitDragX = useMotionValue(0);
  const portraitTilt = useTransform(portraitDragX, [-42, 190], [-7, 11]);

  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const startPortraitPrank = () => {
    setPortraitPrankPhase('not-found');
  };

  useEffect(() => {
    if (portraitPrankPhase === 'ready') return;
    const timer = window.setTimeout(() => {
      setPortraitPrankPhase(portraitPrankPhase === 'not-found' ? 'prank' : 'ready');
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [portraitPrankPhase]);

  useEffect(() => {
    if (portraitPrankPhase === 'ready') return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPortraitPrankPhase('ready');
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [portraitPrankPhase]);

  const navItems = ['Home', 'Projects', 'Skills', 'Education', 'Experience', 'Contact'];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'projects', 'skills', 'education', 'experience', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 180) current = section;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => { window.removeEventListener('scroll', handleScroll); window.removeEventListener('resize', handleScroll); };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileMenuOpen]);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    window.location.hash = id;
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };
  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  const projects: ProjectItem[] = [
    {
      title: 'Smart Water Filter Monitoring App',
      date: '2026',
      category: 'Native Android App',
      desc: 'Android application connecting community fault reporting with operator maintenance workflows.',
      tech: ['Java', 'Android Studio', 'Firebase Auth', 'Cloud Firestore', 'XML UI', 'GPS'],
      demoUrl: 'https://drive.google.com/file/d/1qkDx-Vn3bos_3jsCySAN3oZ4OTNO7Upa/view?usp=drive_link',
      demoLabel: 'Demo Video',
      githubUrl: 'https://github.com/yixun06/Water-Filter-Monitoring-App',
      featured: true,
      myPart: [
        'Fault Report: GPS capture, evidence image compression, realtime status/search filters, and role-based fault visibility.',
        'Maintenance Calendar: marked scheduled dates, Firestore realtime events, operator updates, and community/operator/admin visibility.',
        'Auth support: Firebase login/signup, role profile lookup, local session handling, and dashboard fault statistics.',
      ],
      teamPart: [
        'Sharvindraa: Filter Maintenance Alert and User Profile.',
        'Afrina: Usage Monitoring and Water Quality Monitoring.',
        'Irdina: Community Notification and Administrator Dashboard.',
      ],
      codeLines: [
        'FirebaseAuth.signInWithEmailAndPassword(email, password);',
        'db.collection("fault_reports").addSnapshotListener(...);',
        'calendar.render(maintenance_events);',
        '// Android + Firebase workflow',
      ],
    },
    {
      title: 'CarGo',
      date: 'Oct 2025 – Dec 2025',
      category: 'Full Stack Web',
      desc: 'A full-stack car rental platform with booking management, admin dashboard, and live demo deployment on ASP.NET.',
      tech: ['ASP.NET', 'C#', 'SQL Server', 'HTML/CSS', 'JavaScript'],
      demoUrl: 'http://cargo.runasp.net/',
      githubUrl: 'https://github.com/yixun06/CARGO_WEBSITE',
      featured: false,
    },
    {
      title: 'EcoMart',
      date: 'Oct 2024 – Dec 2024',
      category: 'E-commerce Web',
      desc: 'An eco-focused e-commerce platform with authentication, product browsing, cart operations, and full checkout flow.',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      demoUrl: null,
      githubUrl: 'https://github.com/yixun06/ECOMART_WEBSITE',
      featured: false,
    },
    {
      title: 'Sport Court Booking',
      date: 'Oct 2025 – Nov 2025',
      category: 'Web Forms System',
      desc: 'A court reservation platform streamlining booking workflows, scheduling visibility, and user-facing request management.',
      tech: ['ASP.NET', 'C#', 'SQL Server', 'Web Forms'],
      demoUrl: null,
      githubUrl: 'https://github.com/yixun06/SPORTCOURT_BOOKING',
      featured: false,
    },
    {
      title: 'Tech News Portal',
      date: 'Oct 2025 – Nov 2025',
      category: 'Content Platform',
      desc: 'A structured news portal focused on content organization, category navigation, and maintainable ASP.NET page workflows.',
      tech: ['ASP.NET', 'C#', 'SQL Server', 'HTML/CSS'],
      demoUrl: null,
      githubUrl: 'https://github.com/yixun06/TECHNEWSPORTAL_WEBSITE',
      featured: false,
    },
  ];

  const smartPocketJourney: JourneyItem[] = [
    {
      image: `${BASE_URL}awards/smart-pocket-award-portrait.png`,
      date: 'June 2026',
      stage: 'Award Ceremony',
      title: 'A Proud Exhibition Finish',
      description: 'Celebrating Smart Pocket with the Gold Award and Best of the Best Award at the Final Year Project Exhibition.',
      alt: 'Khew Yi Xun holding the Smart Pocket Gold Award, Best of the Best certificates, and exhibition medal at the Faculty of Computing',
      objectPosition: 'center 34%',
    },
    {
      image: `${BASE_URL}awards/smart-pocket-awards-display.png`,
      date: 'June 2026',
      stage: 'Recognition',
      title: 'Two Awards, One Meaningful Milestone',
      description: 'The Gold Award and Best of the Best certificates, medal, and exhibition gift marking the conclusion of months of refinement.',
      alt: 'Smart Pocket Gold Award and Best of the Best certificates displayed with an exhibition medal and congratulatory gift',
      objectPosition: 'center 68%',
    },
  ];

  const achievements = [
    { title: 'Best of the Best Award', event: 'Smart Pocket — Final Year Project Exhibition 2025/2026' },
    { title: 'Gold Award', event: 'Smart Pocket — Final Year Project Exhibition 2025/2026' },
    { title: 'Gold Award', event: 'EzPark Mobile Prototype — Youth Entrepreneurship Challenge (YEC), FIMEx 2025' },
    { title: "Dean's List", event: 'Diploma in Computer Science · 3 consecutive semesters' },
    { title: 'Team Leader', event: 'Liaison Team, Chinese Debate Competition (2025)' },
    { title: 'President', event: '1st Kluang Company Boys\' Brigade (2023)' },
    { title: 'Committee Member', event: 'Judging Team, UMPSA × HUAWEI AppGallery Mobile App Competition' },
  ];

  return (
    <div className="min-h-screen bg-[#080810] text-slate-200 font-sans overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-200">

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-left"
        style={{ scaleX: scrollYProgress }}
      />


      {/* ── NAV ─────────────────────────────────────────── */}
      <nav aria-label="Main navigation" className={`floating-nav fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 ${scrolled ? 'floating-nav-scrolled' : ''}`}>
        <div className="relative z-10 mx-auto flex min-h-[64px] items-center justify-between gap-3 px-3 sm:px-4">
          <motion.a
            href="#home"
            className="nav-brand flex items-center space-x-3 z-50"
          >
            <div className="nav-brand-mark w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm text-white select-none">KX</div>
            <span className="text-base font-bold tracking-tight text-white hidden lg:block">
              Khew Yi Xun<span className="text-indigo-500">.</span>
            </span>
          </motion.a>

          {/* Desktop nav */}
          <div className="nav-segments hidden lg:flex items-center gap-0.5">
            {navItems.map(item => {
              const id = item.toLowerCase();
              const isActive = activeSection === id;
              return (
                <a
                  key={item}
                  href={`#${id}`}
                  aria-current={isActive ? "location" : undefined}
                  className="nav-link relative inline-flex min-h-11 items-center px-3 lg:px-4 text-xs font-semibold uppercase"
                >
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={reduceMotion ? undefined : 'nav-active-glass'}
                      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                      className="nav-active-glass"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => scrollTo('contact')}
              className="nav-contact hidden lg:flex min-h-11 items-center space-x-2 text-white px-5 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Hire Me</span>
              <ArrowRight size={14} />
            </motion.button>

            <button
              className="nav-menu-toggle lg:hidden z-50 flex h-11 w-11 items-center justify-center text-white transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#080810]/98 backdrop-blur-2xl flex flex-col justify-center items-center lg:hidden overflow-y-auto py-24"
          >
            <div className="flex flex-col items-center space-y-6">
              {navItems.map((item, i) => (
                <motion.a
                  href={`#${item.toLowerCase()}`}
                  key={item}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-3xl font-black tracking-tight transition-colors
                    ${activeSection === item.toLowerCase() ? 'text-indigo-400' : 'text-slate-300 hover:text-white'}`}
                >
                  {item}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollTo('contact')}
                className="mt-4 flex items-center space-x-2 bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-500/30"
              >
                <span>Let's Talk</span>
                <ArrowRight size={20} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* ── HERO ───────────────────────────────────────── */}
        <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
          {/* Background orbs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-16 right-0 w-[600px] h-[600px] bg-indigo-900/15 rounded-full blur-[120px]" />
            <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px]" />
          </div>

          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

          <motion.div
            style={reduceMotion ? undefined : { y: heroY, opacity: heroOpacity }}
            className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10 w-full py-12 md:py-0"
          >
            {/* Text */}
            <motion.div
              initial="hidden" animate="visible" variants={stagger}
              className="col-span-12 md:col-span-7 text-center md:text-left"
            >
              <motion.div variants={fadeInUp}
                className="inline-flex items-center space-x-2.5 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[11px] font-black uppercase tracking-widest mb-6 mx-auto md:mx-0 w-fit"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
                </span>
                <span>Software Engineering · Automation</span>
              </motion.div>

              <motion.h1 variants={fadeInUp}
                className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6"
              >
                Software<br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500"> Engineer.</span>
              </motion.h1>

              <motion.p variants={fadeInUp}
                className="text-base md:text-lg text-slate-400 leading-relaxed max-w-lg mx-auto md:mx-0 mb-8"
              >
                Hi, I'm <strong className="text-white font-bold">Khew Yi Xun</strong>. I build internal tools that automate manual work and make business data easier to verify.
              </motion.p>

              <motion.div variants={fadeInUp}
                className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-3 mb-5"
              >
                <motion.button
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  onClick={() => scrollTo('projects')}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-500/25"
                >
                  View My Work
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  className="flex justify-center items-center space-x-2 bg-slate-800/80 hover:bg-slate-700/80 text-white px-7 py-3.5 rounded-xl font-bold text-sm border border-slate-700 transition-all"
                  onClick={() => {
                    const cvUrl = `${BASE_URL}resume.pdf`;
                    const link = document.createElement('a');
                    link.href = cvUrl;
                    link.download = 'Khew-Yi-Xun-Resume.pdf';
                    link.click();
                  }}
                >
                  <Download size={16} />
                  <span>Download CV</span>
                </motion.button>
              </motion.div>

              <motion.div variants={fadeInUp} className="mb-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:justify-start" role="group" aria-label="Featured case studies">
                <a href="#project/invoicegather" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">InvoiceGather <ArrowRight size={15} aria-hidden="true" /></a>
                <a href="#project/health-points" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">Health Points System <ArrowRight size={15} aria-hidden="true" /></a>
              </motion.div>

              {/* Socials */}
              <motion.div variants={fadeInUp} className="flex justify-center md:justify-start space-x-5">
                {[
                  { href: 'https://github.com/yixun06?tab=repositories', icon: Github, label: 'GitHub' },
                  { href: 'https://linkedin.com/in/Khew0328', icon: Linkedin, label: 'LinkedIn' },
                  { href: EMAIL_COMPOSE_URL, icon: Mail, label: 'Email' },
                ].map(({ href, icon: Icon, label }) => (
                  <motion.a
                    key={label}
                    whileHover={{ y: -3 }}
                    href={href}
                    aria-label={label}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors group"
                  >
                    <Icon size={20} className="group-hover:text-indigo-400 transition-colors" />
                    <span className="text-xs font-mono uppercase tracking-wider hidden sm:inline">{label}</span>
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, type: 'spring', stiffness: 90 }}
              className="portrait-column col-span-12 md:col-span-5 flex justify-center"
            >
              <div className={`portrait-stage portrait-stage--${portraitPrankPhase}`}>
                {portraitPrankPhase === 'ready' ? (
                  <>
                    <motion.div
                      drag="x"
                      dragConstraints={{ left: -42, right: 190 }}
                      dragElastic={0.22}
                      dragSnapToOrigin={!reduceMotion}
                      dragMomentum={false}
                      style={{ x: portraitDragX, rotate: portraitTilt, touchAction: 'pan-y' }}
                      whileHover={reduceMotion ? undefined : { scale: 1.015 }}
                      whileDrag={{ scale: 1.035, cursor: 'grabbing' }}
                      onDragStart={() => setPortraitDragging(true)}
                      onDragEnd={(_, info) => {
                        setPortraitDragging(false);
                        if (reduceMotion) portraitDragX.set(0);
                        if (info.offset.x > 100) startPortraitPrank();
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                          event.preventDefault();
                          portraitDragX.set(event.key === 'ArrowLeft' ? -24 : 24);
                          window.setTimeout(() => portraitDragX.set(0), reduceMotion ? 0 : 180);
                        } else if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          startPortraitPrank();
                        }
                      }}
                      role="button"
                      aria-label="Profile photo. Drag it into the trash for a surprise, or press Enter."
                      tabIndex={0}
                      className="hero-portrait relative w-full max-w-xs sm:max-w-sm aspect-[4/5] rounded-3xl overflow-hidden group"
                    >
                      <div className="absolute inset-0 rounded-3xl border border-indigo-500/20 shadow-[0_0_36px_rgba(99,102,241,0.18)] pointer-events-none z-30" />
                      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent z-20 pointer-events-none rounded-3xl" />
                      <div className="portrait-throw-hint" aria-hidden="true">
                        <span>DRAG TO BIN</span><ArrowRight size={13} />
                      </div>
                      <img
                        src={`${BASE_URL}profile.jpg`}
                        alt="Khew Yi Xun"
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        className={`absolute inset-0 z-10 w-full h-full object-cover rounded-3xl transition-transform duration-700 group-hover:scale-105 ${profileImageError ? 'hidden' : 'block'}`}
                        onLoad={() => setProfileImageError(false)}
                        onError={() => setProfileImageError(true)}
                      />
                      <div
                        className={`fallback-avatar absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-900/80 to-slate-900 items-center justify-center z-10 ${profileImageError ? 'flex' : 'hidden'}`}
                        aria-hidden={!profileImageError}
                      >
                        <div className="text-center">
                          <div className="w-28 h-28 rounded-full bg-indigo-600/30 border-2 border-indigo-500/40 flex items-center justify-center mx-auto mb-4">
                            <span className="text-5xl font-black text-indigo-300">KX</span>
                          </div>
                          <p className="text-slate-400 text-sm">Profile Photo</p>
                        </div>
                      </div>
                    </motion.div>

                    <div className={`portrait-trash-target ${portraitDragging ? 'is-active' : ''}`}>
                      <button type="button" className="portrait-trash-button" onClick={startPortraitPrank} aria-label="Throw profile photo in the trash for a surprise">
                        <Trash2 size={23} strokeWidth={1.8} />
                      </button>
                    </div>
                  </>
                ) : (
                  <motion.div
                    key={portraitPrankPhase}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.94, rotate: portraitPrankPhase === 'prank' ? 2 : -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.45, type: 'spring', stiffness: 180, damping: 20 }}
                    className={`portrait-prank-card portrait-prank-card--${portraitPrankPhase}`}
                    role="img"
                    aria-label={portraitPrankPhase === 'not-found' ? 'Crying user not found avatar, shown for three seconds' : 'Prank portrait, shown for three seconds before the original profile returns'}
                  >
                    <img
                      src={`${BASE_URL}${portraitPrankPhase === 'not-found' ? 'crying-user-not-found.png' : 'portrait-prank.png'}`}
                      alt=""
                      className="portrait-prank-image"
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2"
          >
            <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-slate-700" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-600">Scroll</span>
          </motion.div>
        </section>

        {/* ── STATS BAR ─────────────────────────────────── */}
        <div className="portfolio-highlights">
        <section aria-label="Smart Pocket award announcement" className="relative">
          <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="achievement-note flex flex-col gap-5 rounded-2xl px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10 text-amber-300 shadow-lg shadow-amber-950/20">
                  <Award size={23} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-400">Latest Achievement</p>
                  <h2 className="mt-1 text-lg font-black leading-tight text-white sm:text-xl">SMART POCKET — Gold Award &amp; Best of the Best</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">Final Year Project Exhibition · Session 2025/2026 Semester II</p>
                </div>
              </div>
              <a
                href={SMART_POCKET_LINKEDIN_POST}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit flex-none items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-2.5 text-sm font-bold text-amber-200 transition hover:border-amber-300/40 hover:bg-amber-400/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                View LinkedIn Post <ExternalLink size={14} />
              </a>
            </motion.div>
          </div>
        </section>

        <section aria-label="Portfolio statistics" className="pb-10 pt-8 sm:pb-14 sm:pt-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { value: 6, suffix: '+', label: 'Projects Built' },
                { value: 383, suffix: '/400', label: 'Diploma CGPA', display: '3.83' },
                { value: 3, suffix: '×', label: "Diploma Dean's List" },
                { value: 2, suffix: '', label: 'Diploma FYP Awards' },
              ].map(({ value, suffix, label, display }, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl sm:text-3xl font-black text-white mb-1">
                    {display ? display : <AnimatedCounter target={value} suffix={suffix} />}
                  </div>
                  <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        </div>

        {/* ── SKILLS ────────────────────────────────────── */}
        <section id="projects" className="py-20 md:py-28 border-t border-slate-800/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={stagger}
              className="mb-10 text-center"
            >
              <motion.p variants={fadeInUp} className="text-xs font-black uppercase tracking-[0.3em] text-indigo-500 mb-3">Portfolio</motion.p>
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">Featured Projects.</motion.h2>
            </motion.div>

            <ProjectsShowcase
              projects={projects}
              smartPocketDetail={<><SmartPocketSpotlight linkedInUrl={SMART_POCKET_LINKEDIN_POST} webAppUrl={SMART_POCKET_WEB_APP} androidApkUrl={SMART_POCKET_APK} /><JourneyGallery items={smartPocketJourney} /></>}
              renderProjectDetail={(project) => <ProjectCard project={project} idx={0} featured={false} />}
            />
          </div>
        </section>

        {/* ── EXPERIENCE & EDUCATION ────────────────────── */}
        <section id="skills" className="py-20 md:py-28 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="mb-14 text-center md:text-left"
            >
              <motion.p variants={fadeInUp} className="text-xs font-black uppercase tracking-[0.3em] text-indigo-500 mb-3">Technical Arsenal</motion.p>
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">Built for web <span className="text-slate-500">&</span> mobile.</motion.h2>
            </motion.div>

            <div className="showcase-wide-shell"><TechnicalArsenal /></div>
          </div>
        </section>

        {/* ── PROJECTS ──────────────────────────────────── */}
        <section id="education" className="py-20 md:py-28 border-t border-slate-800/30 bg-slate-900/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Education */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeInUp} className="flex items-center mb-10 pb-4 border-b border-slate-800/50">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center mr-3">
                  <BookOpen className="text-indigo-400" size={20} />
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Education</h2>
              </motion.div>

              <div className="relative border-l border-indigo-400/25 ml-3 space-y-8">
                <motion.div variants={fadeInUp} className="relative pl-7 sm:pl-9">
                  <span className="absolute w-3 h-3 rounded-full bg-indigo-400 left-[-7px] top-7 ring-4 ring-[#080810]" />
                  <div className="rounded-2xl border border-indigo-400/20 bg-slate-900/50 p-5 sm:p-6">
                  <div className="text-xs font-semibold text-indigo-300 mb-3 tracking-wide">2024 – Present</div>
                  <h3 className="text-lg font-bold text-white">Diploma in Computer Science</h3>
                  <p className="text-slate-300 text-sm mt-2 leading-relaxed">Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA)</p>
                  <div className="mt-5 inline-flex items-center space-x-1.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold px-3 py-1.5 rounded-lg text-xs">
                    <Star size={11} className="fill-emerald-400" />
                    <span>Diploma CGPA: 3.83 / Dean's List</span>
                  </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="relative pl-7 sm:pl-9">
                  <span className="absolute w-3 h-3 rounded-full border-2 border-indigo-400 bg-[#080810] left-[-7px] top-7 ring-4 ring-[#080810]" />
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/25 p-5 sm:p-6">
                  <div className="text-xs font-semibold text-slate-400 mb-3 tracking-wide">2019 – 2023</div>
                  <h3 className="text-lg font-bold text-white">SPM — 9As 1B+</h3>
                  <p className="text-slate-300 text-sm mt-2">SMK Jalan Mengkibol</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeInUp} className="flex items-center mb-10 pb-4 border-b border-slate-800/50">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center mr-3">
                  <Award className="text-amber-400" size={20} />
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Awards &amp; Leadership</h2>
              </motion.div>

              <div className="space-y-7">
                {[{ label: 'Awards', items: achievements.slice(0, 4) }, { label: 'Leadership', items: achievements.slice(4) }].map(group => (
                <section key={group.label} aria-label={group.label}>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">{group.label}</h3>
                <div className="space-y-3">
                {group.items.map((item) => (
                  <motion.div
                    key={`${item.title}-${item.event}`}
                    variants={fadeInUp}
                    whileHover={{ x: 4 }}
                    className="flex items-start p-4 md:p-5 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-600 hover:bg-slate-900/70 transition-all group cursor-default"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-amber-500/20 transition-colors">
                      <Award size={16} className="text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
                </div>
                </section>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="experience" className="py-20 md:py-28 border-t border-slate-800/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-5xl mx-auto">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-indigo-400 mb-3">Professional journey</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">Experience.</h2>
              <ol className="experience-timeline">
              <li className="experience-entry">
              <span aria-hidden="true" className="experience-node" />
              <article>
                <div className="experience-company">
                  <div className="experience-logo"><img src={`${import.meta.env.BASE_URL}project-media/zenxin-organic-logo.webp`} alt="" width="1600" height="1600" loading="lazy" /></div>
                  <div className="experience-company-copy">
                    <p className="experience-period">Aug 2026 – Present <span aria-hidden="true">·</span> Internship</p>
                    <h3>ZENXIN Organic Food</h3>
                    <p className="experience-role">Software Development and Technical Support</p>
                    <p className="experience-location">Kluang, Johor, Malaysia · On-site</p>
                  </div>
                </div>
                <div className="experience-projects">
                  <section className="experience-project" aria-labelledby="experience-invoicegather">
                    <div className="experience-project-heading">
                      <div><p className="experience-eyebrow">Featured work</p><h4 id="experience-invoicegather">InvoiceGather</h4></div>
                      <a href="#project/invoicegather" className="experience-project-link">View project <ArrowRight size={16} aria-hidden="true" /></a>
                    </div>
                    <p className="experience-summary">Independently designed, developed, and deployed a full-stack system that streamlines e-commerce operations and financial review.</p>
                    <ul className="experience-points">
                      <li>Automated POS-ready product summaries and order lifecycle tracking, reducing data-entry time by approximately 96% (26+ hours to ~1 hour per month).</li>
                      <li>Built order-level reconciliation and analytics to surface marketplace fees, payouts, order statuses, and discrepancies.</li>
                      <li>Led architecture, database design, testing, and Linux deployment, using AI coding agents to assist implementation. The system was adopted in real business operations.</li>
                    </ul>
                    <div className="experience-technologies" aria-label="InvoiceGather technologies">
                      {[
                        { name: 'Python', Icon: SiPython, color: '#ffdb70' },
                        { name: 'Streamlit', Icon: SiStreamlit, color: '#ff4b4b' },
                        { name: 'SQL', Icon: Database, color: '#a5b4fc' },
                        { name: 'PostgreSQL', Icon: SiPostgresql, color: '#75add6' },
                        { name: 'SQLAlchemy', Icon: SiSqlalchemy, color: '#e56d6d' },
                        { name: 'Linux', Icon: SiLinux, color: '#f5ca48' },
                      ].map(({ name, Icon, color }) => <span key={name} className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs font-medium text-slate-300"><Icon size={15} color={color} aria-hidden="true" />{name}</span>)}
                    </div>
                  </section>
                  <section className="experience-project" aria-labelledby="experience-health-points">
                    <div className="experience-project-heading">
                      <div><p className="experience-eyebrow">Featured work</p><h4 id="experience-health-points">Health Points System</h4></div>
                      <a href="#project/health-points" className="experience-project-link">View project <ArrowRight size={16} aria-hidden="true" /></a>
                    </div>
                    <p className="experience-summary">Replaced manual receipt-based points processing with automatic accrual from POS bills and a traceable points ledger.</p>
                    <ul className="experience-points">
                      <li>Automated bill imports, points calculation and posting, so staff no longer calculate points by hand for covered purchases.</li>
                      <li>Reduced the need for customers to submit receipts and for staff to handle paid WhatsApp exchanges. Built self-service points and purchase history, with the member experience verified in UAT.</li>
                      <li>Configured encrypted offsite database backups and verified recovery through an isolated restore drill.</li>
                    </ul>
                    <div className="experience-technologies" aria-label="Health Points System technologies">
                      {[
                        { name: 'React', Icon: SiReact, color: '#61dafb' },
                        { name: 'FastAPI', Icon: SiFastapi, color: '#2dd4bf' },
                        { name: 'Python', Icon: SiPython, color: '#ffdb70' },
                        { name: 'PostgreSQL', Icon: SiPostgresql, color: '#75add6' },
                        { name: 'Docker', Icon: SiDocker, color: '#2496ed' },
                        { name: 'Linux', Icon: SiLinux, color: '#f5ca48' },
                      ].map(({ name, Icon, color }) => <span key={name} className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs font-medium text-slate-300"><Icon size={15} color={color} aria-hidden="true" />{name}</span>)}
                    </div>
                  </section>
                  <p className="experience-support"><strong>IT operations &amp; support</strong> · Hardware and software troubleshooting, system maintenance, and network support.</p>
                </div>
              </article>
              </li>
              </ol>
            </div>
          </div>
        </section>

        {/* ── CONTACT ───────────────────────────────────── */}
        <section id="contact" className="py-20 md:py-28 relative overflow-hidden border-t border-slate-800/30">
          {/* Background */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-900/10 rounded-full blur-[100px]" />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={stagger}
              className="text-center mb-14"
            >
              <motion.p variants={fadeInUp} className="text-xs font-black uppercase tracking-[0.3em] text-indigo-500 mb-3">Get In Touch</motion.p>
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
                Let's build something<br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500"> impactful.</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-slate-400 max-w-xl mx-auto text-base">
                Interested in working together or discussing a project? The fastest way to reach me is by email.
              </motion.p>
            </motion.div>

            <div className="max-w-3xl mx-auto w-full space-y-5">

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button type="button" className="skill-chip" onClick={async () => {
                  try { await navigator.clipboard.writeText(EMAIL_ADDRESS); setEmailCopyStatus('Email copied'); }
                  catch { setEmailCopyStatus('Unable to copy. Please select the email address below.'); }
                }}>Copy email address</button>
                <span role="status" className="text-sm text-slate-300">{emailCopyStatus}</span>
              </div>

              {/* Contact info */}
              <motion.div
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="space-y-5"
              >
                {[
                  { icon: Mail, label: 'Email', value: EMAIL_ADDRESS, href: EMAIL_COMPOSE_URL },
                  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/Khew0328', href: 'https://linkedin.com/in/Khew0328' },
                  { icon: Github, label: 'GitHub', value: 'github.com/yixun06?tab=repositories', href: 'https://github.com/yixun06?tab=repositories' },
                  { icon: MapPin, label: 'Location', value: 'Kluang, Johor, Malaysia', href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href ?? undefined}
                    target={href && !href.startsWith('mailto') ? '_blank' : undefined}
                    rel={href && !href.startsWith('mailto') ? 'noreferrer' : undefined}
                    className={`flex items-center p-4 bg-slate-900/40 border border-slate-800 rounded-xl transition-all group ${href ? 'hover:border-indigo-500/40 hover:bg-slate-900/70 cursor-pointer' : 'cursor-default'}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/15 flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-indigo-500/25 transition-colors">
                      <Icon size={18} className="text-indigo-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">{label}</div>
                      <span className={`text-sm truncate block ${href ? 'text-slate-300 group-hover:text-indigo-300' : 'text-slate-300'}`}>{value}</span>
                    </div>
                  </a>
                ))}

                <div className="p-5 bg-indigo-500/5 border border-indigo-500/20 rounded-xl">
                  <div className="flex items-center space-x-2 mb-2">
                    <Coffee size={16} className="text-indigo-400" />
                    <span className="text-sm font-bold text-white">Available for</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">Project discussions · Freelance projects · Open source collaboration</p>
                </div>
              </motion.div>

              <motion.a
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.08 }}
                href={EMAIL_COMPOSE_URL}
                className="w-full inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-4 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-500/20"
              >
                <Mail size={18} />
                <span>Open Email</span>
              </motion.a>
            </div>
          </div>
        </section>

        {/* ── FOOTER ────────────────────────────────────── */}
        <footer className="py-8 border-t border-slate-800/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-xs font-mono text-slate-600 uppercase tracking-widest">
              © {new Date().getFullYear()} Khew Yi Xun
            </div>
            <div className="flex items-center space-x-1 text-xs font-mono text-slate-600">
              <span>Designed &amp; Built by Khew Yi Xun.</span>
              
            </div>
            <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-600">
              <MapPin size={11} />
              <span>KLUANG, MY</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
