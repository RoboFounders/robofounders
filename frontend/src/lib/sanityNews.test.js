import { normalizeNews, paragraphs } from "./sanityNews";

export const exampleNews = {
  slug: "new-partnership", publishedAt: "2026-12-20T14:00:00Z", coverUrl: "https://cdn.sanity.io/cover.jpg",
  en: { title: "New partnership", summary: "A new announcement", category: "Company News", imageAlt: "Partners together" },
  sections: [{ en: { heading: "What comes next", body: "First paragraph.\n\nSecond paragraph.", quote: "Working together.", bullets: ["Research", "Development"] }, imageUrl: "https://cdn.sanity.io/team.jpg" }],
};

test("published news provides both card content and the existing article layout", () => {
  const article = normalizeNews(exampleNews);
  expect(article.id).toBe("new-partnership");
  expect(article.en.lead).toBe(exampleNews.en.summary);
  expect(article.images[article.en.sections[0].blocks[2].imageKey]).toBe(exampleNews.sections[0].imageUrl);
  expect(article.en.sections[0].blocks.map(({ type }) => type)).toEqual(["paragraph", "paragraph", "image", "quote", "list"]);
  expect(article.ja.title).toBe(article.en.title);
  expect(article.en.dateLabel).toBe("Dec 20, 2026");
});

test("Japanese content falls back field by field for untranslated section content", () => {
  const article = normalizeNews({ ...exampleNews, ja: { title: "新しいパートナーシップ" }, sections: [{ ...exampleNews.sections[0], ja: { heading: "次のステップ", body: "" } }] });
  expect(article.ja.title).toBe("新しいパートナーシップ");
  expect(article.ja.lead).toBe(exampleNews.en.summary);
  expect(article.ja.sections[0].heading).toBe("次のステップ");
  expect(article.ja.sections[0].blocks[0].text).toBe("First paragraph.");
});

test("malformed documents cannot become broken article links", () => {
  for (const change of [{ slug: "../other" }, { en: {} }, { coverUrl: null }, { publishedAt: "invalid" }]) {
    expect(normalizeNews({ ...exampleNews, ...change })).toBeNull();
  }
  expect(paragraphs(undefined)).toEqual([]);
  expect(normalizeNews({ ...exampleNews, sourceUrl: "javascript:alert(1)" }).sourceUrl).toBeUndefined();
});

test("public queries explicitly request published content and never send credentials", async () => {
  jest.resetModules();
  process.env.REACT_APP_SANITY_PROJECT_ID = "testproject";
  const { fetchSanityNews } = require("./sanityNews");
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ result: [exampleNews] }) });
  try {
    await expect(fetchSanityNews()).resolves.toEqual([exampleNews]);
    const [request, options] = global.fetch.mock.calls[0];
    const url = new URL(request);
    expect(url.searchParams.get("perspective")).toBe("published");
    expect(url.searchParams.get("query")).toContain("publishedAt <= now()");
    expect(options.credentials).toBe("omit");
    global.fetch.mockResolvedValueOnce({ ok: false, status: 403 });
    await expect(fetchSanityNews()).rejects.toThrow("403");
  } finally {
    delete process.env.REACT_APP_SANITY_PROJECT_ID;
    delete global.fetch;
  }
});
