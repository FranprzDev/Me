"use client";

import { useMemo, type CSSProperties } from "react";
import { buildWord } from "@/data/glyphs";
import { CV } from "@/data/cv";
import { useI18n } from "@/lib/i18n";

/**
 * Contactos como CONSTELACIONES clickeables. En vez de tarjetas de vidrio, cada
 * medio (Email · LinkedIn · WhatsApp · Cal.com) es su palabra escrita en estrellas (la
 * misma "fuente de trazos" que dibuja CHARLEMOS), envuelta en un <a> real:
 * accesible, responsive y sin depender del canvas 3D (que está detrás con
 * pointer-events:none). Al pasar el mouse, la constelación se enciende.
 */

const UNIT = 20; // px por unidad local de la fuente
const PAD = 12; // margen para que el glow no se recorte
const STAR_R = 2.3;

function StarWord({
  word,
  color,
  gap = 0.42,
  linesClass = "cc-lines",
  starsClass = "cc-stars",
}: {
  word: string;
  color: string;
  gap?: number;
  linesClass?: string;
  starsClass?: string;
}) {
  const { points, edges, w, h } = useMemo(() => {
    const { nodes, edges } = buildWord(word, { gap });
    const xs = nodes.map((n) => n[0]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const w = (maxX - minX) * UNIT + PAD * 2;
    const h = 2 * UNIT + PAD * 2;
    // Mapea coords locales (y∈[-1,1], y-arriba) a píxeles SVG (y-abajo).
    const points = nodes.map(
      ([x, y]) => [(x - minX) * UNIT + PAD, (1 - y) * UNIT + PAD] as [number, number]
    );
    return { points, edges, w, h };
  }, [word, gap]);

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ maxWidth: "100%", height: "auto", overflow: "visible", display: "block" }}
      aria-hidden
    >
      <g className={linesClass} stroke={color} strokeWidth={1} strokeLinecap="round">
        {edges.map(([a, b], i) => (
          <line key={i} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]} />
        ))}
      </g>
      <g className={starsClass} fill={color}>
        {points.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={STAR_R} />
        ))}
      </g>
    </svg>
  );
}


/** La palabra del título de contacto escrita en estrellas (la misma fuente de
    trazos que la constelación 3D). Estática: en teléfonos reemplaza al título
    de texto sin sumar trabajo por frame. */
export function ContactTitleStars() {
  const { lang } = useI18n();
  const word = lang === "es" ? "CHARLEMOS" : "LETS TALK";
  return (
    <span className="contact-title-stars" aria-hidden="true">
      <StarWord word={word} color="#b9c4ff" gap={lang === "es" ? 0.3 : 0.22} linesClass="ct-lines" starsClass="ct-stars" />
    </span>
  );
}

export function ContactConstellations() {
  const { lang } = useI18n();

  const items = [
    {
      word: "EMAIL",
      color: "#e9c270",
      href: `mailto:${CV.email}`,
      aria: `Email: ${CV.email}`,
      label: CV.email,
    },
    {
      word: "LINKEDIN",
      color: "#a8c4ff",
      href: CV.linkedin,
      aria: "LinkedIn: in/franprzdev",
      label: "in/franprzdev",
      external: true,
    },
    {
      word: "WHATSAPP",
      color: "#5fd39a",
      href: `https://wa.me/${CV.whatsapp}`,
      aria: lang === "es" ? "WhatsApp: mensaje directo" : "WhatsApp: direct message",
      label: lang === "es" ? "Mensaje directo" : "Direct message",
      external: true,
    },
    {
      word: "CAL",
      color: "#c9a8ff",
      href: CV.booking,
      aria: lang === "es" ? "Cal.com: agendar llamada de 30 minutos" : "Cal.com: book a 30-minute call",
      label: lang === "es" ? "Agendar llamada (30 min)" : "Book a call (30 min)",
      external: true,
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "2.2rem 3rem",
        marginTop: "clamp(1.8rem, 4vh, 2.6rem)",
      }}
    >
      {items.map((it) => (
        <a
          key={it.word}
          href={it.href}
          aria-label={it.aria}
          className="cc-link"
          style={{ "--cc": it.color } as CSSProperties}
          {...(it.external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          <StarWord word={it.word} color={it.color} />
          <span style={{ fontSize: "0.85rem", color: "var(--fg)", maxWidth: "100%", overflowWrap: "anywhere" }}>
            {it.label}
          </span>
        </a>
      ))}

      <style>{`
        .cc-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.7rem;
          text-decoration: none;
        }
        .cc-link .cc-lines line {
          opacity: 0.35;
          transition: opacity 0.3s ease-out;
        }
        .cc-link:hover .cc-lines line,
        .cc-link:focus-visible .cc-lines line {
          opacity: 0.95;
        }
        .cc-link .cc-stars circle {
          filter: drop-shadow(0 0 3px var(--cc));
          transition: filter 0.3s ease-out;
        }
        .cc-link:hover .cc-stars circle,
        .cc-link:focus-visible .cc-stars circle {
          filter: drop-shadow(0 0 7px var(--cc));
        }
      `}</style>
    </div>
  );
}
