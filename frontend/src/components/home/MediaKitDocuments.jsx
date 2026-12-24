import { useState } from "react";
import { ArrowUpRight, Download, FileText, Minus, Plus, X } from "lucide-react";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { mediaKitDocuments } from "@/content/mediaKit";

const copy = {
  en: {
    heading: "Media kit & announcements", label: "THE CES 2027 EDITION",
    summary: "Company background, technology overviews, and our founder’s story in one document.",
    topics: ["Company & mission", "Motion technology", "Robotic hand R&D", "Founder profile", "Brand resources"],
    download: "Download PDF", view: "Read document", readKit: "Read media kit", close: "Close document", english: "English PDF", pages: "pages", page: "page", announcement: "ANNOUNCEMENT", of: "of", zoomIn: "Zoom in", zoomOut: "Zoom out",
    descriptions: ["Our participation at CES 2027 and the innovations we’re bringing to the world.", "A closer look at our planetary roller screws and robotic hand R&D."],
  },
  ja: {
    heading: "メディアキット・発表資料", label: "CES 2027 エディション",
    summary: "会社概要、技術紹介、創業者のストーリーをひとつの資料にまとめました。",
    topics: ["会社概要・ミッション", "精密駆動技術", "ロボットハンド研究開発", "創業者紹介", "ブランド資料"],
    download: "PDFをダウンロード", view: "資料を読む", readKit: "メディアキットを読む", close: "資料を閉じる", english: "英語PDF", pages: "ページ", page: "ページ", announcement: "発表資料", of: "/", zoomIn: "拡大", zoomOut: "縮小",
    descriptions: ["CES 2027への出展と、世界に発信するイノベーションをご紹介します。", "遊星ローラーねじとロボットハンドの研究開発についてご紹介します。"],
  },
};

function cover(document) {
  return `/media-kit/thumbnails/${document.file.replace(/\.pdf$/, ".webp")}${revisionSuffix(document)}`;
}

function revisionSuffix(document) {
  return document.revision ? `?v=${document.revision}` : "";
}

export default function MediaKitDocuments() {
  const { lang } = useLanguage();
  const c = copy[lang];
  const [kit, ...announcements] = mediaKitDocuments;
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [activeTrigger, setActiveTrigger] = useState(null);
  const openDocument = (document, event) => {
    setActiveTrigger(event.currentTarget);
    setZoom(1);
    setSelected(document);
  };
  const metadata = document => `${c.english} · ${document.pages} ${document.pages === 1 ? c.page : c.pages} · ${document.size}`;

  return (
    <section className="mk-documents" aria-labelledby="mk-documents-title">
      <div className="mk-category-heading"><h2 id="mk-documents-title">{c.heading}</h2></div>
      <div className="mk-press-desk">
        <article className="mk-featured-document">
          <div className="mk-featured-copy">
            <p className="mk-document-kicker"><FileText size={14} aria-hidden="true" />{c.label}</p>
            <h3>{kit[lang]}</h3>
            <p className="mk-featured-summary">{c.summary}</p>
            <ul className="mk-document-topics">{c.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
            <p className="mk-document-meta">{metadata(kit)}</p>
            <div className="mk-document-actions">
              <button type="button" className="mk-document-primary" onClick={event => openDocument(kit, event)}>{c.readKit}<ArrowUpRight size={16} aria-hidden="true" /></button>
            </div>
          </div>
          <button type="button" className="mk-booklet" onClick={event => openDocument(kit, event)} aria-label={`${c.view}: ${kit[lang]}`}>
            <img src={cover(kit)} alt={kit[lang]} width={kit.width} height={kit.height} decoding="async" fetchPriority="high" />
            <span className="mk-booklet-caption">RoboFounders / CES 2027</span>
          </button>
        </article>
        <div className="mk-announcement-stack">
          {announcements.map((document, index) => (
            <article className="mk-announcement" key={document.file}>
              <button type="button" className="mk-announcement-cover" onClick={event => openDocument(document, event)} aria-label={`${c.view}: ${document[lang]}`}>
                <img src={cover(document)} alt={document[lang]} width={document.width} height={document.height} decoding="async" />
              </button>
              <div className="mk-announcement-copy">
                <p className="mk-document-kicker">{c.announcement} / 0{index + 1}</p>
                <h3>{document[lang]}</h3>
                <p className="mk-announcement-summary">{c.descriptions[index]}</p>
                <p className="mk-document-meta">{metadata(document)}</p>
                <div className="mk-document-actions">
                  <button type="button" className="mk-document-view" onClick={event => openDocument(document, event)} aria-label={`${c.view}: ${document[lang]}`}>{c.view}<ArrowUpRight size={14} aria-hidden="true" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Dialog open={Boolean(selected)} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogPortal>
          <DialogOverlay className="mk-reader-overlay" />
          <DialogPrimitive.Content className="mk-reader" onCloseAutoFocus={event => { event.preventDefault(); activeTrigger?.focus(); }}>
            {selected && <>
              <header className="mk-reader-header">
                <div><DialogTitle className="mk-reader-title">{selected[lang]}</DialogTitle><DialogDescription className="mk-reader-meta">{metadata(selected)}</DialogDescription></div>
                <div className="mk-reader-actions"><a className="mk-document-primary" href={`/media-kit/${selected.file}${revisionSuffix(selected)}`} download><Download size={16} aria-hidden="true" />{c.download}</a><div className="mk-reader-zoom"><button type="button" onClick={() => setZoom(value => Math.max(1, value - .25))} disabled={zoom === 1} aria-label={c.zoomOut}><Minus size={15} aria-hidden="true" /></button><span aria-live="polite">{Math.round(zoom * 100)}%</span><button type="button" onClick={() => setZoom(value => Math.min(3, value + .25))} disabled={zoom === 3} aria-label={c.zoomIn}><Plus size={15} aria-hidden="true" /></button></div><DialogClose className="mk-reader-close" aria-label={c.close}><X size={20} aria-hidden="true" /></DialogClose></div>
              </header>
              <div className="mk-reader-pages" style={{ "--mk-reader-zoom": zoom }} tabIndex={0} role="region" aria-label={selected[lang]}>
                {Array.from({ length: selected.pages }, (_, index) => <figure key={`${selected.file}-${index}`}><img src={`/media-kit/pages/${selected.file.replace(/\.pdf$/, "")}-${index + 1}.webp${revisionSuffix(selected)}`} alt={`${selected[lang]} — ${c.page} ${index + 1} ${c.of} ${selected.pages}`} loading={index ? "lazy" : "eager"} width={selected.width} height={selected.height} /><figcaption>{index + 1} / {selected.pages}</figcaption></figure>)}
              </div>
            </>}
          </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>
    </section>
  );
}
