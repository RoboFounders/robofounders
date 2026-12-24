// Client-supplied originals from the shared CES 2027 media kit.
// Keep downloads on our own origin so the native download attribute works.
export const mediaKitDocuments = [
  { file: "robofounders-ces-2027-media-kit.pdf", revision: "854b1d51eb92", en: "CES 2027 Media Kit", ja: "CES 2027 メディアキット", pages: 5, size: "2.5 MB", width: 960, height: 679 },
  // Add dated announcements here; the panel sorts newest first. Language variants share one card.
  { id: "ces-2027-movement-dexterity", publishedAt: "2026-12-24", en: "Movement & dexterity at CES 2027", ja: "CES 2027：動きと器用さの未来",
    summary: { en: "Under-30g robotic fingers, Robo-Hina, and hands-on Physical AI experiences at Booth 01.", ja: "30g以下のロボットフィンガー、ロボひな、体験型展示をブース01で公開。" },
    variants: {
      en: { file: "ces-2027-movement-dexterity-en.pdf", revision: "8dd69a3ab333", language: "en", pages: 7, size: "2.6 MB", width: 680, height: 960 },
      ja: { file: "ces-2027-movement-dexterity-ja.pdf", revision: "fd8495ecc662", language: "ja", pages: 5, size: "328 KB", width: 680, height: 960 },
    },
  },
  { file: "ces-2027-participation-announcement.pdf", en: "RoboFounders at CES 2027", ja: "CES 2027 出展のお知らせ", pages: 1, size: "811 KB", width: 742, height: 960, summary: { en: "Our participation at CES 2027 and the innovations we’re bringing to the world.", ja: "CES 2027への出展と、世界に発信するイノベーションをご紹介します。" } },
  { file: "technology-innovation-announcement.pdf", en: "The technology behind Physical AI", ja: "Physical AIを支える技術", pages: 1, size: "382 KB", width: 742, height: 960, summary: { en: "A closer look at our planetary roller screws and robotic hand R&D.", ja: "遊星ローラーねじとロボットハンドの研究開発についてご紹介します。" } },
];

export function localizedMediaKitDocument(document, lang) {
  return { ...document, ...document.variants?.[lang] };
}

export const mediaKitAssets = [
  { file: "ces-2027-booth-01.png", group: "images", en: "CES 2027 — Japan Pavilion, Booth 01", ja: "CES 2027 — Japan Pavilion ブース01", detail: "PNG · 809 KB", width: 1280, height: 720 },
  { file: "robofounders-overview.jpeg", group: "images", en: "Physical AI & Robotics — CES 2027", ja: "Physical AI & Robotics — CES 2027", detail: "JPEG · 151 KB", width: 1600, height: 900 },
  { file: "ces-unveiled.jpeg", group: "images", en: "CES Unveiled Las Vegas 2027", ja: "CES Unveiled Las Vegas 2027", detail: "JPEG · 134 KB", width: 1600, height: 900 },
  { file: "prs-hero-macro.png", group: "products", en: "Planetary roller screw — macro detail", ja: "遊星ローラーねじ — マクロディテール", detail: "PNG · 2.9 MB", width: 1800, height: 2400 },
  { file: "robosure-prs.webp", group: "products", en: "RoboSure planetary roller screw", ja: "RoboSure 遊星ローラースクリュー", detail: "WebP · 76 KB", width: 962, height: 954 },
  { file: "prs-vertical-roller-detail.png", group: "products", en: "Planetary roller screw — vertical detail", ja: "遊星ローラーねじ — 垂直ディテール", detail: "PNG · 313 KB", width: 1200, height: 1600 },
  { file: "prs-angled-threaded-shaft.png", group: "products", en: "Planetary roller screw — threaded shaft", ja: "遊星ローラーねじ — ねじ軸", detail: "PNG · 621 KB", width: 1200, height: 1600 },
  { file: "prs-full-assembly-diagonal-01.png", group: "products", en: "Planetary roller screw — full assembly 01", ja: "遊星ローラーねじ — 全体図 01", detail: "PNG · 421 KB", width: 1600, height: 1200 },
  { file: "prs-full-assembly-diagonal-02.png", group: "products", en: "Planetary roller screw — full assembly 02", ja: "遊星ローラーねじ — 全体図 02", detail: "PNG · 683 KB", width: 1200, height: 1600 },
  { file: "prs-nut-and-roller-perspective.png", group: "products", en: "Planetary roller screw — nut & roller", ja: "遊星ローラーねじ — ナットとローラー", detail: "PNG · 658 KB", width: 1600, height: 1200 },
  { file: "logo-navy.jpg", group: "logos", en: "RoboFounders — navy logo", ja: "RoboFounders — ネイビーロゴ", detail: "JPG · 224 KB", width: 2274, height: 2274 },
  { file: "logo-white.jpg", group: "logos", en: "RoboFounders — white logo", ja: "RoboFounders — ホワイトロゴ", detail: "JPG · 224 KB", width: 2274, height: 2274, dark: true },
  { file: "robofounders-wordmark-horizontal-white.png", group: "logos", en: "RoboFounders — white wordmark", ja: "RoboFounders — ホワイトワードマーク", detail: "PNG · 214 KB", width: 2172, height: 724, wide: true, dark: true },
  { file: "robofounders-logo-vertical-black.jpg", group: "logos", en: "RoboFounders — black logo", ja: "RoboFounders — ブラックロゴ", detail: "JPG · 191 KB", width: 2274, height: 2274 },
  { file: "robofounders-logo-vertical-cosmic-blue.png", group: "logos", en: "RoboFounders — cosmic blue logo", ja: "RoboFounders — コズミックブルーロゴ", detail: "PNG / SVG", width: 1536, height: 1024, formats: [
    { file: "robofounders-logo-vertical-cosmic-blue.png", label: "PNG · 1.2 MB" },
    { file: "robofounders-logo.svg", label: "SVG · 1.6 MB" },
  ] },
  { file: "physicalsi-avenir-next-dark.png", group: "logos", en: "PhysicalSI — Avenir Next", ja: "PhysicalSI — Avenir Next", detail: "JPG / PNG / SVG", width: 1840, height: 480, wide: true, formats: [
    { file: "physicalsi-avenir-next-dark.jpg", label: "JPG · 48 KB" },
    { file: "physicalsi-avenir-next-dark.png", label: "PNG · 31 KB" },
    { file: "physicalsi-avenir-next-dark.svg", label: "SVG · 573 B" },
  ] },
  { file: "physicalsi-icon-white.jpg", group: "logos", en: "PhysicalSI — icon on white (JPG)", ja: "PhysicalSI — 白背景アイコン（JPG）", detail: "JPG · 36 KB", width: 1024, height: 1024 },
  { file: "physicalsi-icon-transparent.png", group: "logos", en: "PhysicalSI — transparent icon", ja: "PhysicalSI — 透過アイコン", detail: "PNG / SVG", width: 1024, height: 1024, formats: [
    { file: "physicalsi-icon-transparent.png", label: "PNG · 26 KB" },
    { file: "physicalsi-icon-transparent.svg", label: "SVG · 292 B" },
  ] },
  { file: "physicalsi-sticker-round-01.png", group: "logos", en: "PhysicalSI — round sticker", ja: "PhysicalSI — 丸型ステッカー", detail: "PNG · 2 variants", width: 575, height: 576, formats: [
    { file: "physicalsi-sticker-round-01.png", label: "PNG · Variant 01 · 27 KB" },
    { file: "physicalsi-sticker-round-02.png", label: "PNG · Variant 02 · 27 KB" },
  ] },
  { file: "physicalsi-logo.jpg", group: "logos", en: "PhysicalSI logo — Neue Montreal", ja: "PhysicalSI ロゴ — Neue Montreal", detail: "JPG / PNG / SVG", width: 1840, height: 480, wide: true, formats: [
    { file: "physicalsi-logo.jpg", label: "JPG · 50 KB" },
    { file: "physicalsi-neue-montreal-dark.png", label: "PNG · 32 KB" },
    { file: "physicalsi-neue-montreal-dark.svg", label: "SVG · 598 B" },
  ] },
  { file: "mariel-asami-fukase.jpg", group: "images", en: "CEO Mariel Asami Fukase", ja: "CEO Mariel Asami Fukase", detail: "JPG · 1.3 MB", width: 2732, height: 2879 },
  { file: "usm-collaboration.jpeg", group: "images", en: "RoboFounders with USM", ja: "RoboFoundersとUSM", detail: "JPEG · 259 KB", width: 1600, height: 1460 },
];
