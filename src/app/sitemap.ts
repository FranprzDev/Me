import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { CV_LOCALES, cvIndexPath, cvPath } from "@/content/cv/routes";
import { variantsForLocale } from "@/content/cv";
import { CvLocale, type CvVariant } from "@/content/cv/types";
import { SITE_URL } from "@/lib/site";

/** Every CV route in both languages, each listing its hreflang alternates. */
function cvEntries(base: string): MetadataRoute.Sitemap {
  // A variant published in one locale only has a route in that locale, so the
  // sitemap lists per locale instead of assuming both.
  return CV_LOCALES.flatMap((locale) => {
    const variants = variantsForLocale(locale);
    const paths: { path: string; alternates?: Record<string, string> }[] = [
      {
        path: cvIndexPath(locale),
        alternates: {
          en: `${base}${cvIndexPath(CvLocale.En)}`,
          es: `${base}${cvIndexPath(CvLocale.Es)}`,
        },
      },
      ...variants.map((variant) => {
        const inBoth =
          variantsForLocale(CvLocale.En).includes(variant) &&
          variantsForLocale(CvLocale.Es).includes(variant);
        return {
          path: cvPath(variant, locale),
          alternates: inBoth
            ? { en: `${base}${cvPath(variant, CvLocale.En)}`, es: `${base}${cvPath(variant, CvLocale.Es)}` }
            : undefined,
        };
      }),
    ];
    return paths.map(({ path, alternates }) => ({
      url: `${base}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      ...(alternates ? { alternates: { languages: alternates } } : {}),
    }));
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PROJECTS.map((project) => ({
      url: `${SITE_URL}/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/me`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/for-agents`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/notes`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    ...cvEntries(SITE_URL),
  ];
}
