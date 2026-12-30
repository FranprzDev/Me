import { CV } from "@/data/cv";
import { OPEN_SOURCE_PROJECTS } from "@/data/openSource";
import { CV_NAME } from "@/content/cv/facts";
import { primaryCvPdfPath } from "@/lib/primaryCv";
import { CvLocale } from "@/content/cv/types";
import { absoluteUrl } from "@/lib/site";

/** Role shown in the hero; the JSON-LD repeats it so search results match the page. */
export const HERO_ROLE = "AI Applied Engineer";

/**
 * schema.org Person + WebSite for the home page. Only facts the page already
 * shows: name, role, location, contact and profile links, education and the
 * NASA Space Apps 2024 national win. No phone number or street address.
 */
export function homeStructuredData() {
  const site = absoluteUrl("/");
  const personId = `${site}#person`;
  const primaryCv = primaryCvPdfPath(CvLocale.En);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: CV_NAME,
        alternateName: CV.name,
        jobTitle: HERO_ROLE,
        description: CV.summary.en,
        url: site,
        image: absoluteUrl("/me/francisco.webp"),
        email: `mailto:${CV.email}`,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Tucumán",
          addressCountry: "AR",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidad Tecnológica Nacional, Facultad Regional Tucumán (UTN-FRT)",
        },
        award: "NASA Space Apps Challenge 2024 — National winner (Argentina), ExoGames",
        knowsAbout: ["AI agents", "Multi-agent systems", "RAG pipelines", "LangChain", "LangGraph", "n8n", "Next.js", "TypeScript", "Node.js", "Python"],
        knowsLanguage: ["es", "en"],
        sameAs: [CV.github, CV.linkedin, "https://x.com/fprzdev", CV.booking],
        subjectOf: {
          "@type": "DigitalDocument",
          name: "CV (PDF)",
          url: primaryCv.startsWith("https://") ? primaryCv : absoluteUrl(primaryCv),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site}#website`,
        url: site,
        // Preferred site name for Google Search. It currently falls back to
        // the parent domain label ("Vercel"); the alternates give it a
        // shorter brand and the bare subdomain (all lowercase, per Google's
        // site-name guidance) to pick instead.
        name: "Francisco Perez",
        alternateName: ["Francisco Perez — Portfolio", "FranPrzDev", "franprz.vercel.app"],
        inLanguage: ["es", "en"],
        publisher: { "@id": personId },
      },
    ],
  };
}

/**
 * CollectionPage + ItemList for /open-source: the page lists every merged pull
 * request, so the structured data names each one with its repo, number and URL.
 */
export function openSourceStructuredData(title: string, description: string) {
  const site = absoluteUrl("/");
  const page = absoluteUrl("/open-source");
  const prs = OPEN_SOURCE_PROJECTS.flatMap((project) =>
    project.prs.map((pr) => ({ repo: project.repo, ...pr }))
  );
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${page}#page`,
        url: page,
        name: title,
        description,
        inLanguage: "es",
        isPartOf: { "@type": "WebSite", "@id": `${site}#website`, url: site },
        about: { "@type": "Person", "@id": `${site}#person`, name: CV_NAME, url: site },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: prs.length,
          itemListElement: prs.map((pr, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${pr.repo} #${pr.number} — ${pr.title}`,
            url: pr.url,
          })),
        },
      },
    ],
  };
}
