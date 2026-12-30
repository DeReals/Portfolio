"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  Github,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import {
  education,
  experience,
  LINKS,
  moreProjects,
  nav,
  projects,
  site,
  skills,
  stats,
  type Project,
} from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

function ScrollProgress() {
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScale(scrollable > 0 ? window.scrollY / scrollable : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="scroll-progress" style={{ transform: `scaleX(${scale})` }} />;
}

function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame = 0;
    const move = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (dot.current) dot.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    };
    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ring.current) ring.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      frame = requestAnimationFrame(animate);
    };
    const enter = (event: Event) => {
      if ((event.target as Element).closest("a, button, article")) ring.current?.classList.add("is-hovering");
    };
    const leave = (event: Event) => {
      if ((event.target as Element).closest("a, button, article")) ring.current?.classList.remove("is-hovering");
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", enter);
    document.addEventListener("mouseout", leave);
    frame = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", enter);
      document.removeEventListener("mouseout", leave);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <><div ref={dot} className="cursor-dot" /><div ref={ring} className="cursor-ring" /></>;
}

function MagneticLink({ children, href, className, download }: { children: React.ReactNode; href: string; className: string; download?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate(${Math.max(-8, Math.min(8, x * 0.12))}px, ${Math.max(-8, Math.min(8, y * 0.12))}px)`;
    };
    const reset = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);
  return <a ref={ref} href={href} download={download} className={className}>{children}</a>;
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("home");
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > lastY.current && y > 160);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = [
      { id: "home", threshold: 0 },
      { id: "about", threshold: 0 },
      { id: "projects", threshold: 0 },
      { id: "experience", threshold: 0 },
      { id: "skills", threshold: 0 },
      { id: "contact", threshold: 0 },
    ];

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = "home";

      for (const target of targets) {
        const el = document.getElementById(target.id);
        if (el && el.offsetTop <= marker) current = target.id;
      }

      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const navLinks = [{ label: "About", href: "#about" }, ...nav.slice(1)];
  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: hidden ? -88 : 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease }}
        className="fixed inset-x-0 top-0 z-50 border-b"
        style={{
          borderColor: scrolled ? "var(--border)" : "transparent",
          background: "rgba(10,10,10,0.78)",
          backdropFilter: "blur(12px)",
          height: scrolled ? 64 : 72,
        }}
      >
        <nav className="container-page h-full flex items-center justify-between" aria-label="Primary navigation">
          <a href="#home" className="font-mono text-accent text-sm tracking-widest" aria-label="David Ogunbanjo, back to top">DO</a>
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <a key={item.label} href={item.href} className={`nav-link relative py-5 text-sm text-muted transition-colors hover:text-accent ${isActive ? "is-active" : ""}`}
                  style={{ color: isActive ? "var(--accent)" : undefined }}>
                  {item.label}
                </a>
              );
            })}
            <a href="/David_Ogunbanjo_Resume.pdf" target="_blank" rel="noreferrer" className="button-ghost !min-h-9 !px-4">Résumé</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-muted hover:text-accent"><Github size={19} /></a>
          </div>
          <button type="button" className="md:hidden" onClick={() => setOpen(true)} aria-label="Open navigation menu"><Menu /></button>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-background px-6 py-5"
          >
            <div className="flex justify-between">
              <span className="font-mono text-accent">DO</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close navigation menu"><X /></button>
            </div>
            <div className="m-auto flex w-full max-w-sm flex-col items-center gap-7">
              {navLinks.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="font-display text-3xl hover:text-accent">{item.label}</a>
              ))}
              <a href="/David_Ogunbanjo_Resume.pdf" target="_blank" rel="noreferrer" className="button-primary mt-2">Résumé</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28 pb-16 flex items-center">
      <div className="dot-grid absolute inset-0" />
      <div className="hero-glow" />
      <div className="container-page relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_390px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-2 text-[11px] text-text-muted" style={{ fontFamily: "var(--font-mono)" }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-success" />
              </span>
              {site.status}
            </div>
            <p className="mono-label mt-7 text-accent">Hi, my name is</p>
            <h1 className="mt-3 max-w-5xl font-display text-[clamp(3rem,8vw,5.5rem)] font-bold leading-[1.05] tracking-[-0.02em]">
              David Ogunbanjo.
            </h1>
            <h2 className="gradient-text mt-3 max-w-4xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              I build full-stack products &amp; applied ML systems.
            </h2>
            <p className="mt-6 max-w-[36rem] text-base leading-[1.75] text-muted">{site.bio}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticLink href="#projects" className="button-primary">View my work <ArrowDown size={17} /></MagneticLink>
              <MagneticLink href="#contact" className="button-ghost">Get in touch</MagneticLink>
              <MagneticLink href="/David_Ogunbanjo_Resume.pdf" download className="button-ghost">Résumé</MagneticLink>
              <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="ml-1 text-muted hover:text-accent"><Github size={21} /></a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-muted hover:text-accent"><Linkedin size={21} /></a>
            </div>
          </Reveal>
          <Reveal className="mx-auto mt-4 lg:mt-0" delay={0.12}>
            <div className="profile-frame mx-auto">
              <div className="profile-grid" />
              <Image
                src="/profile.jpg"
                alt="David Ogunbanjo"
                width={2208}
                height={2425}
                priority
                className="profile-image"
              />
              <div className="profile-badge">
                <span className="profile-badge-dot" />
                <span>LOYOLA · 2027</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <a href="#projects" aria-label="Scroll to projects" className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-accent"><ChevronDown /></a>
    </section>
  );
}

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? target : 0);
  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1200, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, reduced]);
  return <span ref={ref}>{value.toLocaleString("en-US")}{suffix}</span>;
}

function Stats() {
  return (
    <section aria-label="Career statistics" className="border-y border-border" style={{ background: "var(--section)" }}>
      <div className="container-page grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.08} className="border-border px-4 py-8 text-center border-b lg:border-b-0 lg:border-r last:border-r-0">
            <div className="font-mono text-2xl text-accent md:text-3xl"><Counter target={stat.value} suffix={stat.suffix} /></div>
            <p className="mt-2 text-sm text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["TypeScript", "React", "Next.js", "PostgreSQL", "Python", "TensorFlow", "Supabase", "OpenCV"];
  return (
    <div className="marquee" aria-label="Technology stack">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group} aria-hidden={group === 1}>
            {items.map((item) => <span key={`${group}-${item}`}>{item}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section" style={{ background: "var(--section)" }}>
      <div className="container-page grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <SectionHeader number="" title="About" />
        <Reveal>
          <p className="max-w-3xl text-lg leading-8 text-muted">
            I&apos;m David Ogunbanjo, a Computer Science student at Loyola University Maryland focused on building reliable full-stack products and applied machine learning systems. I care about secure data design, thoughtful interfaces, and work that moves from prototype to production.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function SectionHeader({ number, title, subline }: { number: string; title: string; subline?: string }) {
  return (
    <Reveal>
      <div className="flex items-baseline gap-3">
        {number && <span className="font-mono text-sm text-accent">{number}.</span>}
        <h2 className="section-title font-display font-bold">{title}</h2>
      </div>
      {subline && <p className="mt-3 text-muted">{subline}</p>}
    </Reveal>
  );
}

function ProjectCard({ project, index, compact = false }: { project: Project; index: number; compact?: boolean }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className={`card h-full overflow-hidden ${compact ? "flex flex-col" : "grid lg:grid-cols-2"} ${!compact && index % 2 === 1 ? "lg:[&_.project-visual]:order-2" : ""}`}>
        <div className={`project-visual relative overflow-hidden border-b border-border ${compact ? "h-[240px] sm:h-[280px]" : "min-h-[280px] lg:min-h-[390px] lg:border-b-0 lg:border-r"}`}
          style={{ background: project.palette }}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(230,237,247,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(230,237,247,.08) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span className="font-mono text-xs text-accent">// replace with real screenshot</span>
            <span className="mt-3 font-mono text-lg text-text sm:text-xl">{project.repoName}</span>
          </div>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 transition-opacity duration-250 hover:opacity-100 focus:opacity-100">
              <span className="font-mono text-sm text-accent">Try it live →</span>
            </a>
          )}
        </div>
        <div className={`flex flex-col p-6 sm:p-8 ${compact ? "min-h-[390px]" : "lg:p-10"}`}>
          <p className={`font-mono text-xs uppercase tracking-[0.08em] text-accent ${compact ? "min-h-8" : ""}`}>{project.kicker}</p>
          <h3 className={`mt-3 font-display text-2xl font-bold ${compact ? "min-h-16" : ""}`}>{project.title}</h3>
          <ul className={`mt-5 space-y-3 text-[15px] leading-relaxed text-muted ${compact ? "min-h-[150px]" : ""}`}>
            {project.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" /><span>{bullet}</span></li>)}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.chips.map((chip) => <span key={chip} className="chip">{chip}</span>)}
          </div>
          <div className="mt-auto flex flex-wrap gap-5 pt-8 text-sm">
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-accent hover:underline">Live Demo <ExternalLink size={15} /></a>
            ) : <span className="flex items-center gap-2 text-muted">Demo coming soon</span>}
            {project.repoUrl ? (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-text hover:text-accent"><Github size={15} /> Source</a>
            ) : <span className="flex items-center gap-2 text-muted"><Github size={15} /> Source coming soon</span>}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-page">
        <SectionHeader number="01" title="Featured Projects" subline="Live demos, real code — click anything." />
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2">
          {[...projects, ...moreProjects].map((project, index) => <ProjectCard key={project.title} project={project} index={index} compact />)}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section border-t border-border/60">
      <div className="container-page">
        <SectionHeader number="02" title="Experience" />
        <div className="relative mt-12 ml-2 border-l border-border pl-8 sm:ml-4 sm:pl-10">
          {experience.map((item) => (
            <Reveal key={item.role} className="relative mb-12 last:mb-0">
              <span className="absolute -left-[38px] top-1 h-3 w-3 rounded-full border-2 border-background bg-accent sm:-left-[46px]" />
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-display text-xl font-bold">{item.role}</h3>
                  <p className="mt-1 text-muted">{item.org}</p>
                </div>
                <div className="flex items-center gap-3">
                  {item.tag && <span className="chip border-accent/30 text-accent">{item.tag}</span>}
                  <span className="font-mono text-xs text-muted">{item.date}</span>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-muted">
                {item.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{bullet}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section border-t border-border/60">
      <div className="container-page">
        <SectionHeader number="03" title="Skills & Tools" />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.08}>
              <article className="card h-full p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => <span key={item} className="chip">{item}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section border-t border-border/60">
      <div className="container-page">
        <SectionHeader number="04" title="Beyond the Code" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {education.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.08}>
              <article className="card h-full p-7">
                <h3 className="font-display text-xl font-bold">{card.title}</h3>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
                  {card.lines.map((line) => <p key={line}>{line}</p>)}
                  {"detail" in card && card.detail && <div className="flex flex-wrap gap-2">{card.detail.map((item) => <span key={item} className="chip">{item}</span>)}</div>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    await navigator.clipboard.writeText(LINKS.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section id="contact" className="section border-t border-border/60">
      <div className="container-page text-center">
        <Reveal>
          <p className="font-mono text-sm text-accent">What&apos;s next?</p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] font-bold">Let&apos;s build something.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted">I&apos;m looking for Summer 2027 software engineering internships and new-grad opportunities — my inbox is always open.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${LINKS.email}`} className="button-primary">Say hello <ArrowUpRight size={17} /></a>
            <button type="button" onClick={copyEmail} className="button-ghost min-w-36">
              {copied ? <><Check size={16} /> Copied ✓</> : "Copy email"}
            </button>
          </div>
          <div className="mt-8 flex justify-center gap-5">
            <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-muted hover:text-accent"><Github /></a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-muted hover:text-accent"><Linkedin /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-center text-sm text-muted sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} David Ogunbanjo · Baltimore, MD</p>
        <div className="flex items-center gap-5">
          <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hover:text-accent"><Github size={18} /></a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hover:text-accent"><Linkedin size={18} /></a>
          {LINKS.portfolioRepo ? (
            <a href={LINKS.portfolioRepo} target="_blank" rel="noreferrer" className="hover:text-accent">Designed &amp; built with Next.js + Tailwind — View source</a>
          ) : (
            <span>Designed &amp; built with Next.js + Tailwind</span>
          )}
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <div className="grain" />
      <a href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-20 rounded bg-accent px-4 py-2 text-background transition-transform focus:translate-y-0">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
