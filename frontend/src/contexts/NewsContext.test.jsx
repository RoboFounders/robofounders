import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { NewsProvider, useNews } from "./NewsContext";
import { fetchSanityNews } from "@/lib/sanityNews";
import { useLanguage } from "@/contexts/LanguageContext";
import Updates from "@/components/home/Updates";
import NewsArticle from "@/pages/NewsArticle";
import en from "@/content/en";

jest.mock("@/lib/sanityNews", () => ({ ...jest.requireActual("@/lib/sanityNews"), sanityConfigured: true, fetchSanityNews: jest.fn() }));
jest.mock("@/contexts/LanguageContext", () => ({ useLanguage: jest.fn() }));
jest.mock("react-router-dom", () => ({
  useParams: () => ({ slug: "new-client-news" }),
  Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
}), { virtual: true });
jest.mock("@/components/layout/Navbar", () => () => null);
jest.mock("@/components/layout/Footer", () => () => null);
jest.mock("@/components/shared/PageMeta", () => () => null);

const documentNews = {
  slug: "new-client-news", publishedAt: "2026-12-20T00:00:00Z", coverUrl: "https://cdn.sanity.io/cover.jpg",
  en: { title: "Client published news", summary: "Published from the dashboard" },
  sections: [{ en: { heading: "Details", body: "Article content." } }],
};
let root, container;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  useLanguage.mockReturnValue({ lang: "en", t: en });
  jest.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
  jest.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.restoreAllMocks();
  fetchSanityNews.mockReset();
});

test("a published document adds the homepage link and renders its full article", async () => {
  fetchSanityNews.mockResolvedValue([documentNews]);
  await act(async () => root.render(<NewsProvider><Updates /><NewsArticle /></NewsProvider>));
  expect(container.querySelector('a[href="/news/new-client-news"] h4').textContent).toContain("Client published news");
  expect(container.querySelector("h1").textContent).toBe("Client published news");
  expect(container.textContent).toContain("Article content.");
  expect(container.querySelector('a[href="/news/ces-2027-japan-pavilion"]')).not.toBeNull();
  expect(fetchSanityNews).toHaveBeenCalledTimes(1);
});

test("direct article visits wait for the CMS rather than redirecting", async () => {
  let finish;
  fetchSanityNews.mockImplementation(() => new Promise((resolve) => { finish = resolve; }));
  await act(async () => root.render(<NewsProvider><NewsArticle /></NewsProvider>));
  expect(container.textContent).toContain("Loading article");
  await act(async () => finish([documentNews]));
  expect(container.querySelector("h1").textContent).toBe("Client published news");
});

test("a CMS outage can be retried and does not remove existing articles", async () => {
  function ExistingArticle() { return <span>{useNews().articles["ces-2027-japan-pavilion"].en.title}</span>; }
  fetchSanityNews.mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce([documentNews]);
  await act(async () => root.render(<NewsProvider><ExistingArticle /><NewsArticle /></NewsProvider>));
  expect(container.textContent).toContain("Unable to load this article");
  expect(container.querySelector("span").textContent).toContain("CES");
  await act(async () => container.querySelector("button").click());
  expect(container.querySelector("h1").textContent).toBe("Client published news");
});

test("an unpublished or missing article renders the not-found page", async () => {
  fetchSanityNews.mockResolvedValue([]);
  await act(async () => root.render(<NewsProvider><NewsArticle /></NewsProvider>));
  expect(container.textContent).toContain("404");
  expect(container.querySelector("h1").textContent).toBe(en.ui.notFound);
});

test("the test article is excluded without hiding real CMS news", async () => {
  fetchSanityNews.mockResolvedValue([
    { ...documentNews, slug: "test-news-article", en: { title: "Test news article" } },
    documentNews,
  ]);
  await act(async () => root.render(<NewsProvider><Updates /></NewsProvider>));
  expect(container.querySelector('a[href="/news/test-news-article"]')).toBeNull();
  expect(container.querySelector('a[href="/news/new-client-news"]')).not.toBeNull();
  expect(container.querySelector('.news-tiles a').getAttribute('href')).toBe('/news/ces-2027-movement-dexterity');
});
