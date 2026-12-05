#!/usr/bin/env node
/**
 * Regenerates public/notes-search.json, the lazy-loaded content index behind
 * the /notes search box. Reads every materiales/**\/*.md note from
 * FranprzDev/apuntes-cli and stores an accent-folded, lowercase plain-text
 * version so the client can search note contents, not only titles.
 *
 * Usage: GITHUB_TOKEN=<token> pnpm notes:index
 * (the token is optional but avoids GitHub rate limits)
 *
 * The generated file is committed; CI never runs this script.
 */
import { writeFileSync } from "node:fs";
import path from "node:path";

const REPO = "FranprzDev/apuntes-cli";
const BRANCH = "main";
const OUT = path.resolve(import.meta.dirname, "../public/notes-search.json");
const MAX_TEXT = 20000; // chars of searchable text kept per note
const MAX_DISPLAY = 6000; // chars of original-case text kept for snippets
const CONCURRENCY = 8;

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "me-notes-index",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/** Strips markdown/obsidian syntax down to searchable words. */
function toPlainText(md) {
  return (
    md
      // frontmatter
      .replace(/^---[\s\S]*?---/, " ")
      // excalidraw payloads and embedded fonts/svg data
      .replace(/data:[a-z/-]+\/[a-z0-9.+-]+;base64,[a-z0-9+/=]+/gi, " ")
      // long base64-ish runs (compressed drawings)
      .replace(/[a-z0-9+/=\\-]{120,}/gi, " ")
      // obsidian embeds ![[...]]
      .replace(/!\[\[[^\]]*\]\]/g, " ")
      // wikilinks [[target|label]] / [[target]]
      .replace(/\[\[([^\]|]*)\|([^\]]*)\]\]/g, "$2")
      .replace(/\[\[([^\]]*)\]\]/g, "$1")
      // markdown links [label](url) and bare urls
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/https?:\/\/\S+/g, " ")
      // html tags
      .replace(/<[^>]+>/g, " ")
      // code fences markers, heading/list/quote/emphasis punctuation
      .replace(/[#>*`~|]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

const tree = await fetchJson(
  `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`,
);
const notes = tree.tree.filter(
  (entry) =>
    entry.type === "blob" &&
    entry.path.startsWith("materiales/") &&
    entry.path.endsWith(".md"),
);

const index = [];
let cursor = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (cursor < notes.length) {
      const entry = notes[cursor++];
      const rel = entry.path.slice("materiales/".length, -".md".length);
      const parts = rel.split("/");
      const subject = parts[0];
      const topic = parts.length > 2 ? parts.slice(1, -1).join(" / ") : null;
      const title = parts[parts.length - 1];
      const raw = await fetchText(
        `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${entry.path
          .split("/")
          .map(encodeURIComponent)
          .join("/")}`,
      );
      const plain = toPlainText(raw);
      index.push({
        u: `https://github.com/${REPO}/blob/${BRANCH}/${entry.path
          .split("/")
          .map(encodeURIComponent)
          .join("/")}`,
        t: title,
        s: subject,
        p: topic,
        // d: original-case plain text for result snippets; x: accent-folded
        // lowercase haystack for matching.
        d: plain.slice(0, MAX_DISPLAY),
        x: normalize(plain).slice(0, MAX_TEXT),
      });
    }
  }),
);

index.sort((a, b) => a.u.localeCompare(b.u));
writeFileSync(OUT, JSON.stringify(index));
const kb = (JSON.stringify(index).length / 1024).toFixed(0);
console.log(`notes-search.json: ${index.length} notes, ${kb} KB`);
