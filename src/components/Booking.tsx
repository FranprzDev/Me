"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { BOOKING } from "@/data/booking";

/**
 * Inline Cal.com scheduler on the home page (#booking, between Proyectos and
 * Contacto). The official embed script (app.cal.com/embed/embed.js, ~100 KiB)
 * is loaded only when the section comes near the viewport, so it never costs
 * anything on first paint. The booking link is always visible as a fallback
 * for ad blockers, slow networks or JavaScript disabled.
 *
 * There is a single event type: `franprzdev/30min` (no duration switcher).
 * The visitor's timezone is never overridden, so Cal.com detects the browser
 * timezone and shows its timezone selector inside the booker.
 *
 * Cal.com restricts one inline embed per namespace, so every mount gets a
 * fresh namespace: switching the site language unmounts the old iframe and
 * starts a new embed instance. Cal.com's embed does not read a locale option
 * yet (the booker follows the browser language); the site language is still
 * forwarded as `locale` so the booker picks it up as soon as Cal.com honors it.
 */

const CAL_ORIGIN = "https://app.cal.com";
const EMBED_SCRIPT = `${CAL_ORIGIN}/embed/embed.js`;
const LOAD_TIMEOUT_MS = 12000;

type Queued = { q?: unknown[] };
type CalApi = ((...args: unknown[]) => void) & {
  ns: Record<string, CalApi>;
  loaded?: boolean;
  q?: unknown[];
};

/** Official Cal.com embed snippet, typed: queues calls and injects embed.js once. */
function installCalStub(): CalApi {
  const w = window as unknown as { Cal?: CalApi };
  if (w.Cal) return w.Cal;
  const push = (target: Queued, args: unknown[]) => {
    target.q = target.q ?? [];
    target.q.push(args);
  };
  const cal = function (...args: unknown[]) {
    const self = w.Cal as CalApi;
    if (!self.loaded) {
      self.ns = {};
      self.q = self.q ?? [];
      const script = document.createElement("script");
      script.src = EMBED_SCRIPT;
      script.async = true;
      script.dataset.calEmbed = "true";
      document.head.appendChild(script);
      self.loaded = true;
    }
    if (args[0] === "init") {
      const api = function (...apiArgs: unknown[]) {
        push(api as Queued, apiArgs);
      } as CalApi;
      api.q = [];
      api.ns = {};
      const namespace = args[1];
      if (typeof namespace === "string") {
        self.ns[namespace] = self.ns[namespace] ?? api;
        push(self.ns[namespace], args);
        push(self, ["initNamespace", namespace]);
      } else {
        push(self, args);
      }
      return;
    }
    push(self, args);
  } as CalApi;
  cal.ns = {};
  cal.q = [];
  w.Cal = cal;
  return cal;
}

type EmbedStatus = "idle" | "ready" | "error";

function ClockIcon() {
  return (
    <svg className="booking-fact-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg className="booking-fact-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9Z" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg className="booking-fact-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="m16 10 6-3v10l-6-3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="booking-fact-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

export function Booking() {
  const { lang, tl } = useI18n();
  const [inView, setInView] = useState(false);
  const [status, setStatus] = useState<EmbedStatus>("idle");
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const generation = useRef(0);

  // Load the embed only once the section approaches the viewport.
  useEffect(() => {
    if (inView) return;
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [inView]);

  useEffect(() => {
    if (!inView) return;
    const mount = mountRef.current;
    if (!mount) return;

    setStatus("idle");
    generation.current += 1;
    const namespace = `fp30min${lang}${generation.current}`;
    const cal = installCalStub();
    cal("init", namespace, { origin: CAL_ORIGIN });
    cal.ns[namespace]("inline", {
      elementOrSelector: mount,
      calLink: BOOKING.event.calLink,
      config: { layout: "month_view", theme: "dark", locale: lang },
    });
    cal.ns[namespace]("ui", {
      theme: "dark",
      hideEventTypeDetails: true,
      showTimezoneWhenEventDetailsHidden: true,
      layout: "month_view",
      // Match the site's starry navy palette (keys omit the `--` prefix).
      cssVarsPerTheme: {
        dark: {
          "cal-brand": "#7aa2ff",
          "cal-brand-emphasis": "#9b7bff",
          "cal-brand-text": "#070b1c",
          "cal-brand-subtle": "#4f6fd8",
          "cal-brand-accent": "#070b1c",
          "cal-text": "#e6e8f5",
          "cal-text-emphasis": "#f4f4f8",
          "cal-text-subtle": "#b8bdd6",
          "cal-text-muted": "#959bb8",
          "cal-text-inverted": "#05060f",
          "cal-bg": "#0a0e20",
          "cal-bg-emphasis": "#1a2347",
          "cal-bg-subtle": "#111834",
          "cal-bg-muted": "#0d1228",
          "cal-bg-inverted": "#e9ecf8",
          "cal-bg-attention": "#3a2a12",
          "cal-bg-error": "#3a1418",
          "cal-border": "#2a3665",
          "cal-border-emphasis": "#4a5fa8",
          "cal-border-subtle": "#1c2648",
          "cal-border-muted": "#131a36",
          "cal-border-booker": "#232e58",
          "cal-border-booker-width": "0px",
          "radius": "0.5rem",
        },
      },
    });

    // The stub never reports errors: consider it failed when no iframe shows up.
    const started = Date.now();
    const timer = window.setInterval(() => {
      if (mount.querySelector("iframe")) {
        setStatus("ready");
        window.clearInterval(timer);
      } else if (Date.now() - started > LOAD_TIMEOUT_MS) {
        setStatus("error");
        window.clearInterval(timer);
      }
    }, 400);
    return () => window.clearInterval(timer);
  }, [inView, lang]);

  return (
    <section id="booking" ref={sectionRef} className="section booking-section" aria-labelledby="booking-title">
      <div className="wrap">
        <div className="glass booking-panel" data-sky-clear="">
          <div className="booking-head">
            <div className="booking-head-copy">
              <span className="eyebrow booking-eyebrow">{tl({ es: "Agendá una llamada", en: "Book a call" })}</span>
              <h2 id="booking-title" className="h-display booking-title">
                {tl({ es: "Elegí día y horario", en: "Pick a day and time" })}
              </h2>
              <p className="booking-lead">
                {tl({
                  es: "Reservá directo en mi calendario. La confirmación es instantánea y la llamada es por Cal Video.",
                  en: "Book straight from my calendar. Confirmation is instant and the call happens over Cal Video.",
                })}
              </p>
            </div>

            <span
              className="booking-chip"
              aria-label={tl({ es: "Duración de la llamada: 30 minutos", en: "Call length: 30 minutes" })}
            >
              <ClockIcon />
              {BOOKING.event.minutes} min
            </span>
          </div>

          <ul className="booking-facts">
            <li className="booking-fact">
              <ClockIcon />
              <span>{tl(BOOKING.availability)}</span>
            </li>
            <li className="booking-fact">
              <GlobeIcon />
              <span>{tl(BOOKING.timezone)}</span>
            </li>
            <li className="booking-fact">
              <VideoIcon />
              <span>{tl(BOOKING.location)}</span>
            </li>
            <li className="booking-fact">
              <CheckIcon />
              <span>{tl(BOOKING.confirmation)}</span>
            </li>
          </ul>

          <div className="booking-embed" data-state={status}>
            <div
              key={lang}
              ref={mountRef}
              className="booking-embed-mount"
              data-booking-mount="30min"
              data-booking-lang={lang}
              data-cal-link={BOOKING.event.calLink}
            />

            {status !== "ready" ? (
              <div className="booking-placeholder" data-state={status}>
                {status === "error" ? (
                  <>
                    <p className="booking-placeholder-title">
                      {tl({
                        es: "No se pudo cargar el calendario acá.",
                        en: "The calendar couldn't load here.",
                      })}
                    </p>
                    <p className="booking-placeholder-note">
                      {tl({
                        es: "Puede ser un bloqueador de anuncios o la conexión. Abrí la página de reserva y elegí el horario ahí.",
                        en: "It may be an ad blocker or the connection. Open the booking page and pick a time there.",
                      })}
                    </p>
                    <a className="booking-open" href={BOOKING.url} target="_blank" rel="noreferrer">
                      {tl({ es: "Abrir en Cal.com", en: "Open on Cal.com" })} ↗
                    </a>
                  </>
                ) : (
                  <>
                    <span className="booking-skeleton" aria-hidden="true">
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                      <span className="booking-skeleton-cell" />
                    </span>
                    <span className="booking-placeholder-note" role="status">
                      {tl({ es: "Cargando disponibilidad…", en: "Loading availability…" })}
                    </span>
                  </>
                )}
              </div>
            ) : null}
          </div>

          <p className="booking-fallback">
            {tl({ es: "¿El calendario no carga? ", en: "Calendar not loading? " })}
            <a href={BOOKING.url} target="_blank" rel="noreferrer">
              {tl({ es: "Reservá directo en Cal.com", en: "Book directly on Cal.com" })} ↗
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
