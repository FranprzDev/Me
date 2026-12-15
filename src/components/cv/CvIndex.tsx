import { CV_NAME, variantsForLocale, cvHeadline, cvLabel, cvPdfFile, cvPdfPath, type CvLocale } from "@/content/cv";
import { CV_UI, cvDownloadLabel } from "@/content/cv/ui";
import { cvDriveDownloadUrl } from "@/lib/cvDrive";
import { CvBar } from "./CvBar";
import { CvCosmos } from "./CvCosmos";
import { riseStyle } from "./motion";
import "./cv.css";

/**
 * /cv and /es/cv: the five versions as glass tiles. Each tile is a single
 * action that downloads that version's PDF; the /cv/<variant> pages stay
 * available from the version switcher and search.
 */
export function CvIndex({ locale }: { locale: CvLocale }) {
  return (
    <div className="cv-root" lang={locale}>
      <CvCosmos />
      <main id="main-content" className="cv-index" tabIndex={-1}>
        <CvBar locale={locale} />
        <header className="cv-index__head cv-rise" style={riseStyle(1)}>
          <p className="cv-index__eyebrow">{CV_NAME}</p>
          <h1>{CV_UI.indexTitle[locale]}</h1>
        </header>
        <ul className="cv-index__list">
          {variantsForLocale(locale).map((variant, index) => {
            // Versions with a public Drive copy download from Drive; the rest use the committed PDF.
            const driveUrl = cvDriveDownloadUrl(variant, locale);
            return (
              <li key={variant} className="cv-index__item cv-rise" style={riseStyle(index + 2)}>
                <a
                  href={driveUrl ?? cvPdfPath(variant, locale)}
                  className="cv-card"
                  download={driveUrl === null ? cvPdfFile(variant, locale) : undefined}
                  data-cv-card-pdf
                  aria-label={cvDownloadLabel(cvLabel(variant, locale), locale)}
                >
                  <h2 className="cv-card__title">{cvLabel(variant, locale)}</h2>
                  <p className="cv-card__headline">{cvHeadline(variant, locale)}</p>
                </a>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
