"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  FileText,
  Linkedin,
  Mail,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import {
  about,
  contactBlurb,
  experience,
  expertise,
  figures,
  profile,
  projects,
} from "@/lib/content";
import { typeset } from "@/lib/typeset";

const TABS = ["about", "experience", "projects"];
const TAB_LABELS = {
  about: "About",
  experience: "Experience",
  projects: "Projects",
};

const THEME_ORDER = ["system", "light", "dark"];
const THEME_META = {
  system: { label: "System", Icon: Monitor },
  light: { label: "Light", Icon: Sun },
  dark: { label: "Dark", Icon: Moon },
};

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("about");

  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash.replace("#", "");
      setActiveTab(TABS.includes(hash) ? hash : "about");
    };
    readHash();
    window.addEventListener("popstate", readHash);
    return () => window.removeEventListener("popstate", readHash);
  }, []);

  const selectTab = (tab, { focus = false } = {}) => {
    setActiveTab(tab);
    window.history.pushState(null, "", `#${tab}`);
    if (focus) document.getElementById(`tab-${tab}`)?.focus();
  };

  const onTabKeyDown = (event) => {
    const idx = TABS.indexOf(activeTab);
    const moves = {
      ArrowRight: TABS[(idx + 1) % TABS.length],
      ArrowLeft: TABS[(idx - 1 + TABS.length) % TABS.length],
      Home: TABS[0],
      End: TABS[TABS.length - 1],
    };
    const next = moves[event.key];
    if (!next) return;
    event.preventDefault();
    selectTab(next, { focus: true });
  };

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="frame enter">
        <div className="utility">
          <p className="kicker">Portfolio</p>
          <div className="utility-actions">
            <Link className="btn btn-quiet" href="/summary">
              <FileText className="size-4" aria-hidden="true" />
              <span className="max-sm:sr-only">Recruiter summary</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="nameplate">
          <h1 className="nameplate-name">{profile.name}</h1>
          <p className="nameplate-line">{profile.role}</p>
        </div>
      </header>

      <div className="tabs-bar">
        <div
          className="frame tabs"
          role="tablist"
          aria-label="Portfolio sections"
          onKeyDown={onTabKeyDown}
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`tab-${tab}`}
              className="tab"
              aria-selected={activeTab === tab}
              aria-controls={`panel-${tab}`}
              tabIndex={activeTab === tab ? 0 : -1}
              onClick={() => selectTab(tab)}
            >
              {TAB_LABELS[tab]}
            </button>
          ))}
        </div>
      </div>

      <div className="frame">
        <main id="main">
          <div
            key={activeTab}
            className="panel"
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            tabIndex={0}
          >
            {activeTab === "about" && <AboutPanel />}
            {activeTab === "experience" && <ExperiencePanel />}
            {activeTab === "projects" && <ProjectsPanel />}
          </div>
        </main>

        <footer className="colophon">
          <p className="meta" suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js
          </p>
          <div className="flex items-center gap-6">
            <a
              className="text-link meta"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a className="text-link meta" href={`mailto:${profile.email}`}>
              Email
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const current = mounted && THEME_META[theme] ? theme : "system";
  const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
  const { Icon, label } = THEME_META[current];

  return (
    <button
      type="button"
      className="btn btn-quiet btn-icon"
      onClick={() => setTheme(next)}
      aria-label={`Theme: ${label}. Switch to ${THEME_META[next].label}.`}
      title={`Theme: ${label}`}
    >
      {mounted ? (
        <Icon className="size-4" aria-hidden="true" />
      ) : (
        <span className="size-4" />
      )}
    </button>
  );
}

function AboutPanel() {
  const [lead, ...rest] = about.map(typeset);
  const words = lead.split(" ");
  const leadIn = words.slice(0, 4).join(" ");
  const remainder = words.slice(4).join(" ");

  return (
    <>
      <article aria-labelledby="about-headline">
        <header className="feature-head">
          <p className="rubric">Profile</p>
          <h2 className="headline" id="about-headline">
            {profile.headline}
          </h2>
          <p className="dek">{profile.dek}</p>
          <p className="byline">
            {profile.certification.name}
            <span>Certified by {profile.certification.issuer}</span>
          </p>
        </header>

        <div className="feature-grid">
          <div className="story">
            <p>
              <span className="lead-in">{leadIn}</span> {remainder}
            </p>
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside className="numbers" aria-labelledby="about-numbers">
            <h3 className="rubric" id="about-numbers">
              By the numbers
            </h3>
            <dl>
              {figures.map((figure) => (
                <div key={figure.label}>
                  <dt>{figure.label}</dt>
                  <dd>{figure.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </article>

      <section className="dept" aria-labelledby="about-expertise">
        <div className="dept-head">
          <h2 className="title" id="about-expertise">
            Expertise
          </h2>
        </div>
        <dl className="index-grid">
          {expertise.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="dept" aria-labelledby="about-contact">
        <div className="dept-head">
          <p className="rubric">Contact</p>
        </div>
        <div className="contact">
          <h2 className="headline" id="about-contact">
            Let&rsquo;s connect
          </h2>
          <p>{typeset(contactBlurb)}</p>
          <div className="actions">
            <a className="btn btn-solid" href={`mailto:${profile.email}`}>
              <Mail className="size-4" aria-hidden="true" />
              Email me
            </a>
            <a
              className="btn"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="size-4" aria-hidden="true" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function ExperiencePanel() {
  const companies = [...new Set(experience.map((role) => role.company))];

  return (
    <>
      <div className="dept-head">
        <h2 className="headline">Experience</h2>
        <p className="meta">{companies.join(" · ")}</p>
      </div>
      <div className="column">
        {experience.map((role) => (
          <article className="entry" key={`${role.company}-${role.title}`}>
            <div className="entry-head">
              <p className="rubric">{role.company}</p>
              <h3 className="title">{role.title}</h3>
              <p className="meta">{role.period}</p>
            </div>
            <ul className="points">
              {role.highlights.map((highlight) => (
                <li key={highlight}>{typeset(highlight)}</li>
              ))}
            </ul>
            <ul className="toolline" aria-label="Tools and skills">
              {role.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}

function ProjectsPanel() {
  const counts = projects.reduce((acc, project) => {
    acc[project.company] = (acc[project.company] || 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <div className="dept-head">
        <h2 className="headline">Projects</h2>
        <p className="meta">
          {projects.length} projects
          {Object.entries(counts).map(([company, count]) => (
            <span key={company}>
              {" · "}
              {company} {count}
            </span>
          ))}
        </p>
      </div>
      <div className="river">
        {projects.map((project, i) => (
          <article
            className={i === 0 ? "story-card lead-story" : "story-card"}
            key={project.title}
          >
            <p className="rubric">{project.company}</p>
            <h3 className="title">{project.title}</h3>
            <p className="story-dek">{typeset(project.description)}</p>
            {project.impact && (
              <p className="story-result">
                <span className="kicker">Result</span>
                {typeset(project.impact)}
              </p>
            )}
            <ul className="toolline" aria-label="Topics">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
