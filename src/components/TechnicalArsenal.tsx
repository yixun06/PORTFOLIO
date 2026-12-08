import { useState, type ComponentType } from 'react';
import { FaJava, FaCss3Alt, FaMicrosoft } from 'react-icons/fa';
import { VscVscode, VscOpenai } from 'react-icons/vsc';
import { SiFlutter, SiDart, SiAndroid, SiHtml5, SiJavascript, SiReact, SiPython, SiDotnet, SiPostgresql, SiMysql, SiFirebase, SiStreamlit, SiGit, SiGithub, SiFigma, SiAndroidstudio, SiLinux, SiDocker, SiSqlalchemy, SiSqlite } from 'react-icons/si';
import { Database } from 'lucide-react';

type Icon = ComponentType<{ size?: number; color?: string; 'aria-hidden'?: boolean }>;
type Technology = { name: string; icon: Icon; color: string };
type TechnologyRow = { label: string; duration: string; reverse?: boolean; items: Technology[] };

const rows: TechnologyRow[] = [
  { label: 'Mobile and frontend', duration: '32s', items: [
    { name: 'Flutter', icon: SiFlutter, color: '#42b9ef' }, { name: 'Dart', icon: SiDart, color: '#49b7ec' },
    { name: 'Android', icon: SiAndroid, color: '#3ddc84' }, { name: 'Java', icon: FaJava, color: '#ed8b00' },
    { name: 'React', icon: SiReact, color: '#61dafb' }, { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
    { name: 'HTML5', icon: SiHtml5, color: '#e95d2a' }, { name: 'CSS3', icon: FaCss3Alt, color: '#4d9de0' },
  ] },
  { label: 'Backend and data', duration: '38s', reverse: true, items: [
    { name: 'Python', icon: SiPython, color: '#ffdb70' }, { name: 'PostgreSQL', icon: SiPostgresql, color: '#75add6' },
    { name: 'SQLAlchemy', icon: SiSqlalchemy, color: '#e56d6d' }, { name: 'C#', icon: SiDotnet, color: '#aa8aff' },
    { name: '.NET', icon: SiDotnet, color: '#aa8aff' }, { name: 'ASP.NET', icon: SiDotnet, color: '#aa8aff' },
    { name: 'SQL Server', icon: Database, color: '#e58080' }, { name: 'MySQL', icon: SiMysql, color: '#69b2d1' },
    { name: 'SQLite', icon: SiSqlite, color: '#75add6' }, { name: 'Cloud Firestore', icon: SiFirebase, color: '#ffca28' },
  ] },
  { label: 'Platforms and tools', duration: '34s', items: [
    { name: 'Firebase', icon: SiFirebase, color: '#ffca28' }, { name: 'Streamlit', icon: SiStreamlit, color: '#ff4b4b' },
    { name: 'Git', icon: SiGit, color: '#f97352' }, { name: 'GitHub', icon: SiGithub, color: '#f3f4f6' },
    { name: 'Linux', icon: SiLinux, color: '#f5ca48' }, { name: 'Docker', icon: SiDocker, color: '#2496ed' },
    { name: 'VS Code', icon: VscVscode, color: '#48aeec' }, { name: 'Visual Studio', icon: FaMicrosoft, color: '#aa8aff' },
    { name: 'Android Studio', icon: SiAndroidstudio, color: '#75d798' }, { name: 'Figma', icon: SiFigma, color: '#f97973' },
    { name: 'OpenAI Codex', icon: VscOpenai, color: '#e2e8f0' },
  ] },
];

export default function TechnicalArsenal() {
  const [paused, setPaused] = useState(false);
  return <div className={`tech-marquee-section ${paused ? 'is-paused' : ''}`}>
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">Technologies I use to build software systems, integrate data, automate workflows, and support deployment.</p>
      <button type="button" className="tech-motion-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Resume motion' : 'Pause motion'}</button>
    </div>
    <div className="sr-only">{rows.map(row => <div key={row.label}><h3>{row.label}</h3><ul>{row.items.map(item => <li key={item.name}>{item.name}</li>)}</ul></div>)}</div>
    <div aria-hidden="true" className="space-y-4">
      {rows.map(row => <div className="tech-marquee" key={row.label}>
        <div className={`tech-track ${row.reverse ? 'tech-track-reverse' : ''}`} style={{ animationDuration: row.duration }}>
          {[0, 1].map(copy => <div className="tech-set" key={copy}>
            {row.items.map(({ name, icon: Icon, color }) => <div className="tech-item" key={name}><Icon size={23} color={color} aria-hidden={true} /><span>{name}</span></div>)}
          </div>)}
        </div>
      </div>)}
    </div>
    <div className="mt-7 text-sm leading-relaxed text-slate-400"><h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Core Capabilities</h3><p>Software Architecture · Full-Stack Development · Data Integration · Business Automation · AI-Assisted Engineering · Deployment &amp; Troubleshooting</p></div>
  </div>;
}
