"use client";

import Link from "next/link";
import { CV } from "@/data/cv";
import { cvLocaleForLang, primaryCvPdfFile, primaryCvPdfPath } from "@/lib/primaryCv";
import { useI18n } from "@/lib/i18n";
import { ContactConstellations, ContactTitleStars } from "@/components/ContactConstellations";
import { OrbitSelector } from "@/components/OrbitSelector";
import { GsapHeroName } from "@/components/GsapHeroName";
import { Magnetic } from "@/components/Magnetic";
import { ExperienceTrail } from "@/components/ExperienceTrail";
import { HERO_ROLE } from "@/lib/structuredData";

export function Hero() {
  const { t, tl, lang } = useI18n();
  // The generated Applied AI CV in the page language, at its current version.
  const cvLocale = cvLocaleForLang(lang);
  return (
    <section id="top" className="section hero-section">
      {/* Open stage: no box, just a feathered scrim behind the copy. The
          shooting stars steer clear of `data-sky-clear`. */}
      <div className="wrap hero-stage" data-sky-clear="">
        <div>
          <span className="eyebrow hero-eyebrow">{tl(CV.location)}</span>
        </div>

        <GsapHeroName text={CV.name} />

        <div>
          <p className="hero-role">
            <span className="hero-role-title">{HERO_ROLE}</span>{" "}
            <span className="hero-role-place">{tl({ es: "en Tucumán", en: "in Tucumán" })}</span>
          </p>
          <p className="hero-availability">
            {tl({ es: "Abierto a trabajo remoto · GMT-3", en: "Open to remote work · GMT-3" })}
          </p>
        </div>

        <div>
          <p className="hero-summary">
            {tl({
              es: "Transformo datos y procesos en software útil: agentes de IA, automatizaciones y productos web para problemas reales.",
              en: "I turn data and processes into useful software: AI agents, automations and web products for real problems.",
            })}
          </p>
        </div>

        <div>
          <div className="hero-actions-grid">
            <Magnetic strength={0.3}>
              <a
                href={primaryCvPdfPath(cvLocale)}
                download={primaryCvPdfFile(cvLocale) ?? undefined}
                className="hero-console-btn btn-theme-cv"
                data-hero-cv=""
              >
                <span className="btn-badge">{tl({ es: "CURRICULUM // PDF", en: "RESUME // PDF" })}</span>
                <span className="btn-text-row">
                  <span>{t("hero_cta_cv")}</span>
                </span>
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a href={CV.github} target="_blank" rel="noreferrer" className="hero-console-btn btn-theme-github">
                <span className="btn-badge">{tl({ es: "REPOSITORIOS // DEV", en: "REPOSITORIES // DEV" })}</span>
                <span className="btn-text-row">
                  <span className="btn-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </span>
                  <span>GitHub</span>
                </span>
              </a>
            </Magnetic>
            <Magnetic strength={0.3} className="hero-cta-booking">
              <a href="#booking" className="hero-console-btn btn-theme-call" data-hero-booking="">
                <span className="btn-badge">{tl({ es: "RESERVAR // CAL", en: "BOOK // CAL" })}</span>
                <span className="btn-text-row">
                  <span className="btn-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                  </span>
                  <span>{tl({ es: "Agendar llamada", en: "Book a call" })}</span>
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div>
          <div className="hero-proof">
            <Link href="/hackathons" className="hero-chip hero-chip-award">{tl({ es: "NASA Space Apps · Ganador nacional 2024", en: "NASA Space Apps · National winner 2024" })}</Link>
            <Link href="/teaching" className="hero-chip hero-chip-teaching">{tl({ es: "Docente n8n · Poder Judicial de Tucumán", en: "n8n instructor · Tucumán Judiciary" })}</Link>
          </div>
        </div>

        <div>
          <div className="scroll-cue hero-scroll-cue" aria-hidden>
            <span>⌄</span>
            <span>⌄</span>
            <span>⌄</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const { t } = useI18n();
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div>
          <div style={{ marginBottom: "2rem" }}>
            <span className="eyebrow" style={{ color: "var(--space)" }}>{t("career_path")}</span>
            <h2 className="h-display" style={{ fontSize: "clamp(2rem, 5vw, 3.4rem)", margin: "0.4rem 0 0" }}>
              {t("exp_title")}
            </h2>
          </div>
        </div>
        <ExperienceTrail />
      </div>
    </section>
  );
}

export function Education() {
  const { t, tl } = useI18n();
  return (
    <section id="education" className="section">
      <div className="wrap">
        <div>
          <h2 className="h-display" style={{ fontSize: "clamp(2rem, 5vw, 3.4rem)", margin: "0.4rem 0 2rem" }}>
            {t("edu_title")}
          </h2>
        </div>

        <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr" }}>
          {CV.education.map((ed, i) => (
            <div key={i}>
              <article className="glass" style={{ padding: "1.4rem 1.6rem" }}>
                <h3 style={{ margin: 0, fontSize: "1.2rem" }}>{tl(ed.degree)}</h3>
                <p className="accent-japan" style={{ margin: "0.3rem 0", fontWeight: 600 }}>{ed.institution}</p>
                <span className="chip">{tl(ed.period)}</span>
              </article>
            </div>
          ))}
        </div>

        <div>
          <h3 className="h-display" style={{ fontSize: "1.6rem", margin: "2.2rem 0 1rem" }}>{t("edu_certs")}</h3>
        </div>
        <div style={{ display: "grid", gap: "0.7rem", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {CV.certifications.map((c, i) => (
            <div key={i}>
              <div className="glass-soft tilt-card" style={{ padding: "1rem 1.2rem", height: "100%" }}>
                <strong style={{ fontSize: "0.98rem" }}>{tl(c.name)}</strong>
                {c.highlight && (
                  <span className="chip" style={{ marginLeft: "0.4rem", color: "var(--japan-2,#e9b949)" }}>{tl(c.highlight)}</span>
                )}
                <p style={{ margin: "0.4rem 0 0", color: "var(--muted)", fontSize: "0.82rem" }}>{c.school}</p>
                <p style={{ margin: "0.15rem 0 0", color: "var(--muted)", fontSize: "0.78rem", opacity: 0.8 }}>{tl(c.period)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const { t } = useI18n();
  return (
    <section id="projects" className="section" style={{ position: "relative" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
        <div>
          <h2 className="h-display glow-brain" style={{ fontSize: "clamp(2rem, 5vw, 3.4rem)", margin: "0.4rem 0 0.2rem" }}>
            {t("proj_title")}
          </h2>
        </div>
        <OrbitSelector />
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useI18n();
  return (
    <section
      id="contact"
      className="section"
      style={{ justifyContent: "flex-start" }}
    >
      <div
        className="wrap contact-stage"
        style={{
          display: "grid",
          gridTemplateRows: "1fr auto",
          textAlign: "center",
          rowGap: "1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            paddingTop: "clamp(4.5rem, 11vh, 7rem)",
          }}
        >
          <div className="contact-copy">
            <h2 className="h-display">{t("contact_title")}</h2>
            <ContactTitleStars />
          </div>

          <div className="contact-constellations" style={{ marginInline: "auto", width: "fit-content" }}>
            <ContactConstellations />
          </div>

          <Link className="hiring-agents-link" href="/for-agents">
            {t("agents_link")}
          </Link>
        </div>

        <footer style={{ padding: "2rem 0 0.5rem", textAlign: "center" }}>
          <div className="divider" style={{ maxWidth: 600, margin: "0 auto 1.2rem" }} />
          <p style={{ color: "var(--muted)", fontSize: "0.85rem", margin: 0 }}>
            © {new Date().getFullYear()} {CV.name}
          </p>
        </footer>
      </div>
    </section>
  );
}
