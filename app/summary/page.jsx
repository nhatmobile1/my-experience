"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { experience, profile, summary } from "@/lib/content";
import { typeset } from "@/lib/typeset";

export default function SummaryPage() {
  return (
    <div className="page">
      <div className="print:hidden sticky top-0 z-10 border-b border-rule bg-paper">
        <div className="frame sheet-bar">
          <Link className="btn btn-quiet" href="/">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="max-sm:sr-only">Back to portfolio</span>
          </Link>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => window.print()}
          >
            <Printer className="size-4" aria-hidden="true" />
            Print or save as PDF
          </button>
        </div>
      </div>

      <main className="sheet">
        <header className="sheet-head">
          <h1 className="sheet-name">{profile.name}</h1>
          <p className="nameplate-line">{profile.role}</p>
          <p className="meta sheet-contact">
            <span>{profile.email}</span>
            <span>{profile.linkedinLabel}</span>
          </p>
        </header>

        <section className="sheet-section" aria-labelledby="sum-executive">
          <h2 className="rubric" id="sum-executive">
            Executive Summary
          </h2>
          <p>{typeset(summary.executive)}</p>
        </section>

        <section className="sheet-section" aria-labelledby="sum-competencies">
          <h2 className="rubric" id="sum-competencies">
            Core Competencies
          </h2>
          <ul className="sheet-grid">
            {summary.competencies.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section className="sheet-section" aria-labelledby="sum-experience">
          <h2 className="rubric" id="sum-experience">
            Professional Experience
          </h2>
          {experience.map((role) => (
            <div className="sheet-role" key={`${role.company}-${role.title}`}>
              <div className="sheet-role-head">
                <h3 className="sheet-role-title">
                  {role.title}, <em>{role.company}</em>
                </h3>
                <p className="meta">{role.period}</p>
              </div>
              <ul className="points">
                {role.summaryHighlights.map((highlight) => (
                  <li key={highlight}>{typeset(highlight)}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="sheet-section" aria-labelledby="sum-achievements">
          <h2 className="rubric" id="sum-achievements">
            Key Achievements
          </h2>
          <dl className="sheet-defs">
            {summary.achievements.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{typeset(item.text)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="sheet-section" aria-labelledby="sum-technical">
          <h2 className="rubric" id="sum-technical">
            Technical Expertise
          </h2>
          <dl className="sheet-defs two-up">
            {summary.technical.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{typeset(item.text)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="sheet-section" aria-labelledby="sum-education">
          <h2 className="rubric" id="sum-education">
            Education &amp; Certifications
          </h2>
          <div>
            <p>{profile.education}</p>
            <p>
              {profile.certification.name} | {profile.certification.issuer}
            </p>
          </div>
        </section>

        <footer className="sheet-section">
          <p className="sheet-note">{summary.footnote}</p>
        </footer>
      </main>
    </div>
  );
}
