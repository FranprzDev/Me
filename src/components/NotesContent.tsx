"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import type { Lang } from "@/data/cv";
import { NOTE_SUBJECTS, NOTES_REPO_URL, NOTES_TOTAL } from "@/data/notes";
import type { NoteLink } from "@/data/notes";
import { CANONICAL_SITE_URL } from "@/lib/site";
import { MCP_ENDPOINT_PATH } from "@/lib/mcp/tools";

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
  ai_title: {
    es: "Buscá estas notas desde tu IA",
    en: "Search these notes from your AI",
  },
  ai_lede: {
    es: "Este sitio expone un MCP público y de solo lectura que busca en el contenido de las 180 notas. Conectá Claude, Codex u otro cliente MCP al endpoint: no hay nada que instalar.",
    en: "This site exposes a public, read-only MCP that searches the full content of all 180 notes. Point Claude, Codex or any MCP client at the endpoint: nothing to install.",
  },
  ai_endpoint: { es: "Endpoint MCP", en: "MCP endpoint" },
  ai_claude: { es: "Claude Code", en: "Claude Code" },
  ai_codex: { es: "Codex (~/.codex/config.toml)", en: "Codex (~/.codex/config.toml)" },
  ai_json: { es: "Cualquier cliente MCP (JSON)", en: "Any MCP client (JSON)" },
  ai_local: {
    es: "Local, con apuntes-cli (opcional)",
    en: "Local, with apuntes-cli (optional)",
  },
  ai_local_note: {
    es: "La CLI local indexa todo en SQLite y agrega embeddings opcionales con Ollama. Configuración completa en el README.",
    en: "The local CLI indexes everything in SQLite and adds optional Ollama embeddings. Full setup in the README.",
  },
  copy: { es: "Copiar", en: "Copy" },
  copied: { es: "Copiado", en: "Copied" },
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

const MCP_URL = `${CANONICAL_SITE_URL}${MCP_ENDPOINT_PATH}`;

/** One-click clipboard copy with a short confirmation. */
function CopyButton({
  text,
  label,
  copiedLabel,
}: {
  text: string;
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="notes-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          // Clipboard unavailable (permissions): the code block stays selectable.
        }
      }}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}

/** One copyable config card in the "search from your AI" section. */
function AiConfigCard({
  title,
  code,
  note,
  copyLabel,
  copiedLabel,
}: {
  title: string;
  code: string;
  note?: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  return (
    <div className="notes-ai-card">
      <div className="notes-ai-card-head">
        <h3>{title}</h3>
        <CopyButton text={code} label={copyLabel} copiedLabel={copiedLabel} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
      {note ? <p className="notes-ai-note">{note}</p> : null}
    </div>
  );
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

      <section className="notes-ai" aria-labelledby="notes-ai-title">
        <h2 id="notes-ai-title" className="notes-ai-title">
          {tl(COPY.ai_title)}
        </h2>
        <p className="notes-ai-lede">{tl(COPY.ai_lede)}</p>
        <p className="notes-ai-endpoint">
          <span className="notes-ai-endpoint-label">{tl(COPY.ai_endpoint)}</span>{" "}
          <code>{MCP_URL}</code>{" "}
          <CopyButton
            text={MCP_URL}
            label={tl(COPY.copy)}
            copiedLabel={tl(COPY.copied)}
          />
        </p>
        <div className="notes-ai-grid">
          <AiConfigCard
            title={tl(COPY.ai_claude)}
            code={`claude mcp add --transport http frannotes ${MCP_URL}`}
            copyLabel={tl(COPY.copy)}
            copiedLabel={tl(COPY.copied)}
          />
          <AiConfigCard
            title={tl(COPY.ai_codex)}
            code={`[mcp_servers.frannotes]\nurl = "${MCP_URL}"`}
            copyLabel={tl(COPY.copy)}
            copiedLabel={tl(COPY.copied)}
          />
          <AiConfigCard
            title={tl(COPY.ai_json)}
            code={`{\n  "mcpServers": {\n    "frannotes": {\n      "url": "${MCP_URL}"\n    }\n  }\n}`}
            copyLabel={tl(COPY.copy)}
            copiedLabel={tl(COPY.copied)}
          />
          <AiConfigCard
            title={tl(COPY.ai_local)}
            code={`git clone https://github.com/FranprzDev/apuntes-cli.git\ncd apuntes-cli\ngo build -o apuntes ./cmd/apuntes\n./apuntes init && ./apuntes ingest\n./apuntes --root "$(pwd)" mcp install --agent claude`}
            note={tl(COPY.ai_local_note)}
            copyLabel={tl(COPY.copy)}
            copiedLabel={tl(COPY.copied)}
          />
        </div>
      </section>
    </main>
  );
}
