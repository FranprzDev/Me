import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { PlanetBackground } from "@/components/PlanetBackground";
import { ProjectPageContent } from "@/components/ProjectPageContent";
import { SITE_OG_IMAGE, SITE_OPEN_GRAPH } from "@/lib/seo";
import { openSourceStructuredData } from "@/lib/structuredData";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  const title = p.seo?.title ?? `${p.name} — Francisco Miguel Perez`;
  const description = p.seo?.description ?? p.description.es;
  return {
    title,
    description,
    alternates: { canonical: `/${slug}`, types: { "text/markdown": `/${slug}.md` } },
    openGraph: {
      title: p.seo?.title ?? `${p.name} — Francisco Perez`,
      description,
      url: `/${slug}`,
      type: "website",
      siteName: SITE_OPEN_GRAPH.siteName,
      locale: SITE_OPEN_GRAPH.locale,
      images: [SITE_OG_IMAGE],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((x) => x.slug === slug);
  if (!project) notFound();
  const structuredData =
    slug === "open-source"
      ? JSON.stringify(openSourceStructuredData(project.seo?.title ?? project.name, project.seo?.description ?? project.description.es))
      : null;

  return (
    <>
      {structuredData ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} /> : null}
      <PlanetBackground slug={slug} />
      {/* content-layer: el DOM va por encima del canvas 3D (z-index 0). */}
      <main id="main-content" tabIndex={-1} className="section content-layer" style={{ paddingTop: "8rem", justifyContent: "flex-start" }}>
        <div className="wrap">
          <ProjectPageContent slug={slug} />
        </div>
      </main>
    </>
  );
}
