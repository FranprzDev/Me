"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import type { Lang } from "@/data/cv";
import { NOTE_SUBJECTS, NOTES_REPO_URL, NOTES_TOTAL } from "@/data/notes";

const COPY = {
  eyebrow: { es: "FRANNOTES · UTN FRT", en: "FRANNOTES · UTN FRT" },
  title: { es: "Notas", en: "Notes" },
  lede: {
    es: "Apuntes de la facultad ordenados por materia. Cada nota abre en GitHub.",
    en: "University notes ordered by subject. Each note opens on GitHub.",
  },
  search_label: { es: "Buscar nota", en: "Search notes" },
  search_placeholder: { es: "Buscar por título…", en: "Search by title…" },
  notes_word: { es: "notas", en: "notes" },
  subjects_word: { es: "materias", en: "subjects" },
  empty: {
    es: "Ninguna nota coincide con la búsqueda.",
    en: "No note matches the search.",
  },
  repo: { es: "Repositorio completo en GitHub", en: "Full repository on GitHub" },
} satisfies Record<string, Record<Lang, string>>;

/** Accent-insensitive, case-insensitive match so "calculo" finds "Cálculo". */
function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function NotesContent() {
  const { t, tl } = useI18n();
  const [query, setQuery] = useState("");
  const q = normalize(query.trim());

  const filtered = useMemo(() => {
    if (!q) return NOTE_SUBJECTS;
    return NOTE_SUBJECTS.map((subject) => ({
      ...subject,
      topics: subject.topics
        .map((topic) => ({
          ...topic,
          notes: topic.notes.filter((note) => normalize(note.title).includes(q)),
        }))
        .filter((topic) => topic.notes.length > 0),
    })).filter((subject) => subject.topics.length > 0);
  }, [q]);

  const shown = filtered.reduce(
    (total, subject) =>
      total + subject.topics.reduce((acc, topic) => acc + topic.notes.length, 0),
    0,
  );

  return (
    <main id="main-content" tabIndex={-1} className="content-layer notes-page">
      <header className="wrap notes-hero">
        <Link href="/" className="story-back">
          <span>{t("proj_back")}</span>
        </Link>
        <p className="eyebrow">{tl(COPY.eyebrow)}</p>
        <h1 className="h-display">{tl(COPY.title)}</h1>
        <p className="notes-lede">{tl(COPY.lede)}</p>
        <p className="notes-stats">
          {NOTES_TOTAL} {tl(COPY.notes_word)} · {NOTE_SUBJECTS.length}{" "}
          {tl(COPY.subjects_word)}
        </p>
        <div className="notes-search">
          <label htmlFor="notes-search-input">{tl(COPY.search_label)}</label>
          <input
            id="notes-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tl(COPY.search_placeholder)}
            autoComplete="off"
          />
        </div>
        <p className="notes-count" role="status">
          {shown} / {NOTES_TOTAL}
        </p>
      </header>

      <div className="wrap notes-subjects">
        {filtered.length === 0 ? (
          <p className="notes-empty">{tl(COPY.empty)}</p>
        ) : null}
        {filtered.map((subject, index) => (
          <section
            key={subject.name}
            className="notes-subject"
            aria-labelledby={`notes-subject-${index}`}
          >
            <h2 id={`notes-subject-${index}`}>
              {subject.name}{" "}
              <span className="notes-badge">
                {subject.topics.reduce((acc, topic) => acc + topic.notes.length, 0)}
              </span>
            </h2>
            {subject.topics.map((topic) => (
              <div key={topic.name ?? "root"} className="notes-topic">
                {topic.name ? <h3>{topic.name}</h3> : null}
                <ul>
                  {topic.notes.map((note) => (
                    <li key={note.url}>
                      <a href={note.url} target="_blank" rel="noreferrer">
                        {note.title}
                        <span aria-hidden="true" className="notes-ext">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
        <p className="notes-repo">
          <a href={NOTES_REPO_URL} target="_blank" rel="noreferrer">
            {tl(COPY.repo)} ↗
          </a>
        </p>
      </div>
    </main>
  );
}
