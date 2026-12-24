import { Download, FolderOpen, ArrowUpRight, X } from "lucide-react";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useLanguage } from "@/contexts/LanguageContext";

const folder = "/media-kit/hina-robot-behind-the-scenes";
const photos = [
  { file: "hina-dolls.jpeg", en: "Hina dolls with character mascots", ja: "キャラクターマスコットとひな人形", size: "470 KB", width: 2048, height: 1536 },
  { file: "hina-doll-development.jpeg", en: "Electronics assembly at the workbench", ja: "作業台での電子回路の組み立て", size: "153 KB", width: 1280, height: 720 },
];
const copy = {
  en: { title: "Hina Robot Behind the Scenes", count: "2 photos", view: "View photos", download: "Download", close: "Close gallery", detail: "Photo collection · 2 photos", description: "Two behind-the-scenes photos. Download each original JPEG below." },
  ja: { title: "Hina Robot — 制作の舞台裏", count: "写真2点", view: "写真を見る", download: "ダウンロード", close: "ギャラリーを閉じる", detail: "フォトコレクション · 写真2点", description: "制作の舞台裏を紹介する写真2点。各写真のオリジナルJPEGをダウンロードできます。" },
};

export default function MediaKitAlbum() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <Dialog>
      <article className="mk-asset-card mk-album-card">
        <DialogTrigger asChild>
          <button type="button" className="mk-album-trigger" aria-label={`${c.view}: ${c.title}`}>
            <span className="mk-asset-preview mk-album-cover">
              <img src={`${folder}/cover.webp`} alt="" width="640" height="480" loading="lazy" />
              <span className="mk-album-count"><FolderOpen size={13} aria-hidden="true" />{c.count}</span>
              <span className="mk-overlay-download">{c.view}<ArrowUpRight size={15} aria-hidden="true" /></span>
            </span>
            <span className="mk-asset-info mk-album-info"><span className="mk-album-title">{c.title}</span><span className="mk-album-detail">{c.detail}</span></span>
          </button>
        </DialogTrigger>
      </article>
      <DialogPortal>
        <DialogOverlay className="mk-reader-overlay" />
        <DialogPrimitive.Content className="mk-reader mk-album-dialog">
          <header className="mk-reader-header">
            <div><DialogTitle className="mk-reader-title">{c.title}</DialogTitle><DialogDescription className="mk-reader-meta">{c.description}</DialogDescription></div>
            <DialogClose className="mk-reader-close" aria-label={c.close}><X size={20} aria-hidden="true" /></DialogClose>
          </header>
          <div className="mk-album-photos" tabIndex={0} role="region" aria-label={c.title}>
            {photos.map(photo => (
              <figure className="mk-album-photo" key={photo.file}>
                <div className="mk-album-photo-image"><img src={`${folder}/${photo.file}`} alt={photo[lang]} width={photo.width} height={photo.height} decoding="async" /><a className="mk-overlay-download" href={`${folder}/${photo.file}`} download aria-label={`${c.download}: ${photo[lang]}`}><Download size={15} aria-hidden="true" />{c.download}</a></div>
                <figcaption><h3>{photo[lang]}</h3><p>JPEG · {photo.size}</p></figcaption>
              </figure>
            ))}
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
