/**
 * FranNotes search for the portfolio MCP: exposes the same content index the
 * /notes page lazy-loads (public/notes-search.json, regenerated with
 * `pnpm notes:index`) as read-only tools, so any MCP client can search
 * Francisco's university notes without cloning apuntes-cli.
 */
import rawIndex from "../../../public/notes-search.json";
import { NOTE_SUBJECTS, NOTES_REPO_URL, NOTES_TOTAL } from "@/data/notes";

interface NotesIndexEntry {
  /** GitHub URL of the note (join key with NOTE_SUBJECTS). */
  u: string;
  t: string;
  s: string;
  p: string | null;
  /** Original-case plain text for snippets. */
  d: string;
  /** Accent-folded lowercase haystack. */
  x: string;
}

const INDEX = rawIndex as NotesIndexEntry[];

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function snippet(entry: NotesIndexEntry, tokens: string[]): string {
  const foldedText = normalize(entry.d);
  let first = -1;
  for (const token of tokens) {
    const at = foldedText.indexOf(token);
    if (at !== -1 && (first === -1 || at < first)) first = at;
  }
  if (first === -1) return entry.d.slice(0, 120).trim();
  const start = Math.max(0, first - 48);
  const end = Math.min(entry.d.length, first + 120);
  return `${start > 0 ? "…" : ""}${entry.d.slice(start, end).trim()}${
    end < entry.d.length ? "…" : ""
  }`;
}

export interface NoteSearchResult {
  title: string;
  subject: string;
  topic: string | null;
  url: string;
  snippet: string;
}

/**
 * Accent-insensitive AND search over title, subject, topic and full content.
 * Title/subject hits rank above content-only hits.
 */
export function searchNotes(
  query: string,
  limit = 8,
): { results: NoteSearchResult[]; totalMatches: number } {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return { results: [], totalMatches: 0 };
  const scored: Array<{ entry: NotesIndexEntry; titleHit: boolean }> = [];
  for (const entry of INDEX) {
    const head = normalize(`${entry.t} ${entry.s} ${entry.p ?? ""}`);
    const titleHit = tokens.every((token) => head.includes(token));
    const contentHit =
      titleHit ||
      tokens.every(
        (token) => head.includes(token) || entry.x.includes(token),
      );
    if (contentHit) scored.push({ entry, titleHit });
  }
  scored.sort((a, b) => Number(b.titleHit) - Number(a.titleHit));
  return {
    results: scored.slice(0, Math.max(1, Math.min(limit, 20))).map(({ entry }) => ({
      title: entry.t,
      subject: entry.s,
      topic: entry.p,
      url: entry.u,
      snippet: snippet(entry, tokens),
    })),
    totalMatches: scored.length,
  };
}

export function listNoteSubjects() {
  return {
    subjects: NOTE_SUBJECTS.map((subject) => ({
      name: subject.name,
      notes: subject.count,
    })),
    total: NOTES_TOTAL,
    repository: NOTES_REPO_URL,
  };
}
