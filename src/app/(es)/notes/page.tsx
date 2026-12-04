import type { Metadata } from "next";
import { NotesContent } from "@/components/NotesContent";
import { SITE_OG_IMAGE, SITE_OPEN_GRAPH } from "@/lib/seo";
import "./notes.css";

export const metadata: Metadata = {
  title: "Notas (FranNotes) | Francisco Perez",
  description:
    "Los apuntes de facultad de Francisco Perez ordenados por materia: 180 notas de 13 materias de Ingeniería en Sistemas (UTN FRT).",
  alternates: { canonical: "/notes" },
  openGraph: {
    title: "Notas (FranNotes) | Francisco Perez",
    description:
      "Apuntes de Ingeniería en Sistemas (UTN FRT) ordenados por materia, abiertos para todos.",
    url: "/notes",
    type: "website",
    siteName: SITE_OPEN_GRAPH.siteName,
    images: [SITE_OG_IMAGE],
  },
};

export default function NotesPage() {
  return <NotesContent />;
}
