import { useEffect, useRef, useState } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import Link from "@/components/shared/SiteLink";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { media } from "@/content/media";
import { getPagePath } from "@/lib/locale";
export const navTargets = [
  "/",
  "/#news",
  "/products",
  "/#how",
  "/labo",
  "/#solutions",
  "/partnerships",
  "/#team",
  "/#contact",
];

const navSectionIds = [
  "hero",
  "news",
  "technology",
  "how",
  "labo",
  "solutions",
  "founders",
  "team",
  "contact",
];

export default function Navbar() {
  const { lang, languagePath, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const location = useLocation();
  const pathname = getPagePath(location.pathname);
  const { hash } = location;
  const menuButton = useRef(null);
  const header = useRef(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);
  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    if (open) document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return undefined;

    const sections = navSectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    let frame = null;
    const updateActiveSection = () => {
      frame = null;
      const readingLine = (header.current?.getBoundingClientRect().bottom ?? 0) + 24;
      let current = sections[0];
      let currentTop = -Infinity;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if (top <= readingLine && top > currentTop) {
          current = section;
          currentTop = top;
        }
      }
      setActiveSection(current.id);
    };
    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const observer = "ResizeObserver" in window ? new ResizeObserver(scheduleUpdate) : null;
    sections.forEach((section) => observer?.observe(section));
    if (header.current) observer?.observe(header.current);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [pathname, hash]);

  const links = t.nav.map((label, i) => {
    const target = navTargets[i];
    const active =
      (pathname === "/" && activeSection === navSectionIds[i]) ||
      (target !== "/" && pathname === target) ||
      (target === "/products" && pathname.startsWith("/products/"));
    return (
      <Link
        key={target}
        to={target}
        aria-current={active ? "page" : undefined}
        onClick={() => {
          setActiveSection(navSectionIds[i]);
          setOpen(false);
          if (pathname === "/" && target.startsWith("/#")) {
            const targetId = target.slice(2);
            if (targetId === "hero") {
              window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
            } else {
              const el = document.getElementById(targetId);
              if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }
          }
        }}
      >
        {label}
      </Link>
    );
  });
  const mediaKitLink = (
    <Link
      to="/media-kit"
      className="nav-media-kit"
      aria-current={pathname.replace(/\/$/, "") === "/media-kit" ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {t.ui.mediaKit}
      <ArrowUpRight size={14} aria-hidden="true" />
    </Link>
  );
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t.ui.skip}
      </a>
      <header className="site-header" data-testid="navbar" ref={header}>
        <div className="header-inner">
          <Link
            to="/"
            className="brand"
            aria-label="RoboFounders"
            data-testid="nav-logo"
            onClick={() => {
              setOpen(false);
              setActiveSection("hero");
              if (pathname === "/") {
                window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
              }
            }}
          >
            <img
              src={media.logoOnDark}
              alt="RoboFounders"
              width="240"
              height="48"
            />
          </Link>
          <div className="nav-actions">
            <div
              className="language-control"
              role="group"
              aria-label="Language / 言語"
            >
              <RouterLink
                to={languagePath("en")}
                lang="en"
                hrefLang="en"
                data-testid="language-en"
                aria-current={lang === "en" ? "true" : undefined}
              >
                EN
              </RouterLink>
              <span aria-hidden="true">/</span>
              <RouterLink
                to={languagePath("ja")}
                lang="ja"
                hrefLang="ja"
                data-testid="language-ja"
                aria-current={lang === "ja" ? "true" : undefined}
              >
                日本語
              </RouterLink>
            </div>
            <Link to="/#contact" className="nav-contact">
              {t.ui.contact}
              <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              className="menu-toggle"
              ref={menuButton}
              aria-label={open ? t.ui.close : t.ui.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              data-testid="nav-mobile-toggle"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <nav className="desktop-nav" aria-label={t.footer.explore}>
          <div className="desktop-nav-inner">{links}{mediaKitLink}</div>
        </nav>
        <nav
          id="mobile-menu"
          className="mobile-nav"
          aria-label={t.footer.explore}
          hidden={!open}
        >
          {links}
          {mediaKitLink}
        </nav>
      </header>
    </>
  );
}
