import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Code,
  Download,
  Link2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Server,
  Shield,
  Wrench,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import {
  certifications,
  education,
  experience,
  navLinks,
  profile,
  projects,
  skillGroups,
} from "@/content/portfolio";

const pageTitle = "Rakshitha V — Cybersecurity & Software Development";
const pageDescription =
  "Portfolio of Rakshitha V: a third-year B.E. Cybersecurity student from Tamil Nadu, India, with projects in React, Node.js and Express.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const skillIcons = [Shield, Code, Server, Wrench] as const;

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main>
        <Hero />
        <Section id="about" title="About">
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {profile.about}
          </p>
        </Section>
        <Section id="skills" title="Skills" tone="muted">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, i) => {
              const Icon = skillIcons[i] ?? Code;
              return (
                <article
                  key={group.name}
                  className="card-hover rounded-lg border bg-card p-7"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-md bg-primary text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{group.name}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                        <span className="min-w-0">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Section>
        <Section id="projects" title="Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col card-hover rounded-lg border bg-card p-7"
              >
                <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-brand/60 bg-brand/15 px-3 py-0.5 text-xs tracking-wide"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnBase} bg-primary text-primary-foreground hover:bg-primary/90`}
                  >
                    Live Demo
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  {project.repos.map((repo) => (
                    <a
                      key={repo.href}
                      href={repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btnBase} border border-primary/25 hover:border-primary hover:bg-secondary`}
                    >
                      {repo.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Section id="experience" title="Experience & Leadership" tone="muted">
          <ol className="max-w-3xl space-y-12 border-l border-brand/60 pl-8">
            {experience.map((item) => (
              <li key={item.role} className="relative">
                <span
                  className="absolute -left-[37px] top-2.5 size-2.5 rounded-full bg-brand ring-4 ring-secondary"
                  aria-hidden="true"
                />
                <h3 className="text-xl font-bold">{item.role}</h3>
                <p className="mt-1 text-base font-light text-foreground/80">{item.org}</p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {item.meta}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Section>
        <Section id="resume" title="Resume">
          <iframe
            src={`${profile.resume}#view=FitH`}
            title="Resume of Rakshitha V"
            loading="lazy"
            className="hidden h-[1000px] w-full rounded-lg border bg-card md:block"
          />
          <div className="md:hidden">
            <p className="mb-6 text-base leading-relaxed text-muted-foreground">
              Download a copy of my resume as a PDF.
            </p>
            <a
              href={profile.resume}
              download="resume.pdf"
              className={`${btnBase} w-full bg-primary text-primary-foreground hover:bg-primary/90`}
            >
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </Section>
        <Section id="certifications" title="Certifications" tone="muted">
          <ul className="grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <li key={cert.name} className="card-hover rounded-lg border bg-card p-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {cert.issuer}
                </p>
                <p className="mt-2 font-medium leading-snug">{cert.name}</p>
                {cert.meta ? (
                  <p className="mt-2 text-sm text-muted-foreground">{cert.meta}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
        <Section id="education" title="Education">
          <article className="card-hover max-w-3xl rounded-lg border bg-card p-7">
            <h3 className="text-lg font-semibold">{education.school}</h3>
            <p className="mt-1 text-muted-foreground">{education.degree}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {education.facts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-brand/60 bg-brand/15 px-3 py-1 text-sm"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </article>
        </Section>
        <Contact />
      </main>
      <footer className="border-t border-navy-line bg-primary px-5 py-6 text-center text-sm text-primary-foreground/70">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy-line bg-primary/95 text-primary-foreground backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5"
      >
        <a href="#top" className="font-serif text-lg font-semibold" onClick={() => setOpen(false)}>
          {profile.name}
          <span className="text-brand">.</span>
        </a>
        <ul className="hidden items-center gap-6 text-sm lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-primary-foreground/75 transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md border border-navy-line lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </nav>
      {open ? (
        <ul id="mobile-menu" className="border-t border-navy-line px-5 py-3 lg:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block py-2.5 text-primary-foreground/85 hover:text-brand"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-primary px-5 pb-24 pt-40 text-primary-foreground sm:pb-36 sm:pt-52"
    >
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-brand">
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          {profile.location}
        </p>
        <h1 className="mt-5 text-5xl font-bold sm:text-7xl">{profile.name}</h1>
        <p className="mt-5 text-xl font-light text-primary-foreground/90 sm:text-2xl">
          {profile.title}
        </p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
          {profile.intro}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="#projects"
            className={`${btnBase} bg-brand text-brand-foreground hover:bg-brand/85`}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className={`${btnBase} border border-primary-foreground/40 hover:border-brand hover:text-brand`}
          >
            Contact Me
          </a>
          <a
            href={profile.resume}
            download="resume.pdf"
            className={`${btnBase} border border-primary-foreground/40 hover:border-brand hover:text-brand`}
          >
            <Download className="size-4" aria-hidden="true" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

function Section({
  id,
  title,
  tone = "light",
  children,
}: {
  id: string;
  title: string;
  tone?: "light" | "muted";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`border-t px-5 py-20 sm:py-32 ${tone === "muted" ? "bg-secondary" : "bg-background"}`}
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold sm:text-5xl">{title}</h2>
        <div className="mb-12 mt-6 h-px w-20 bg-brand" aria-hidden="true" />
        {children}
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/rakshitha-venkatesan-889081355",
      href: profile.linkedin,
      icon: Link2,
    },
    { label: "GitHub", value: "github.com/rakshitha120107", href: profile.github, icon: Code },
  ];

  return (
    <section id="contact" className="bg-primary px-5 py-20 text-primary-foreground sm:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold sm:text-5xl">Contact</h2>
        <div className="mt-6 h-px w-20 bg-brand" aria-hidden="true" />
        <p className="mb-10 mt-6 max-w-2xl text-lg text-primary-foreground/80">
          {profile.contactLine}
        </p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {links.map(({ label, value, href, icon: Icon }) => {
            const external = href.startsWith("http");
            return (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-lg border border-navy-line p-6 transition-colors duration-300 hover:border-brand hover:bg-primary-foreground/5"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-brand text-brand-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/60">
                      {label}
                    </span>
                    <span className="mt-1 block break-words font-medium">{value}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
