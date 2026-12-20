import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { useLocation } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "./Navbar";

jest.mock("react-router-dom", () => ({
  useLocation: jest.fn(),
  Link: ({ to, children, ...props }) => {
    const React = require("react");
    const href = typeof to === "string" ? to : `${to.pathname}${to.hash || ""}`;
    return React.createElement("a", { ...props, href }, children);
  },
}), { virtual: true });

let container, sections, root, scrollPosition, frames, nextFrame;
const positions = {
  hero: 128,
  news: 900,
  events: 3200,
  technology: 4000,
  how: 4700,
  labo: 6000,
  solutions: 7000,
  founders: 8000,
  team: 9000,
  contact: 10000,
};

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  scrollPosition = 0;
  frames = new Map();
  nextFrame = 0;
  useLocation.mockReturnValue({ pathname: "/", search: "", hash: "" });
  jest.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
    frames.set(++nextFrame, callback);
    return nextFrame;
  });
  jest.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => frames.delete(id));
  jest.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function () {
    if (this.tagName === "HEADER") return { top: 0, bottom: 128 };
    return { top: (positions[this.id] ?? 0) - scrollPosition };
  });
  sections = document.createElement("main");
  sections.innerHTML = Object.keys(positions).filter((id) => id !== "events")
    .map((id) => `<section id="${id}"></section>`).join("");
  sections.querySelector("#news").innerHTML = '<section id="events"></section>';
  container = document.createElement("div");
  document.body.append(container, sections);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  sections.remove();
  jest.restoreAllMocks();
});

function flushFrames() {
  act(() => {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach((callback) => callback());
  });
}

function renderNav() {
  act(() => root.render(<LanguageProvider><Navbar /></LanguageProvider>));
  flushFrames();
}

function scrollTo(position) {
  scrollPosition = position;
  act(() => window.dispatchEvent(new Event("scroll")));
  flushFrames();
}

const activeLink = () => container.querySelector('.desktop-nav a[aria-current="page"]');

test.each([
  ["/media-kit", "/media-kit", "Media Kit", "Contact"],
  ["/ja/media-kit/", "/ja/media-kit", "メディアキット", "お問い合わせ"],
])("media kit navigation is localized and follows Contact on %s", (pathname, href, label, contact) => {
  useLocation.mockReturnValue({ pathname, search: "", hash: "" });
  renderNav();
  for (const nav of container.querySelectorAll("nav")) {
    const link = nav.querySelector(".nav-media-kit");
    expect(link.getAttribute("href")).toBe(href);
    expect(link.textContent).toBe(label);
    expect(link.getAttribute("aria-current")).toBe("page");
    expect(link.previousElementSibling.textContent).toBe(contact);
    expect(nav.querySelector("a:last-child")).toBe(link);
  }
  const toggle = container.querySelector('[data-testid="nav-mobile-toggle"]');
  act(() => toggle.click());
  expect(container.querySelector("#mobile-menu").hidden).toBe(false);
  act(() => container.querySelector("#mobile-menu .nav-media-kit").dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })));
  expect(container.querySelector("#mobile-menu").hidden).toBe(true);
});

test("scrolling keeps News & Events active throughout news and its nested Events Timeline", () => {
  renderNav();
  expect(activeLink().textContent).toBe("Home");
  for (const position of [900, 1800, 3200, 3800]) {
    scrollTo(position);
    expect(activeLink().textContent).toBe("News & Events");
  }
  scrollTo(4000);
  expect(activeLink().textContent).toBe("Products");
  scrollTo(4700);
  expect(activeLink().textContent).toBe("About Us");
  scrollTo(0);
  expect(activeLink().textContent).toBe("Home");
});

test.each(["#events", "#news-press"])("a direct %s anchor highlights the parent News & Events link", (hash) => {
  scrollPosition = hash === "#events" ? 3200 : 1600;
  useLocation.mockReturnValue({ pathname: "/", search: "", hash });
  renderNav();
  expect(activeLink().textContent).toBe("News & Events");
});

test("Japanese navigation tracks events and product detail routes retain their active link", () => {
  useLocation.mockReturnValue({ pathname: "/ja/", search: "", hash: "" });
  renderNav();
  scrollTo(3200);
  expect(activeLink().textContent).toBe("ニュース・イベント");
  useLocation.mockReturnValue({ pathname: "/ja/products/roller-screw", search: "", hash: "" });
  renderNav();
  expect(activeLink().textContent).toBe("製品");
});
