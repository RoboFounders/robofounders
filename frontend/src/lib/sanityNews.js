// Public, read-only queries. Never put a Sanity write token in the frontend.
export const sanityProjectId = process.env.REACT_APP_SANITY_PROJECT_ID || "";
export const sanityDataset = process.env.REACT_APP_SANITY_DATASET || "production";
export const sanityConfigured = /^[a-z0-9]+$/.test(sanityProjectId) && /^[a-z0-9_-]+$/.test(sanityDataset);

export const newsQuery = `*[_type == "newsArticle" && defined(slug.current) && publishedAt <= now()]
  | order(publishedAt desc, _createdAt desc) {
    _id, "slug": slug.current, publishedAt, imageFit, sourceUrl,
    "coverUrl": coverImage.asset->url,
    "videoUrl": video.asset->url,
    en, ja,
    "sections": sections[]{..., "imageUrl": image.asset->url}
  }`;

export async function fetchSanityNews(signal) {
  if (!sanityConfigured) return [];
  const url = new URL(`https://${sanityProjectId}.apicdn.sanity.io/v2025-02-19/data/query/${sanityDataset}`);
  url.searchParams.set("query", newsQuery);
  url.searchParams.set("perspective", "published");
  const response = await fetch(url.toString(), { signal, credentials: "omit" });
  if (!response.ok) throw new Error(`News request failed (${response.status})`);
  const data = await response.json();
  if (!Array.isArray(data.result)) throw new Error("Invalid news response");
  return data.result;
}

export function paragraphs(text) {
  return typeof text === "string" ? text.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean) : [];
}

// Both the card and article are derived from the same published document.
export function normalizeNews(document) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(document.slug || "") ||
      !document.en?.title?.trim() || !document.coverUrl || !Number.isFinite(Date.parse(document.publishedAt))) return null;
  const images = { hero: document.coverUrl };
  const localize = (lang) => {
    const text = { ...document.en, ...(document[lang]?.title?.trim() ? document[lang] : {}) };
    const sections = (document.sections || []).map((section, index) => {
      const translated = Object.fromEntries(Object.entries(section[lang] || {}).filter(([, value]) =>
        Array.isArray(value) ? value.length > 0 : typeof value === "string" && value.trim()));
      const copy = { ...section.en, ...translated };
      const blocks = paragraphs(copy.body).map((paragraph) => ({ type: "paragraph", text: paragraph }));
      if (section.imageUrl) {
        images[`section-${index}`] = section.imageUrl;
        blocks.push({ type: "image", imageKey: `section-${index}`, alt: copy.imageAlt || text.title, caption: copy.caption });
      }
      if (copy.quote) blocks.push({ type: "quote", paragraphs: paragraphs(copy.quote) });
      if (copy.bullets?.length) blocks.push({ type: "list", items: copy.bullets });
      return { heading: copy.heading, blocks };
    });
    return {
      title: text.title, lead: text.summary || document.en.summary || "",
      category: text.category || document.en.category || "Company News",
      backLink: lang === "ja" ? "ニュース一覧へ戻る" : "Back to news",
      subtitles: [], sections, heroAlt: text.imageAlt || text.title,
      dateLabel: new Intl.DateTimeFormat(lang === "ja" ? "ja-JP" : "en-US", {
        year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
      }).format(new Date(document.publishedAt)),
    };
  };
  const en = localize("en");
  const ja = localize("ja");
  return {
    id: document.slug, date: document.publishedAt.slice(0, 10), publishedAt: document.publishedAt,
    images, en, ja, category: { en: en.category, ja: ja.category },
    heroDisplay: document.imageFit === "contain" ? "contain" : undefined,
    sourceUrl: /^https:\/\//.test(document.sourceUrl || "") ? document.sourceUrl : undefined,
    video: document.videoUrl ? { src: document.videoUrl, afterIntro: true } : undefined,
  };
}
