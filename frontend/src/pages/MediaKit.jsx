import { Download, FileText } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageMeta from "@/components/shared/PageMeta";
import { useLanguage } from "@/contexts/LanguageContext";
import { media } from "@/content/media";
import { mediaKitAssets } from "@/content/mediaKit";
import "@/styles/media-kit.css";

const copy = {
  en: {
    title: "Media Kit",
    ces: "CES 2027",
    description: "Download RoboFounders product photos, logos, images, and press releases for CES 2027.",
    products: "Product photos", logos: "Brand logos", images: "Images & photography", press: "Press releases", download: "Download", preview: "View full image", open: "View press release",
  },
  ja: {
    title: "メディアキット",
    ces: "CES 2027",
    description: "CES 2027向けのRoboFoundersの製品写真、ロゴ、画像、プレスリリースをダウンロードできます。",
    products: "製品写真", logos: "ブランドロゴ", images: "画像・写真", press: "プレスリリース", download: "ダウンロード", preview: "画像を拡大する", open: "プレスリリースを見る",
  },
};

export default function MediaKit() {
  const { lang } = useLanguage();
  const c = copy[lang];

  return (
    <>
      <PageMeta title={c.title} description={c.description} path="/media-kit" image={media.logoSquare} />
      <Navbar />
      <main id="main-content" className="page-main media-kit-page">
        <section className="mk-resources" id="assets">
          <div className="wrap">
            <h1 className="mk-title">{c.title}</h1>
            {["ces", "products", "logos", "images", "press"].map(group => (
              <section className="mk-asset-section" key={group} aria-labelledby={`mk-${group}`}>
                <div className="mk-category-heading"><h2 id={`mk-${group}`}>{c[group]}</h2></div>
                <div className={`mk-asset-grid mk-asset-grid-${group}`}>
                  {mediaKitAssets.filter(asset => asset.group === group).map(asset => (
                    <article className="mk-asset-card" key={asset.file}>
                      <div className={`mk-asset-preview ${group === "logos" ? "mk-logo-preview" : ""} ${asset.dark ? "mk-preview-dark" : ""} ${asset.wide ? "mk-logo-wide" : ""}`}>
                        <a className="mk-image-link" href={`/media-kit/${asset.file}`} target="_blank" rel="noopener noreferrer" aria-label={`${asset.document ? c.open : c.preview}: ${asset[lang]}`}>
                          {asset.document ? (
                            <span className="mk-document-preview"><FileText size={38} aria-hidden="true" /><span>PDF · {asset.language}</span></span>
                          ) : (
                            <img src={`/media-kit/thumbnails/${asset.file.replace(/\.[^.]+$/, ".webp")}`} alt={asset[lang]} width={asset.width} height={asset.height} loading="lazy" decoding="async" />
                          )}
                        </a>
                        <a className="mk-overlay-download" href={`/media-kit/${asset.file}`} download aria-label={`${c.download}: ${asset[lang]}`}><Download size={15} aria-hidden="true" /><span>{c.download}</span></a>
                      </div>
                      <div className="mk-asset-info"><h3>{asset[lang]}</h3><p>{asset.detail}</p></div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
