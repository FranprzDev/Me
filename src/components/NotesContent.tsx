"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import type { Lang } from "@/data/cv";
import { NOTE_SUBJECTS, NOTES_REPO_URL, NOTES_TOTAL } from "@/data/notes";
import type { NoteLink } from "@/data/notes";

const COPY = {
  eyebrow: { es: "FRANNOTES · UTN FRT", en: "FRANNOTES · UTN FRT" },
  title: { es: "Notas", en: "Notes" },
  lede: {
    es: "Apuntes de la facultad ordenados por materia. Cada nota abre en GitHub.",
    en: "University notes ordered by subject. Each note opens on GitHub.",
  },
  search_label: { es: "Buscar nota", en: "Search notes" },
  search_placeholder: {
    es: "Buscar por título o contenido…",
    en: "Search titles and content…",
  },
  search_hint: {
    es: '" / " para enfocar · Esc para limpiar · busca también dentro de las notas',
    en: '" / " to focus · Esc to clear · searches inside the notes too',
  },
  index_loading: {
    es: "Cargando índice de contenido…",
    en: "Loading the content index…",
  },
  index_error: {
    es: "Búsqueda por contenido no disponible: se busca solo por título.",
    en: "Content search unavailable: searching titles only.",
  },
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

/** Shape of one entry in the committed public/notes-search.json index. */
interface NotesIndexEntry {
  /** GitHub URL of the note (join key with NOTE_SUBJECTS). */
  u: string;
  /** Original-case plain text for result snippets. */
  d: string;
  /** Normalized plain text used as the search haystack. */
  x: string;
}

type IndexStatus = "idle" | "loading" | "ready" | "error";

/** Renders text with every occurrence of each token wrapped in <mark>. */
function highlight(text: string, tokens: string[]): ReactNode {
  if (tokens.length === 0) return text;
  const folded = normalize(text);
  const ranges: Array<[number, number]> = [];
  for (const token of [...tokens].sort((a, b) => b.length - a.length)) {
    let from = 0;
    for (;;) {
      const hit = folded.indexOf(token, from);
      if (hit === -1) break;
      // Skip positions already covered by a longer token.
      if (!ranges.some(([s, e]) => hit >= s && hit < e)) {
        ranges.push([hit, hit + token.length]);
      }
      from = hit + token.length;
    }
  }
  if (ranges.length === 0) return text;
  ranges.sort((a, b) => a[0] - b[0]);
  const parts: ReactNode[] = [];
  let cursor = 0;
  ranges.forEach(([start, end], i) => {
    if (start > cursor) parts.push(text.slice(cursor, start));
    parts.push(<mark key={i}>{text.slice(start, end)}</mark>);
    cursor = end;
  });
  parts.push(text.slice(cursor));
  return parts;
}

/**
 * Builds a snippet of the note's original-case text around the first token
 * that only appears in the content (not in the title/topic haystack).
 */
function buildSnippet(entry: NotesIndexEntry, tokens: string[]): string | null {
  const foldedText = normalize(entry.d);
  let first = -1;
  for (const token of tokens) {
    const at = foldedText.indexOf(token);
    if (at !== -1 && (first === -1 || at < first)) first = at;
  }
  if (first === -1) return null;
  const start = Math.max(0, first - 48);
  const end = Math.min(entry.d.length, first + 120);
  return `${start > 0 ? "…" : ""}${entry.d.slice(start, end).trim()}${
    end < entry.d.length ? "…" : ""
  }`;
}

interface NoteMatch {
  note: NoteLink;
  snippet: string | null;
}

export function NotesContent() {
  const { t, tl } = useI18n();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const [index, setIndex] = useState<ReadonlyMap<string, NotesIndexEntry> | null>(
    null,
  );
  const [indexStatus, setIndexStatus] = useState<IndexStatus>("idle");
  const searchRef = useRef<HTMLInputElement>(null);
  const tokens = useMemo(
    () => normalize(query.trim()).split(/\s+/).filter(Boolean),
    [query],
  );
  const searching = tokens.length > 0;

  // The content index (a committed ~1.7 MB JSON, ~350 KB compressed) loads
  // lazily the first time a search runs, never on page load. Triggered from
  // the input handler so no state is set synchronously inside an effect.
  const startIndexLoad = () => {
    if (indexStatus !== "idle") return;
    setIndexStatus("loading");
    fetch("/notes-search.json")
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json() as Promise<NotesIndexEntry[]>;
      })
      .then((entries) => {
        setIndex(
          new Map(entries.map((entry) => [decodeURIComponent(entry.u), entry])),
        );
        setIndexStatus("ready");
      })
      .catch(() => setIndexStatus("error"));
  };

  // "/" focuses the search box from anywhere; Escape clears it.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      } else if (
        event.key === "Escape" &&
        target === searchRef.current &&
        query
      ) {
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [query]);

  const toggleSubject = (name: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  const matchNote = (
    note: NoteLink,
    subjectName: string,
    topicName: string | null,
  ): NoteMatch | null => {
    if (!searching) return { note, snippet: null };
    const haystack = normalize(
      `${note.title} ${subjectName} ${topicName ?? ""}`,
    );
    const inHaystack = tokens.every((token) => haystack.includes(token));
    if (inHaystack) return { note, snippet: null };
    if (indexStatus !== "ready" || !index) return null;
    const entry = index.get(decodeURIComponent(note.url));
    if (!entry) return null;
    const contentHit = tokens.every(
      (token) => haystack.includes(token) || entry.x.includes(token),
    );
    if (!contentHit) return null;
    return { note, snippet: buildSnippet(entry, tokens) };
  };

  const filtered = useMemo(() => {
    return NOTE_SUBJECTS.map((subject) => ({
      ...subject,
      topics: subject.topics
        .map((topic) => ({
          ...topic,
          notes: topic.notes
            .map((note) => matchNote(note, subject.name, topic.name))
            .filter((match): match is NoteMatch => match !== null),
        }))
        .filter((topic) => topic.notes.length > 0),
    })).filter((subject) => subject.topics.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokens, index, indexStatus]);

  const shown = filtered.reduce(
    (total, subject) =>
      total + subject.topics.reduce((acc, topic) => acc + topic.notes.length, 0),
    0,
  );

  return (
    <main id="main-content" tabIndex={-1} className="content-layer notes-page">
      <header className="notes-hero">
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
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (event.target.value.trim()) startIndexLoad();
            }}
            placeholder={tl(COPY.search_placeholder)}
            autoComplete="off"
          />
          <p className="notes-search-hint">{tl(COPY.search_hint)}</p>
        </div>
        <p className="notes-count" role="status">
          {shown} / {NOTES_TOTAL}
          {searching && indexStatus === "loading"
            ? ` · ${tl(COPY.index_loading)}`
            : null}
          {searching && indexStatus === "error"
            ? ` · ${tl(COPY.index_error)}`
            : null}
        </p>
      </header>

      <div className="notes-subjects">
        {filtered.length === 0 ? (
          <p className="notes-empty">{tl(COPY.empty)}</p>
        ) : null}
        {filtered.map((subject, index) => {
          // The search opens every subject with a match so results stay visible.
          const isOpen = searching || open.has(subject.name);
          const headId = `notes-subject-${index}`;
          const panelId = `notes-subject-panel-${index}`;
          return (
            <section
              key={subject.name}
              className={`notes-subject ${isOpen ? "is-open" : ""}`}
              aria-labelledby={headId}
            >
              <h2>
                <button
                  type="button"
                  id={headId}
                  className="notes-subject-head"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleSubject(subject.name)}
                >
                  <span className="notes-subject-name">
                    {highlight(subject.name, tokens)}{" "}
                    <span className="notes-badge">
                      {subject.topics.reduce((acc, topic) => acc + topic.notes.length, 0)}
                    </span>
                  </span>
                  <span className="notes-subject-icon" aria-hidden="true">
                    +
                  </span>
                </button>
              </h2>
              <div
                id={panelId}
                className="notes-subject-panel"
                role="region"
                aria-labelledby={headId}
              >
                <div className="notes-subject-panel-inner">
                  {subject.topics.map((topic) => (
                    <div key={topic.name ?? "root"} className="notes-topic">
                      {topic.name ? <h3>{topic.name}</h3> : null}
                      <ul>
                        {topic.notes.map((match) => (
                          <li key={match.note.url}>
                            <a
                              href={match.note.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {highlight(match.note.title, tokens)}
                              <span aria-hidden="true" className="notes-ext">
                                ↗
                              </span>
                            </a>
                            {match.snippet ? (
                              <p className="notes-snippet">
                                {highlight(match.snippet, tokens)}
                              </p>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
        <p className="notes-repo">
          <a href={NOTES_REPO_URL} target="_blank" rel="noreferrer">
            {tl(COPY.repo)} ↗
          </a>
        </p>
      </div>
    </main>
  );
}
