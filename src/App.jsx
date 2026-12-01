import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowUp,
  ArrowRight,
  Menu,
  X,
  FileText,
  Code2,
  Sparkles,
  Send,
  Award,
  Trophy,
  Copy,
  Check,
  Briefcase,
} from 'lucide-react';
import * as D from './data.js';
import AboutSection from './components/AboutSection.jsx';
import HeroShowcaseMonitor from './components/HeroShowcaseMonitor.jsx';
import BeyondCodeSection from './components/BeyondCodeSection.jsx';
import ProjectPreviewArt from './components/ProjectPreviewArt.jsx';
import ResumeModal from './components/ResumeModal.jsx';

const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const Head = ({ kicker, title, sub }) => (
  <Reveal className="text-center mb-10">
    <p className="text-xs tracking-[0.25em] uppercase text-accent font-semibold">
      {kicker}
    </p>
    <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-3">
      {title}
    </h2>
    {sub && <p className="text-ink/60 mt-3 max-w-xl mx-auto">{sub}</p>}
  </Reveal>
);

const Sec = ({ id, children, className = '' }) => (
  <section
    id={id}
    className={`max-w-6xl mx-auto px-5 py-14 sm:py-16 scroll-mt-16 ${className}`}
  >
    {children}
  </section>
);

function Intro({ done }) {
  useEffect(() => {
    const t = setTimeout(done, 2100);
    return () => clearTimeout(t);
  }, [done]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-cream grid place-items-center"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="text-center overflow-hidden px-4">
        <motion.h1
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-7xl font-extrabold tracking-tight text-ink"
        >
          {D.PROFILE.shortName}
          <span className="text-accent">.</span>
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="h-0.5 bg-accent mx-auto mt-4 w-24 origin-left"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
          className="text-xs tracking-[0.3em] uppercase text-ink/50 mt-4 font-mono"
        >
          {D.PROFILE.headlineRole}
        </motion.p>
      </div>
    </motion.div>
  );
}

function Nav({ onOpenResume }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print fixed top-0 inset-x-0 z-50 bg-cream/85 backdrop-blur border-b border-ink/5">
      <nav
        aria-label="Main"
        className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between"
      >
        <a href="#home" className="font-extrabold text-lg tracking-tight">
          {D.PROFILE.shortName}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden md:flex gap-7 text-sm font-medium text-ink/80">
          {D.nav.map((n) => (
            <li key={n}>
              <a
                className="hover:text-accent transition"
                href={`#${n.toLowerCase()}`}
              >
                {n}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="btn border border-ink/15 bg-white text-ink py-2 px-4 text-xs"
          >
            <FileText size={14} />
            Resume
          </button>
          <a href="#contact" className="btn bg-ink text-white py-2 px-4 text-xs">
            Hire Me
          </a>
        </div>

        <button
          type="button"
          className="md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-cream px-5 pb-4 border-b border-ink/10"
          >
            {D.nav.map((n) => (
              <li key={n}>
                <a
                  onClick={() => setOpen(false)}
                  className="block py-3 font-medium border-b border-ink/5"
                  href={`#${n.toLowerCase()}`}
                >
                  {n}
                </a>
              </li>
            ))}
            <li className="pt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenResume();
                }}
                className="btn border border-ink/15 bg-white text-ink flex-1 justify-center"
              >
                <FileText size={15} />
                View Resume
              </button>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

function Typing() {
  const [i, setI] = useState(0);
  const [t, setT] = useState('');
  const [del, setDel] = useState(false);

  useEffect(() => {
    const w = D.roles[i];
    const id = setTimeout(
      () => {
        if (!del) {
          setT(w.slice(0, t.length + 1));
          if (t.length + 1 === w.length) {
            setTimeout(() => setDel(true), 1200);
          }
        } else {
          setT(w.slice(0, t.length - 1));
          if (t.length - 1 === 0) {
            setDel(false);
            setI((i + 1) % D.roles.length);
          }
        }
      },
      del ? 38 : 75
    );
    return () => clearTimeout(id);
  }, [t, del, i]);

  return (
    <span className="text-accent" aria-live="off">
      {t}
      <span className="animate-pulse">|</span>
    </span>
  );
}

function Social() {
  const items = [
    D.PROFILE.github && [Github, D.PROFILE.github, 'GitHub'],
    D.PROFILE.linkedin && [Linkedin, D.PROFILE.linkedin, 'LinkedIn'],
    [Mail, `mailto:${D.PROFILE.email}`, 'Email'],
    [Phone, `tel:${D.PROFILE.phone.replace(/\s+/g, '')}`, 'Phone'],
  ].filter(Boolean);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map(([Icon, href, label]) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer' : undefined}
          aria-label={label}
          title={label}
          className="w-10 h-10 grid place-items-center rounded-full border border-ink/15 bg-white/75 hover:bg-ink hover:text-white transition"
        >
          <Icon size={17} />
        </a>
      ))}
      <span className="text-xs font-mono text-ink/55 pl-1">
        {D.PROFILE.email}
      </span>
    </div>
  );
}

function Hero({ onOpenResume }) {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-editorial-grid overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 pt-28 pb-16 min-h-screen grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.1, duration: 0.75 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/85 px-3.5 py-1.5 text-[11px] font-mono font-medium text-ink/75 shadow-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Open to GenAI &amp; Software Engineering Roles
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.08] tracking-tight">
            Hi, I&apos;m {D.PROFILE.fullName},
            <br />
            <Typing />
          </h1>

          <p className="mt-6 text-ink/65 max-w-lg leading-relaxed">
            Computer Science undergraduate building{' '}
            <strong className="font-semibold text-ink">RAG pipelines</strong>,{' '}
            <strong className="font-semibold text-ink">
              structured JSON LLM workflows
            </strong>
            , and{' '}
            <strong className="font-semibold text-ink">NLP systems</strong> — backed
            by full-stack engineering in React, FastAPI, Node.js, and Spring Boot.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#projects" className="btn bg-ink text-white">
              Explore Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn border border-ink/15 bg-white">
              Contact Me
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="btn border border-accent/30 bg-accent/10 text-accent hover:bg-accent hover:text-white"
            >
              <FileText size={16} />
              View Resume
            </button>
          </div>

          <div className="mt-8">
            <Social />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.25, duration: 0.8 }}
          className="relative pb-6"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
          >
            <HeroShowcaseMonitor />
          </motion.div>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
            className="absolute -top-6 -right-2 text-accent"
          >
            <Sparkles />
          </motion.span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 4.2 }}
            className="absolute -bottom-2 -left-3 card px-3.5 py-2 text-xs font-semibold flex items-center gap-2"
          >
            <Code2 size={14} className="text-accent" />
            GenAI · RAG · React · FastAPI
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <div className="bg-sand relative">
      <Sec id="skills" className="pt-12 pb-16">
        <Head
          kicker="Technical Stack"
          title="MY SKILLSET"
          sub="Generative AI, full-stack engineering, databases, and automation tooling."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {D.skills.map(({ group, tag, items }, gi) => (
            <Reveal key={group} delay={gi * 0.07}>
              <div className="card p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="font-bold text-base text-ink">{group}</h3>
                    <span className="font-mono text-[10px] font-semibold tracking-widest px-2.5 py-1 rounded-full bg-accent/10 text-accent">
                      {tag}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -2 }}
                        className="tag text-ink/85 bg-cream/90"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Head
          kicker="Workflow"
          title="How I Build"
          sub="A structured loop from problem framing to benchmarked delivery."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {D.process.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6 }} className="card p-6 h-full">
                <span className="text-4xl font-extrabold text-accent/85 font-mono">
                  0{i + 1}
                </span>
                <h3 className="font-bold mt-3 text-lg">{t}</h3>
                <p className="text-sm text-ink/60 mt-2 leading-relaxed">{d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Sec>

      <div
        aria-hidden="true"
        className="pointer-events-none w-full leading-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-[38px] sm:h-[52px]"
        >
          <path
            d="M0,18 C420,72 1020,-6 1440,42 L1440,72 L0,72 Z"
            fill="#faf8f5"
          />
        </svg>
      </div>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Gen AI & ML', 'Full Stack'];
  const visible =
    filter === 'All'
      ? D.projects
      : D.projects.filter((p) => p.category === filter);

  return (
    <Sec id="projects">
      <Head
        kicker="Selected Engineering Work"
        title="Projects & Builds"
        sub="Each project starts with a real bottleneck and ships with measurable, structured execution."
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition border ${
                active
                  ? 'bg-ink text-white border-ink shadow-sm'
                  : 'bg-white/80 text-ink/70 border-ink/10 hover:border-accent/40 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-8">
        {visible.map((p, i) => (
          <Reveal key={p.id}>
            <motion.article
              whileHover={{ y: -4 }}
              className="card grid md:grid-cols-5 overflow-hidden"
            >
              <div className="md:col-span-2 bg-ink text-white p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-3xl font-extrabold font-mono text-white/25 leading-none">
                    0{i + 1}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-violet-200 border border-white/10">
                    {p.kind}
                  </span>
                </div>

                <ProjectPreviewArt id={p.id} />

                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-white/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
                    {p.subtitle}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold mt-1.5 tracking-tight">
                    {p.name}
                  </h3>

                  <div className="mt-5 space-y-3.5 text-sm leading-relaxed">
                    <div className="rounded-2xl bg-cream/80 border border-ink/5 p-4">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-ink/50 font-semibold mb-1">
                        Problem
                      </p>
                      <p className="text-ink/75">{p.problem}</p>
                    </div>

                    <div className="rounded-2xl bg-accent/[0.05] border border-accent/15 p-4">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold mb-1">
                        Solution
                      </p>
                      <p className="text-ink/85">{p.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {p.gh ? (
                    <a
                      href={p.gh}
                      target="_blank"
                      rel="noreferrer"
                      className="btn bg-ink text-white"
                    >
                      <Github size={16} />
                      View on GitHub
                    </a>
                  ) : (
                    <a
                      href={`mailto:${D.PROFILE.email}?subject=${encodeURIComponent(
                        `Repo / Demo Inquiry: ${p.name}`
                      )}`}
                      className="btn border border-ink/15 bg-white text-ink text-xs"
                    >
                      <Github size={15} />
                      Request Repository Link
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Sec>
  );
}

function Experience() {
  return (
    <Sec id="experience">
      <Head
        kicker="Journey"
        title="Work Experience & Leadership"
        sub="Internships in full-stack engineering and machine learning alongside campus outreach."
      />
      <div className="grid md:grid-cols-3 gap-6">
        {D.jobs.map((j, i) => (
          <Reveal key={j.role + j.org} delay={i * 0.08}>
            <div className="card p-7 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-accent">
                    <Briefcase size={13} />
                    {j.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold mt-3">{j.role}</h3>
                <p className="text-ink/65 text-sm font-medium">{j.org}</p>
                <p className="text-xs text-accent font-medium mt-2">
                  {j.projectTitle}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-ink/75">
                  {j.pts.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="text-accent font-bold">•</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-ink/10 flex flex-wrap gap-1.5">
                {j.tools.map((t) => (
                  <span key={t} className="tag text-[11px]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Sec>
  );
}

function CertsAndAchievements() {
  return (
    <Sec id="achievements">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <Reveal>
          <p className="text-xs tracking-[0.25em] uppercase text-accent font-semibold mb-2">
            Recognition
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-6">
            Achievements
          </h2>
          <div className="space-y-4">
            {D.achievements.map((a) => (
              <div key={a.title} className="card p-6 border-accent/20">
                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-2xl bg-accent/10 text-accent grid place-items-center shrink-0">
                    <Trophy size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold text-base text-ink">{a.title}</h3>
                    <p className="text-xs font-semibold text-accent mt-0.5">
                      {a.subtitle}
                    </p>
                    <p className="text-sm text-ink/70 mt-2.5 leading-relaxed">
                      {a.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {a.tags.map((tag) => (
                        <span key={tag} className="tag text-[11px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-xs tracking-[0.25em] uppercase text-accent font-semibold mb-2">
            Credentials
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-6">
            Certifications
          </h2>
          <div className="space-y-4">
            {D.certs.map((c) => (
              <div
                key={c.title}
                className="card p-5 flex items-center gap-4"
              >
                <span className="w-10 h-10 rounded-xl bg-accent/10 text-accent grid place-items-center shrink-0">
                  <Award size={18} />
                </span>
                <div>
                  <p className="font-semibold text-sm text-ink">{c.title}</p>
                  <p className="text-xs text-ink/60 mt-0.5">{c.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Sec>
  );
}

function Soft() {
  return (
    <Sec id="soft">
      <Head
        kicker="Core Competencies"
        title="How I Work With Teams"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {D.soft.map(([t, d], i) => (
          <Reveal key={t} delay={(i % 4) * 0.07}>
            <motion.div whileHover={{ y: -5 }} className="card p-6 h-full">
              <Sparkles size={18} className="text-accent" />
              <h3 className="font-semibold mt-3">{t}</h3>
              <p className="text-sm text-ink/60 mt-1 leading-relaxed">{d}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Sec>
  );
}

function ContactField({
  k,
  label,
  type = 'text',
  area,
  value,
  error,
  onChange,
  disabled,
}) {
  const C = area ? 'textarea' : 'input';
  return (
    <div>
      <label htmlFor={k} className="text-sm font-medium">
        {label}
      </label>
      <C
        id={k}
        name={k}
        type={area ? undefined : type}
        rows={area ? 5 : undefined}
        value={value}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${k}-e` : undefined}
        className="mt-1 w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm disabled:opacity-60"
      />
      {error && (
        <p id={`${k}-e`} role="alert" className="text-xs text-red-600 mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' });
  const [err, setErr] = useState({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '', draft: null });
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (key, value) => {
    const ok = await copyText(value);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    }
  };

  const set = (k) => (e) => {
    const val = e.target.value;
    setF((prev) => ({ ...prev, [k]: val }));
    if (err[k]) setErr((prev) => ({ ...prev, [k]: '' }));
  };

  const buildMailto = (draft) => {
    const subj = encodeURIComponent(`[Portfolio] ${draft.subject}`);
    const body = encodeURIComponent(
      `Hi Sowjanya,\n\n${draft.message}\n\nBest,\n${draft.name} (${draft.email})`
    );
    return `mailto:${D.PROFILE.email}?subject=${subj}&body=${body}`;
  };

  const submit = async (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
      x.email = 'Please enter a valid email address.';
    }
    if (f.subject.trim().length < 3) x.subject = 'Please add a subject.';
    if (f.message.trim().length < 10) {
      x.message = 'Message should be at least 10 characters.';
    }
    setErr(x);
    if (Object.keys(x).length) {
      setStatus({ type: '', text: '', draft: null });
      return;
    }

    const cleanDraft = {
      name: f.name.trim(),
      email: f.email.trim(),
      subject: f.subject.trim(),
      message: f.message.trim(),
    };

    setSending(true);
    setStatus({ type: '', text: '', draft: null });
    try {
      const web3Key = import.meta.env.VITE_WEB3FORMS_KEY || D.PROFILE.web3formsKey;
      let res;
      let data = {};

      if (web3Key) {
        res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3Key,
            name: cleanDraft.name,
            email: cleanDraft.email,
            replyto: cleanDraft.email,
            subject: `[Portfolio] ${cleanDraft.subject}`,
            message: cleanDraft.message,
            from_name: 'Makka Sowjanya Portfolio',
          }),
        });
        data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Could not deliver via web relay.');
        }
      } else {
        res = await fetch(`https://formsubmit.co/ajax/${D.PROFILE.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: cleanDraft.name,
            email: cleanDraft.email,
            _replyto: cleanDraft.email,
            _subject: `[Portfolio] ${cleanDraft.subject}`,
            subject: cleanDraft.subject,
            message: cleanDraft.message,
            _template: 'table',
            _captcha: 'false',
          }),
        });
        data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || 'Direct form relay unavailable.');
        }
      }

      setF({ name: '', email: '', subject: '', message: '' });
      setStatus({
        type: 'success',
        text: `Message sent successfully to ${D.PROFILE.email}! Thank you for reaching out.`,
        draft: null,
      });
    } catch (error) {
      const reason = error instanceof Error && error.message ? error.message : '';
      const isActivation = /activat/i.test(reason);
      setStatus({
        type: 'fallback',
        text: isActivation
          ? `One-time FormSubmit activation pending on ${D.PROFILE.email}. Meanwhile, send immediately via your email app or copy your message below:`
          : `Could not reach the online relay right now. Use the buttons below to send directly via your email app or copy the message:`,
        draft: cleanDraft,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Sec id="contact">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <Reveal>
          <p className="text-xs tracking-[0.25em] uppercase text-accent font-semibold mb-3">
            Let&apos;s Connect
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Let&apos;s Build Something{' '}
            <span className="underline decoration-accent decoration-4 underline-offset-8">
              Meaningful.
            </span>
          </h2>
          <p className="mt-5 text-ink/65 max-w-md leading-relaxed">
            Looking for a Generative AI or Full-Stack Software Engineering intern/grad,
            or want to collaborate on an LLM or web product? Reach out anytime.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <a
                className="inline-flex items-center gap-2 font-medium hover:text-accent"
                href={`mailto:${D.PROFILE.email}`}
              >
                <Mail size={16} className="text-accent" />
                {D.PROFILE.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', D.PROFILE.email)}
                className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-white px-2.5 py-1 text-[11px] font-medium hover:border-accent transition"
              >
                {copiedKey === 'email' ? (
                  <Check size={12} className="text-accent" />
                ) : (
                  <Copy size={12} />
                )}
                {copiedKey === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                className="inline-flex items-center gap-2 font-medium hover:text-accent"
                href={`tel:${D.PROFILE.phone.replace(/\s+/g, '')}`}
              >
                <Phone size={16} className="text-accent" />
                {D.PROFILE.phone}
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', D.PROFILE.phone)}
                className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-white px-2.5 py-1 text-[11px] font-medium hover:border-accent transition"
              >
                {copiedKey === 'phone' ? (
                  <Check size={12} className="text-accent" />
                ) : (
                  <Copy size={12} />
                )}
                {copiedKey === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>

            {D.PROFILE.github && (
              <a
                className="flex items-center gap-2 font-medium hover:text-accent"
                href={D.PROFILE.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} className="text-accent" />
                GitHub
              </a>
            )}
            {D.PROFILE.linkedin && (
              <a
                className="flex items-center gap-2 font-medium hover:text-accent"
                href={D.PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} className="text-accent" />
                LinkedIn
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="card p-7 space-y-4">
            <h3 className="font-bold text-lg">Tell me about your idea.</h3>
            <ContactField
              k="name"
              label="Name"
              value={f.name}
              error={err.name}
              onChange={set('name')}
              disabled={sending}
            />
            <ContactField
              k="email"
              label="Email"
              type="email"
              value={f.email}
              error={err.email}
              onChange={set('email')}
              disabled={sending}
            />
            <ContactField
              k="subject"
              label="Subject"
              value={f.subject}
              error={err.subject}
              onChange={set('subject')}
              disabled={sending}
            />
            <ContactField
              k="message"
              label="Message"
              area
              value={f.message}
              error={err.message}
              onChange={set('message')}
              disabled={sending}
            />
            <button
              className="btn bg-ink text-white w-full justify-center disabled:opacity-60"
              type="submit"
              disabled={sending}
            >
              <Send size={16} />
              {sending ? 'Sending...' : 'Send Message'}
            </button>
            {status.text && (
              <div
                role="status"
                className={`rounded-2xl p-3.5 text-xs sm:text-sm border ${
                  status.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-medium'
                    : 'bg-accent/[0.06] border-accent/20 text-ink/85'
                }`}
              >
                <p>{status.text}</p>
                {status.draft && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={buildMailto(status.draft)}
                      className="btn bg-accent text-white py-1.5 px-3.5 text-xs"
                    >
                      <Mail size={13} />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          'draft',
                          `To: ${D.PROFILE.email}\nSubject: [Portfolio] ${status.draft.subject}\nFrom: ${status.draft.name} <${status.draft.email}>\n\n${status.draft.message}`
                        )
                      }
                      className="btn border border-ink/15 bg-white text-ink py-1.5 px-3.5 text-xs"
                    >
                      {copiedKey === 'draft' ? (
                        <Check size={13} className="text-accent" />
                      ) : (
                        <Copy size={13} />
                      )}
                      {copiedKey === 'draft' ? 'Copied Draft' : 'Copy Message'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </Sec>
  );
}

function Footer({ top }) {
  return (
    <footer className="no-print border-t border-ink/10 bg-sand/50">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row gap-6 items-center justify-between text-sm">
        <div>
          <p className="font-bold">
            {D.PROFILE.fullName}
            <span className="text-accent">.</span>
          </p>
          <p className="text-ink/50 text-xs mt-0.5">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
        <ul className="flex flex-wrap gap-5 justify-center text-ink/75">
          {D.nav.map((n) => (
            <li key={n}>
              <a className="hover:text-accent" href={`#${n.toLowerCase()}`}>
                {n}
              </a>
            </li>
          ))}
        </ul>
        <Social />
      </div>
      {top && (
        <a
          href="#home"
          aria-label="Back to top"
          className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-ink text-white grid place-items-center shadow-soft hover:bg-accent transition"
        >
          <ArrowUp size={18} />
        </a>
      )}
    </footer>
  );
}

export default function App() {
  const [intro, setIntro] = useState(true);
  const [top, setTop] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const f = () => setTop(window.scrollY > 600);
    window.addEventListener('scroll', f);
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <>
      <AnimatePresence>
        {intro && <Intro done={() => setIntro(false)} />}
      </AnimatePresence>
      <Nav onOpenResume={() => setResumeOpen(true)} />
      <main className="no-print">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <Skills />
        <Projects />
        <Experience />
        <BeyondCodeSection />
        <CertsAndAchievements />
        <Soft />
        <Contact />
      </main>
      <Footer top={top} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
