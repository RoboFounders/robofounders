import { ChevronDown, Download } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageMeta from "@/components/shared/PageMeta";
import { useLanguage } from "@/contexts/LanguageContext";
import { media } from "@/content/media";
import { mediaKitAssets } from "@/content/mediaKit";
import MediaKitDocuments from "@/components/home/MediaKitDocuments";
import MediaKitAlbum from "@/components/home/MediaKitAlbum";
import "@/styles/media-kit.css";

const copy = {
  en: {
    title: "Media Kit",
    description: "Download the CES 2027 media kit, announcements, product photos, and RoboFounders logos.",
    products: "Product photos", logos: "Brand logos", images: "Images & photography", download: "Download", preview: "View full image",
  },
  ja: {
    title: "メディアキット",
    description: "CES 2027のメディアキット、発表資料、RoboFoundersの製品写真、ロゴをダウンロードできます。",
    products: "製品写真", logos: "ブランドロゴ", images: "画像・写真", download: "ダウンロード", preview: "画像を拡大する",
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
            <MediaKitDocuments />
            {["products", "logos", "images"].map(group => (
              <section className="mk-asset-section" key={group} aria-labelledby={`mk-${group}`}>
                <div className="mk-category-heading"><h2 id={`mk-${group}`}>{c[group]}</h2></div>
                <div className={`mk-asset-grid mk-asset-grid-${group}`}>
                  {group === "images" && <MediaKitAlbum />}
                  {mediaKitAssets.filter(asset => asset.group === group).map(asset => (
                    <article className="mk-asset-card" key={asset.file}>
                      <div className={`mk-asset-preview ${group === "logos" ? "mk-logo-preview" : ""} ${asset.dark ? "mk-preview-dark" : ""} ${asset.wide ? "mk-logo-wide" : ""}`}>
                        <a className="mk-image-link" href={`/media-kit/${asset.file}`} target="_blank" rel="noopener noreferrer" aria-label={`${c.preview}: ${asset[lang]}`}>
                          <img src={`/media-kit/thumbnails/${asset.file.replace(/\.[^.]+$/, ".webp")}`} alt={asset[lang]} width={asset.width} height={asset.height} loading="lazy" decoding="async" />
                        </a>
                        {asset.formats ? (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button type="button" className="mk-overlay-download" aria-label={`${c.download}: ${asset[lang]}`}><Download size={15} aria-hidden="true" /><span>{c.download}</span><ChevronDown size={12} aria-hidden="true" /></button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="mk-format-menu">
                              {asset.formats.map(format => <DropdownMenuItem asChild key={format.file}><a href={`/media-kit/${format.file}`} download aria-label={`${c.download}: ${asset[lang]} (${format.label})`}>{format.label}</a></DropdownMenuItem>)}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        ) : (
                          <a className="mk-overlay-download" href={`/media-kit/${asset.file}`} download aria-label={`${c.download}: ${asset[lang]}`}><Download size={15} aria-hidden="true" /><span>{c.download}</span></a>
                        )}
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
