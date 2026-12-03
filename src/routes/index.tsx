import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  Award,
  Clock,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  RefreshCw,
  Server,
  Target,
  Terminal,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import {
  certificates,
  education,
  profile,
  projects,
  skillGroups,
  softSkills,
} from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohamed Afras | Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Mohamed Afras — Full Stack Developer and HNDIT undergraduate from Mannar, Sri Lanka.",
      },
      { property: "og:title", content: "Mohamed Afras | Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Projects, skills and education of Mohamed Afras, HNDIT undergraduate and aspiring software developer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Index() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <SoftSkills />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Socials() {
  return (
    <div className="flex items-center gap-3">
      <a href={profile.github} {...ext} aria-label="GitHub" className="social-btn">
        <GithubIcon className="h-5 w-5" />
      </a>
      <a href={profile.linkedin} {...ext} aria-label="LinkedIn" className="social-btn">
        <LinkedinIcon className="h-5 w-5" />
      </a>
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const [imgOk, setImgOk] = useState(true);
  const fade = (d: number) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: d },
        };
  return (
    <section id="home" className="hero-bg relative pt-28 pb-20 sm:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <motion.p {...fade(0)} className="chip">
            <span className="h-2 w-2 rounded-full bg-primary" /> Hello, I'm
          </motion.p>
          <motion.h1
            {...fade(0.1)}
            className="mt-5 font-display text-[clamp(2.5rem,7vw,4.5rem)] font-extrabold leading-[1.1] tracking-tight text-foreground"
          >
            Mohamed <span className="text-gradient">Afras</span>
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-5 text-lg font-semibold text-foreground/80">
            {profile.title}
          </motion.p>
          <motion.p {...fade(0.3)} className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            I'm an Information Technology undergraduate passionate about building modern web
            applications, solving real-world problems, and creating meaningful digital experiences.
          </motion.p>
          <motion.div {...fade(0.4)} className="mt-8 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
            <a href="#projects" className="btn-primary">
              View My Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a href={profile.resume} download="Mohamed-Afras-CV.pdf" className="btn-outline">
              <Download className="h-4 w-4" /> Download CV
            </a>
          </motion.div>
          <motion.div {...fade(0.5)} className="mt-8 flex flex-wrap items-center gap-4">
            <Socials />
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0" /> {profile.location}
            </span>
          </motion.div>
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-[88%] max-w-xs sm:max-w-sm lg:w-full lg:max-w-md"
        >
          <div className="portrait-glow" aria-hidden="true" />
          <div className="portrait-frame">
            {imgOk ? (
              <img
                src={profile.photo}
                alt="Portrait of Mohamed Afras"
                width={1086}
                height={1448}
                className="h-full w-full object-cover object-top"
                onError={() => setImgOk(false)}
              />
            ) : (
              <div className="grid h-full w-full place-items-center font-display text-6xl font-bold text-primary">
                MA
              </div>
            )}
          </div>
          <div className="float-card absolute -bottom-5 -left-3 sm:-left-6">
            <Code2 className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Focused on</p>
              <p className="text-sm font-semibold text-foreground">Full Stack Web</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const cards = [
    { icon: GraduationCap, label: "Education", value: "HNDIT Undergraduate" },
    { icon: Code2, label: "Specialization", value: "Web Development" },
    { icon: Target, label: "Career Goal", value: "Software Developer" },
  ];
  return (
    <section id="about" className="section bg-secondary/60">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="About" title="About Me" />
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              I am <strong className="text-foreground">Mohamed Afras</strong>, an enthusiastic
              Information Technology undergraduate currently pursuing my Higher National Diploma in
              Information Technology (HNDIT) at SLIATE.
            </p>
            <p>
              I am passionate about full-stack development, modern web technologies, and building
              user-friendly applications.
            </p>
            <p>
              Through academic projects and personal development, I continue to improve my technical
              knowledge, creativity, and problem-solving abilities.
            </p>
            <p>
              My goal is to become a professional software developer and contribute to innovative
              digital solutions.
            </p>
          </Reveal>
          <div className="grid gap-4">
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.1}>
                <div className="card-soft flex items-center gap-4">
                  <span className="icon-tile">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </p>
                    <p className="font-semibold text-foreground">{c.value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const groupIcons = {
  Frontend: Code2,
  Backend: Server,
  Programming: Terminal,
  Databases: Database,
  Tools: Wrench,
} as Record<string, typeof Code2>;

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
          sub="Technologies I work with across the stack."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = groupIcons[g.title] ?? Code2;
            return (
              <Reveal key={g.title} delay={i * 0.06}>
                <div className="card-soft card-hover h-full">
                  <div className="flex items-center gap-3">
                    <span className="icon-tile">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground">{g.title}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="skill-pill">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <section id="projects" className="section bg-secondary/60">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Work" title="Featured Projects" />
        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="project-card group">
                <div className="overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="aspect-video w-full object-contain transition-transform duration-700"
                  />
                </div>
                <div className="p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow">{p.category}</span>
                    <span className="font-display text-sm font-bold text-muted-foreground">
                      {p.number}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                    {p.title}
                  </h3>
                  <p
                    className={`mt-3 leading-relaxed text-muted-foreground ${openIdx === i ? "" : "line-clamp-2"}`}
                  >
                    {p.description}
                  </p>
                  {p.tech.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span key={t} className="skill-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
                    <button
                      onClick={() => setOpenIdx(openIdx === i ? null : i)}
                      className="btn-primary"
                    >
                      {openIdx === i ? "Hide Details" : "View Details"}{" "}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    {p.github ? (
                      <a href={p.github} {...ext} className="btn-outline">
                        <GithubIcon className="h-4 w-4" /> GitHub
                      </a>
                    ) : (
                      <span
                        className="btn-outline cursor-not-allowed opacity-60"
                        title="Repository link coming soon"
                      >
                        <GithubIcon className="h-4 w-4" /> Coming soon
                      </span>
                    )}
                  </div>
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
    <section id="education" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Journey" title="Education" />
        <ol className="relative ml-4">
          {education.map((e, i) => (
            <li key={e.title} className="relative mb-8 pl-6 last:mb-0 sm:pl-10">
              {i < education.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -left-[1px] top-4 bottom-[-3.4rem] w-0.5 bg-primary/20"
                />
              )}
              <span className="timeline-dot">
                <GraduationCap className="h-4 w-4" />
              </span>
              <Reveal delay={i * 0.1}>
                <div className="card-soft card-hover">
                  <span className="chip">{e.meta}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-foreground">{e.title}</h3>
                  {e.place && <p className="mt-1 text-sm text-muted-foreground">{e.place}</p>}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const softIcons = [Lightbulb, Users, MessageCircle, Clock, RefreshCw, Zap];

function SoftSkills() {
  return (
    <section id="soft-skills" className="section bg-secondary/60" aria-label="Soft Skills">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Strengths" title="Soft Skills" />
        <div className="grid gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {softSkills.map((s, i) => {
            const Icon = softIcons[i % softIcons.length]!;
            return (
              <Reveal key={s} delay={i * 0.05}>
                <div className="card-soft card-hover flex items-center gap-3">
                  <span className="icon-tile">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-medium text-foreground">{s}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Achievements" title="Certificates" />
        {certificates.length === 0 ? (
          <Reveal>
            <div className="card-soft flex flex-col items-center border-dashed py-14 text-center">
              <span className="icon-tile">
                <Award className="h-6 w-6" />
              </span>
              <p className="mt-4 font-display text-lg font-semibold text-foreground">
                Certificates coming soon
              </p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                New certifications will be added here as I continue learning.
              </p>
            </div>
          </Reveal>
        ) : (
          <ol className="relative ml-4">
            {certificates.map((c, i) => (
              <li key={c.title} className="relative mb-8 pl-6 last:mb-0 sm:pl-10">
                {i < certificates.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1px] top-4 bottom-[-3.4rem] w-0.5 bg-primary/20"
                  />
                )}
                <span className="timeline-dot">
                  <Award className="h-4 w-4" />
                </span>
                <Reveal delay={i * 0.1}>
                  <div className="card-soft card-hover">
                    <span className="chip">
                      {c.date}
                      {c.sector ? ` · ${c.sector}` : ""}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
                    {c.image && (
                      <a
                        href={c.image}
                        {...ext}
                        aria-label={`View full certificate: ${c.title}`}
                        className="mt-4 block max-w-sm overflow-hidden rounded-xl"
                      >
                        <img
                          src={c.image}
                          alt={c.title}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </a>
                    )}
                    {c.verifyUrl && (
                      <a
                        href={c.verifyUrl}
                        {...ext}
                        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary"
                      >
                        Verify <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const items = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: GithubIcon, label: "GitHub", value: "github.com/afras-am", href: profile.github },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "linkedin.com/in/afras-am",
      href: profile.linkedin,
    },
  ];
  return (
    <section id="contact" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="contact-panel">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <p className="eyebrow text-primary-foreground/80">Contact</p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                  Let's Connect
                </h2>
                <p className="mt-4 max-w-md text-primary-foreground/80">
                  I'm always open to learning opportunities, collaborations, and exciting
                  development projects. Feel free to get in touch!
                </p>
                <a href={`mailto:${profile.email}`} className="btn-light mt-8">
                  <Mail className="h-4 w-4" /> Send Email
                </a>
              </div>
              <ul className="grid gap-3">
                {items.map((it) => {
                  const inner = (
                    <>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-foreground/15">
                        <it.icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-wider text-primary-foreground/70">
                          {it.label}
                        </span>
                        <span className="block [overflow-wrap:anywhere] font-medium">{it.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={it.label}>
                      {it.href ? (
                        <a
                          href={it.href}
                          {...(it.href.startsWith("http") ? ext : {})}
                          className="contact-item"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="contact-item">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center md:flex-row">
        <a href="#home" className="font-display text-lg font-extrabold text-foreground">
          AFRAS DEV<span className="text-primary">.</span>
        </a>
        <p className="text-sm text-muted-foreground">© 2026 Mohamed Afras. All Rights Reserved.</p>
        <div className="flex items-center gap-3">
          <Socials />
          <a href={`mailto:${profile.email}`} aria-label="Email" className="social-btn">
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`btn-primary fixed bottom-6 right-6 z-40 h-11 w-11 justify-center p-0 transition-all duration-300 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
