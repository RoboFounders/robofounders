import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { newsArticles } from "@/content/newsData";
import { fetchSanityNews, normalizeNews, sanityConfigured } from "@/lib/sanityNews";

const NewsContext = createContext({ articles: newsArticles, published: [], loading: false, error: false, retry: () => {} });

export function NewsProvider({ children }) {
  const [published, setPublished] = useState([]);
  const [loading, setLoading] = useState(sanityConfigured);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  useEffect(() => {
    if (!sanityConfigured) return undefined;
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError(false);
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    fetchSanityNews(controller.signal).then((documents) => {
      if (active) setPublished(documents.map(normalizeNews).filter((article) => article && article.id !== "test-news-article" && !newsArticles[article.id]));
    }).catch(() => {
      if (active) setError(true);
    }).finally(() => {
      window.clearTimeout(timeout);
      if (active) setLoading(false);
    });
    return () => { active = false; window.clearTimeout(timeout); controller.abort(); };
  }, [attempt]);

  const value = useMemo(() => ({
    articles: { ...newsArticles, ...Object.fromEntries(published.map((article) => [article.id, article])) },
    published, loading, error, retry,
  }), [published, loading, error, retry]);
  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
}

export const useNews = () => useContext(NewsContext);
