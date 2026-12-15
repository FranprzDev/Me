import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

/** Variants and locales served under /cv and /es/cv (mirrors src/content/cv/types.ts). */
export const CV_VARIANTS = ["fde", "fullstack", "frontend", "backend", "applied-ai", "startups"];
/** Variants published per locale: startups is Spanish only. Mirrors variants.ts. */
export const CV_VARIANTS_BY_LOCALE = {
  en: ["fde", "fullstack", "frontend", "backend", "applied-ai"],
  es: ["fde", "fullstack", "frontend", "backend", "applied-ai", "startups"],
};
export const CV_LOCALES = ["en", "es"];

export const PDF_DIR = "public/cv/files";
export const MANIFEST = `${PDF_DIR}/manifest.json`;

export function cvRoute(variant, locale) {
  return `${locale === "es" ? "/es" : ""}/cv/${variant}`;
}

/** Mirrors cvPdfFile() in src/content/cv/routes.ts. */
export function cvPdfFile(variant, locale) {
  return `francisco-perez-cv-${variant}-${locale}.pdf`;
}

/** Mirrors src/lib/cvDrive.ts: every version downloads from the committed PDF (no Drive copies). */
export const CV_DRIVE_FILE_IDS = {};

/** Direct-download URL of the public Drive copy, or null when the version only exists as a committed PDF. */
export function cvDriveDownloadUrl(variant, locale) {
  const id = CV_DRIVE_FILE_IDS[variant]?.[locale];
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : null;
}

/** Everything the PDFs are rendered from: résumé content and the résumé components. */
const SOURCE_DIRS = ["src/content/cv", "src/components/cv"];
/** Single files the PDFs also print from (the portfolio URL lives in src/lib/site.ts). */
const SOURCE_FILES = ["src/lib/site.ts"];

/** Hash of the CV sources, recorded next to the PDFs so a stale PDF fails the checks. */
export async function cvSourceHash() {
  const hash = createHash("sha256");
  for (const dir of SOURCE_DIRS) {
    const names = (await readdir(dir)).sort();
    for (const name of names) {
      hash.update(`${dir}/${name}\n`);
      hash.update(await readFile(path.join(dir, name)));
    }
  }
  for (const file of SOURCE_FILES) {
    hash.update(`${file}\n`);
    hash.update(await readFile(file));
  }
  return hash.digest("hex");
}

/** Content version of a PDF: the `?v=` cvPdfPath() appends, recorded per file in the manifest. */
export function pdfVersion(bytes) {
  return createHash("sha256").update(bytes).digest("hex").slice(0, 12);
}

/** Page count of a Chromium-generated PDF. */
export function pdfPageCount(bytes) {
  return (bytes.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
}
