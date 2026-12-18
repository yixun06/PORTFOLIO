import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Image as ImageIcon, Pause, Play, X } from 'lucide-react';
import type { ProjectItem } from '../App';
import { SiFlutter, SiDart, SiFirebase, SiPython, SiStreamlit, SiPostgresql, SiDotnet, SiJavascript, SiHtml5, SiPhp, SiMysql, SiLinux, SiDocker, SiSqlalchemy, SiReact, SiFastapi, SiAndroidstudio } from 'react-icons/si';
import { FaJava, FaCss3Alt } from 'react-icons/fa';
import { CodeXml, Database, Layers, MapPin } from 'lucide-react';

type ProjectMedia = { src: string; alt: string; caption?: string; kind: 'architecture' | 'screen' };
type ShowcaseProject = { id: string; title: string; category: string; date: string; summary: string; tech: string[]; group: 'Mobile' | 'Web' | 'Systems' | 'Other'; featured: boolean; architectureImage?: string; media?: ProjectMedia; original?: ProjectItem };
type Props = { projects: ProjectItem[]; smartPocketDetail: ReactNode; renderProjectDetail: (project: ProjectItem) => ReactNode };
const base = import.meta.env.BASE_URL;
const techIcons: Record<string, { icon: typeof SiFlutter; color: string }> = {
  React: { icon: SiReact, color: '#61dafb' }, FastAPI: { icon: SiFastapi, color: '#2dd4bf' },
  'XML UI': { icon: CodeXml, color: '#c4b5fd' }, GPS: { icon: MapPin, color: '#fbbf24' },
  Flutter: { icon: SiFlutter, color: '#42b9ef' }, Dart: { icon: SiDart, color: '#49b7ec' }, Firebase: { icon: SiFirebase, color: '#ffca28' },
  Provider: { icon: Layers, color: '#84bdf7' }, Python: { icon: SiPython, color: '#ffdb70' }, Streamlit: { icon: SiStreamlit, color: '#ff4b4b' },
  PostgreSQL: { icon: SiPostgresql, color: '#75add6' }, SQLAlchemy: { icon: SiSqlalchemy, color: '#e56d6d' }, Java: { icon: FaJava, color: '#ed8b00' },
  'Android Studio': { icon: SiAndroidstudio, color: '#3ddc84' }, 'Firebase Auth': { icon: SiFirebase, color: '#ffca28' }, 'Cloud Firestore': { icon: SiFirebase, color: '#ffca28' },
  'ASP.NET': { icon: SiDotnet, color: '#aa8aff' }, 'C#': { icon: SiDotnet, color: '#aa8aff' }, 'SQL Server': { icon: Database, color: '#e58080' }, JavaScript: { icon: SiJavascript, color: '#f7df1e' },
  HTML: { icon: SiHtml5, color: '#e95d2a' }, CSS: { icon: FaCss3Alt, color: '#4d9de0' }, 'HTML/CSS': { icon: SiHtml5, color: '#e95d2a' }, PHP: { icon: SiPhp, color: '#a7afe9' }, MySQL: { icon: SiMysql, color: '#69b2d1' }, 'Web Forms': { icon: SiDotnet, color: '#aa8aff' }, Linux: { icon: SiLinux, color: '#f5ca48' }, Docker: { icon: SiDocker, color: '#2496ed' },
};

// Project media lives in public/project-media; Vite's base keeps GitHub Pages paths valid.
const architectureImages: Record<string, string | undefined> = {
  'smart-pocket': `${base}project-media/smart-pocket-architecture.png`,
  'invoicegather': `${base}project-media/invoicegather-architecture.png`,
  'health-points': `${base}project-media/health-points-architecture.webp?v=selected-diagram`,
  'cargo': `${base}project-media/cargo-architecture.png`,
  'smart-water-filter-monitoring-app': `${base}project-media/water-filter-architecture.png`,
};

const invoiceGallery: ProjectMedia[] = [
  { src: `${base}project-media/invoicegather-product-analysis.png`, alt: 'InvoiceGather product analysis dashboard with anonymised figures', kind: 'screen' },
  { src: `${base}project-media/invoicegather-financial-summary.png`, alt: 'InvoiceGather financial and reconciliation summary with anonymised figures', kind: 'screen' },
  { src: `${base}project-media/invoicegather-product-summary.png`, alt: 'InvoiceGather consolidated product summary with anonymised example products', kind: 'screen' },
];

const healthPointsGallery: ProjectMedia[] = [
  { src: `${base}project-media/health-points-import-receipt.webp`, alt: 'Sales import receipt confirming the three UAT voucher rows were archived', caption: '01. Sales import and audit trail', kind: 'screen' },
  { src: `${base}project-media/health-points-redemption-ledger.webp?v=contributions`, alt: 'Staff Points Ledger showing a test redemption with member and bill details removed', caption: '02. Staff transaction verification', kind: 'screen' },
  { src: `${base}project-media/health-points-member-history.webp?v=contributions`, alt: 'Member Health Point History showing the same test redemption and confirmed balance, with member ID removed', caption: '03. Member-facing points history', kind: 'screen' },
  { src: `${base}project-media/health-points-sales-bill-traceability.webp`, alt: 'Redacted member view of a sales bill with item rows, points calculation and Posted status', caption: '04. Member sales bill and points traceability', kind: 'screen' },
];

function makeProjects(projects: ProjectItem[]): ShowcaseProject[] {
  return [
    { id: 'smart-pocket', title: 'Smart Pocket', category: 'Mobile App', date: 'Mar 2025 – Jun 2026', summary: 'Personal finance management with flexible Lazy and Detailed modes.', tech: ['Flutter', 'Dart', 'Firebase', 'Provider'], group: 'Mobile', featured: true, media: { src: `${base}project-media/smart-pocket-mode.jpg`, alt: 'Smart Pocket operating mode selection screen', kind: 'screen' } },
    { id: 'invoicegather', title: 'InvoiceGather', category: 'System', date: '', summary: 'E-commerce operations and financial reconciliation platform.', tech: ['Python', 'Streamlit', 'PostgreSQL', 'SQLAlchemy', 'Linux', 'Docker'], group: 'Systems', featured: true },
    { id: 'health-points', title: 'Health Points System', category: 'System', date: '', summary: 'Replaced manual receipt-based points processing with automated POS accrual and a traceable bill-level points ledger.', tech: ['React', 'FastAPI', 'Python', 'PostgreSQL', 'Linux', 'Docker'], group: 'Systems', featured: true },
    ...projects.map((project): ShowcaseProject => ({
      id: project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
      title: project.title, category: project.category, date: project.date, summary: project.desc,
      tech: project.tech, group: project.category === 'Native Android App' || project.category === 'Mobile App' ? 'Mobile' : 'Web',
      featured: project.title === 'Smart Water Filter Monitoring App' || project.title === 'CarGo',
      media: project.title === 'CarGo' ? { src: `${base}cargo-screenshots/01-booking-page.png`, alt: 'CarGo booking interface', kind: 'screen' } : undefined,
      original: project,
    })),
  ];
}

function TechnologyIcon({ name }: { name: string }) {
  const brand = techIcons[name];
  const Icon = brand?.icon ?? Layers;
  return <Icon size={16} color={brand?.color ?? '#a5b4fc'} className="shrink-0" aria-hidden="true" />;
}

function ProjectTechnologies({ technologies }: { technologies: string[] }) {
  if (!technologies.length) return null;
  return <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
    {technologies.map(name => <li className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-sm font-medium text-slate-200" key={name}>
      <TechnologyIcon name={name} />{name}
    </li>)}
  </ul>;
}

function ProjectCard({ project, onOpen }: { project: ShowcaseProject; onOpen: (project: ShowcaseProject, trigger: HTMLButtonElement) => void }) {
  const architectureImage = architectureImages[project.id] ?? project.architectureImage;
  const image = architectureImage ? { src: architectureImage, alt: `${project.title} system architecture`, kind: 'architecture' } : project.media;
  return <article className="showcase-card group">
    <div className="showcase-media">
      {image ? <img src={image.src} alt={image.alt} loading="lazy" decoding="async" /> : <div className="showcase-placeholder"><ImageIcon aria-hidden="true" size={27} /><span>ARCHITECTURE COMING SOON</span></div>}
      {image && <span className="showcase-media-label">{image.kind === 'architecture' ? 'SYSTEM ARCHITECTURE' : 'APPLICATION SCREEN'}</span>}
    </div>
    <div className="showcase-content">
      <p className="showcase-meta">{project.category}{project.date && <> <span aria-hidden="true">·</span> {project.date}</>}</p>
      <h3>{project.title}</h3><p className="showcase-summary">{project.summary}</p>
      <p className="showcase-tech showcase-tech-icons">{project.tech.slice(0, 4).map(tech => <span key={tech}><TechnologyIcon name={tech} />{tech}</span>)}</p>
      <button type="button" className="showcase-link" aria-label={`View ${project.title} details`} onClick={(event) => onOpen(project, event.currentTarget)}>View Details <ArrowRight size={16} aria-hidden="true" /></button>
    </div>
  </article>;
}

export default function ProjectsShowcase({ projects, smartPocketDetail, renderProjectDetail }: Props) {
  const items = makeProjects(projects);
  const [view, setView] = useState<'closed' | 'collection' | 'detail'>('closed');
  const [selectedId, setSelectedId] = useState('');
  const [filter, setFilter] = useState('All');
  const [homeFilter, setHomeFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [autoplayStopped, setAutoplayStopped] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchTimerRef = useRef<number | undefined>(undefined);
  const imageDialogRef = useRef<HTMLDialogElement>(null);
  const imageTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [expandedImage, setExpandedImage] = useState<ProjectMedia | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const selected = items.find(item => item.id === selectedId);

  const gallery = selected?.id === 'health-points' ? healthPointsGallery : selected?.id === 'invoicegather' ? invoiceGallery : null;

  const projectIds = items.map(item => item.id).join(',');
  const previousHash = useRef('#projects');
  useEffect(() => {
    const knownIds = new Set(projectIds.split(','));
    const syncProject = (event?: HashChangeEvent) => {
      const hash = window.location.hash;
      const id = hash.startsWith('#project/') ? hash.slice('#project/'.length) : '';
      const oldHash = event ? new URL(event.oldURL).hash : '';
      if (knownIds.has(id)) {
        if (event && !oldHash.startsWith('#project/')) {
          previousHash.current = oldHash || '#home';
          const active = document.activeElement;
          if (!dialogRef.current?.open) triggerRef.current = active instanceof HTMLElement ? active : null;
        }
        setExpandedImage(null);
        setSelectedId(id);
        setView('detail');
        if (dialogRef.current) dialogRef.current.scrollTop = 0;
      } else if (oldHash.startsWith('#project/')) {
        setExpandedImage(null);
        setView('closed');
        requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
      }
    };
    syncProject();
    window.addEventListener('hashchange', syncProject);
    return () => window.removeEventListener('hashchange', syncProject);
  }, [projectIds]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (view !== 'closed' && !dialog.open) dialog.showModal();
    if (view === 'closed' && dialog.open) dialog.close();
  }, [view]);

  useEffect(() => {
    const dialog = imageDialogRef.current;
    if (!dialog) return;
    if (expandedImage && !dialog.open) dialog.showModal();
    if (!expandedImage && dialog.open) dialog.close();
  }, [expandedImage]);

  const openImage = (media: ProjectMedia, trigger: HTMLButtonElement) => {
    imageTriggerRef.current = trigger;
    setExpandedImage(media);
  };
  const closeImage = () => {
    setExpandedImage(null);
    requestAnimationFrame(() => imageTriggerRef.current?.focus());
  };

  const openProject = (project: ShowcaseProject, trigger: HTMLButtonElement) => {
    if (view === 'closed') triggerRef.current = trigger;
    if (!window.location.hash.startsWith('#project/')) previousHash.current = window.location.hash || '#projects';
    const projectHash = '#project/' + project.id;
    if (window.location.hash !== projectHash) window.history.pushState(null, '', projectHash);
    setSelectedId(project.id); setView('detail');
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
  };
  const clearProjectHash = () => {
    if (window.location.hash.startsWith('#project/')) window.history.replaceState(null, '', previousHash.current);
  };
  const close = () => { clearProjectHash(); setView('closed'); requestAnimationFrame(() => triggerRef.current?.focus()); };
  const filtered = filter === 'All' ? items : filter === 'Featured' ? items.filter(item => item.featured) : items.filter(item => item.group === filter);
  const featured = items.filter(item => item.featured && (homeFilter === 'All' || item.group === homeFilter));
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => () => window.clearTimeout(touchTimerRef.current), []);
  useEffect(() => {
    if (carouselPaused || focusPaused || autoplayStopped || view !== 'closed' || featured.length < 2 || reduceMotion) return;
    let frame = 0;
    let previous: number | undefined;
    let position: number | undefined;
    const move = (time: number) => {
      const carousel = carouselRef.current;
      if (carousel && !document.hidden) {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        if (maxScroll > 1 && previous !== undefined) {
          position = (position ?? carousel.scrollLeft) + Math.min(time - previous, 50) * 0.045;
          if (position >= maxScroll) position = 0;
          carousel.scrollLeft = position;
        }
        previous = time;
      } else {
        previous = undefined;
        position = undefined;
      }
      frame = window.requestAnimationFrame(move);
    };
    frame = window.requestAnimationFrame(move);
    return () => window.cancelAnimationFrame(frame);
  }, [carouselPaused, focusPaused, autoplayStopped, view, featured.length, homeFilter, reduceMotion]);
  const scrollCarousel = (direction: number) => {
    const carousel = carouselRef.current;
    const card = carousel?.querySelector<HTMLElement>('.showcase-slide');
    if (carousel && card) carousel.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return <>
    <p className="showcase-intro">Selected systems and applications I have designed and built.</p>
    <div className="showcase-toolbar"><div className="showcase-filters showcase-home-filters" role="group" aria-label="Filter featured projects">{['All', 'Mobile', 'Web', 'Systems'].map(value => <button type="button" key={value} aria-pressed={homeFilter === value} onClick={() => { setHomeFilter(value); setActiveIndex(0); if (carouselRef.current) carouselRef.current.scrollLeft = 0; }}>{value}</button>)}</div></div>
    <div className={`showcase-wide-shell${featured.length === 1 ? ' showcase-single' : ''}`} onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocusCapture={() => setFocusPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(false); }}>
    <button type="button" className="showcase-edge-arrow showcase-edge-prev" aria-label="Scroll to previous projects" onClick={() => scrollCarousel(-1)}><ChevronLeft size={22} aria-hidden="true" /></button>
    <div ref={carouselRef} className="showcase-carousel" aria-label="Featured projects" tabIndex={0} onTouchStart={() => { window.clearTimeout(touchTimerRef.current); setCarouselPaused(true); }} onTouchEnd={() => { touchTimerRef.current = window.setTimeout(() => setCarouselPaused(false), 4000); }} onTouchCancel={() => setCarouselPaused(false)} onScroll={(event) => { const el = event.currentTarget; const slide = el.querySelector<HTMLElement>('.showcase-slide'); if (slide) setActiveIndex(Math.min(featured.length - 1, Math.round(el.scrollLeft / (slide.offsetWidth + 20)))); }}>{featured.map(item => <div className="showcase-slide" key={item.id}><ProjectCard project={item} onOpen={openProject} /></div>)}</div>
    <button type="button" className="showcase-edge-arrow showcase-edge-next" aria-label="Scroll to next projects" onClick={() => scrollCarousel(1)}><ChevronRight size={22} aria-hidden="true" /></button>
    </div>
    {featured.length > 1 && <div className="showcase-pagination"><div className="showcase-dots" aria-label={`Project ${Math.max(0, activeIndex) + 1} of ${featured.length}`}>{featured.map((item, index) => <span key={item.id} aria-hidden="true" className={index === activeIndex ? 'is-active' : ''} />)}</div>
    {!reduceMotion && <button type="button" className="showcase-autoplay" aria-label={autoplayStopped ? 'Resume autoplay' : 'Pause autoplay'} title={autoplayStopped ? 'Resume autoplay' : 'Pause autoplay'} onClick={() => setAutoplayStopped(!autoplayStopped)}>{autoplayStopped ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>}</div>}
    <div className="text-center"><button type="button" className="showcase-all" onClick={(event) => { triggerRef.current = event.currentTarget; setFilter('All'); setView('collection'); }}>View All Projects <ArrowRight size={17} aria-hidden="true" /></button></div>

    <dialog ref={dialogRef} className="showcase-dialog" aria-label={view === 'collection' ? 'All projects' : selected?.title ?? 'Project details'} onCancel={(event) => { event.preventDefault(); if (!document.querySelector('[role="dialog"][aria-modal="true"]')) close(); }} onClose={() => setView('closed')}>
      <div className="showcase-dialog-bar"><button type="button" autoFocus onClick={view === 'detail' ? () => { clearProjectHash(); setView('collection'); if (dialogRef.current) dialogRef.current.scrollTop = 0; } : close} className="showcase-back"><ArrowLeft size={18} aria-hidden="true" /> {view === 'detail' ? 'All Projects' : 'Back to portfolio'}</button><button type="button" aria-label="Close projects" className="showcase-close" onClick={close}><X size={21} /></button></div>
      <div className="showcase-dialog-body">
        {view === 'collection' && <><p className="showcase-meta">PORTFOLIO / COLLECTION</p><h2 className="showcase-dialog-title">All Projects.</h2><p className="mt-3 text-slate-400">Explore selected systems and earlier builds.</p><div className="collection-navigation" role="group" aria-label="Filter projects">{['All', 'Featured', 'Mobile', 'Web', 'Systems', 'Other'].map(value => { const count = value === 'All' ? items.length : value === 'Featured' ? items.filter(item => item.featured).length : items.filter(item => item.group === value).length; return count > 0 ? <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}<span aria-hidden="true">{count}</span><span className="sr-only">, {count} projects</span></button> : null; })}</div>{filtered.length ? <div className="grid grid-cols-1 gap-5 md:grid-cols-2">{filtered.map(item => <ProjectCard key={item.id} project={item} onOpen={openProject} />)}</div> : <p className="py-12 text-slate-400">No projects in this category yet.</p>}</>}
        {view === 'detail' && selected && <><p className="showcase-meta">{selected.category}{selected.date && ` · ${selected.date}`}</p><h2 className="showcase-dialog-title">{selected.title}</h2><p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-300">{selected.summary}</p><ProjectTechnologies technologies={selected.tech} />{(architectureImages[selected.id] ?? selected.architectureImage ?? selected.media?.src) && <button type="button" className="showcase-detail-media" aria-label={`Enlarge ${selected.title} ${architectureImages[selected.id] || selected.architectureImage ? 'architecture diagram' : 'project image'}`} onClick={(event) => openImage({ src: (architectureImages[selected.id] ?? selected.architectureImage ?? selected.media?.src)!, alt: architectureImages[selected.id] || selected.architectureImage ? `${selected.title} system architecture` : selected.media!.alt, kind: architectureImages[selected.id] || selected.architectureImage ? 'architecture' : 'screen' }, event.currentTarget)}><img src={architectureImages[selected.id] ?? selected.architectureImage ?? selected.media?.src} alt={architectureImages[selected.id] || selected.architectureImage ? `${selected.title} system architecture` : selected.media?.alt} /></button>}{selected.media && (architectureImages[selected.id] || selected.architectureImage) && <section className="mt-10"><h3 className="text-xl font-bold text-white">Application screen</h3><button type="button" className="showcase-detail-media" onClick={(event) => openImage(selected.media!, event.currentTarget)} aria-label={`Enlarge ${selected.title} application screen`}><img src={selected.media.src} alt={selected.media.alt} loading="lazy" /></button></section>}{selected.id === 'health-points' && <section className="mt-10 max-w-3xl" aria-labelledby="hp-contribution-title">
          <h3 id="hp-contribution-title" className="text-2xl font-bold text-white">From receipt messages to automatic points</h3>
          <div className="mt-4 space-y-4 leading-relaxed text-slate-300">
            <p><strong className="text-white">The problem:</strong> Customers sent receipts through social messaging and waited for staff to calculate and record points manually. Without a bill-level ledger, it was difficult to tell which purchase earned which points.</p>
            <p><strong className="text-white">What I built:</strong> I connected the POS back end to an automated pipeline that imports bills, calculates points and posts them to a traceable ledger. I built staff tools for validation, duplicate prevention and exception review, and deployed the internal system on Linux with Docker.</p>
            <p><strong className="text-white">What changed:</strong> For covered purchases, customers no longer need to submit receipts for points, and staff can spend that time on other work. Fewer receipt-related WhatsApp exchanges also reduce reliance on paid messaging.</p>
            <p><strong className="text-white">Customer self-service:</strong> I built a website where members can see their own points and purchase history. The member experience was verified in user acceptance testing (UAT), not a full public rollout.</p>
            <p>I also configured encrypted offsite backups and verified recovery in an isolated database.</p>
          </div>
        </section>}{gallery && <section className="mt-12"><h3 className="text-2xl font-bold text-white">Project gallery</h3><p className="mt-2 text-sm text-slate-400">{selected.id === 'health-points' ? 'UAT walkthrough: the import audit trail and the matching test transaction in staff and member views. The sales bill view also shows how a member can trace posted points to a purchase. Sensitive details and values are hidden.' : 'Selected screens with anonymised example figures.'}</p><div className={selected.id === 'health-points' ? 'project-gallery hp-project-gallery' : 'project-gallery'}>{gallery.map((media) => { const button = <button type="button" key={media.src} className={media.caption ? "w-full" : undefined} onClick={(event) => openImage(media, event.currentTarget)} aria-label={`Enlarge ${media.alt}`}><img src={media.src} alt={media.alt} loading="lazy" decoding="async" /></button>; return media.caption ? <figure key={media.src}>{button}<figcaption className="mt-2 text-sm font-medium text-slate-300">{media.caption}</figcaption></figure> : button; })}</div></section>}<div className="mt-8">{selected.id === 'smart-pocket' ? smartPocketDetail : selected.original ? renderProjectDetail(selected.original) : null}</div></>}
      </div>
    </dialog>
    <dialog ref={imageDialogRef} className="project-image-dialog" aria-label={expandedImage?.alt ?? 'Expanded project image'} onCancel={(event) => { event.preventDefault(); closeImage(); }} onClose={() => setExpandedImage(null)}>
      <button type="button" className="project-image-close" onClick={closeImage} autoFocus aria-label="Close expanded image"><X size={22} /></button>
      {expandedImage && <img src={expandedImage.src} alt={expandedImage.alt} />}
    </dialog>
  </>;
}
