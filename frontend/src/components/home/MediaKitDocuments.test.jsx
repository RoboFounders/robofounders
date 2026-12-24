import React, { act } from "react";
import { createRoot } from "react-dom/client";
import MediaKitDocuments from "./MediaKitDocuments";
import { useLanguage } from "@/contexts/LanguageContext";
import { localizedMediaKitDocument, mediaKitDocuments } from "@/content/mediaKit";
import fs from "fs";
import path from "path";
import crypto from "crypto";

jest.mock("@/contexts/LanguageContext", () => ({ useLanguage: jest.fn() }));
let container, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

test.each([["en", 7, "English PDF"], ["ja", 5, "日本語PDF"]])("%s selects its own press release and reader pages", async (lang, pages, label) => {
  useLanguage.mockReturnValue({ lang });
  await act(async () => root.render(<MediaKitDocuments />));
  const cards = container.querySelectorAll(".mk-announcement-stack .mk-announcement");
  expect(cards).toHaveLength(3);
  expect(cards[0].textContent).toContain("01");
  expect(cards[0].querySelector("img").getAttribute("src")).toContain(`dexterity-${lang}.webp`);
  const region = container.querySelector('[role="region"]');
  expect(region.tabIndex).toBe(0);
  await act(async () => cards[0].querySelector(".mk-document-view").click());
  const dialog = document.querySelector('[role="dialog"]');
  expect(dialog.querySelector(".mk-reader-meta").textContent).toContain(label);
  expect(dialog.querySelectorAll(".mk-reader-pages img")).toHaveLength(pages);
  expect(dialog.querySelector("a[download]").getAttribute("href")).toContain(`dexterity-${lang}.pdf?v=`);
  await act(async () => dialog.querySelector(".mk-reader-close").click());
  await act(async () => new Promise(resolve => setTimeout(resolve, 30)));
  expect(document.activeElement).toBe(cards[0].querySelector(".mk-document-view"));
});

test("localized PDF fingerprints and every reader preview match local files", () => {
  const announcement = mediaKitDocuments.find(document => document.id === "ces-2027-movement-dexterity");
  for (const lang of ["en", "ja"]) {
    const document = localizedMediaKitDocument(announcement, lang);
    const publicDir = path.join(__dirname, "../../../public/media-kit");
    const pdf = fs.readFileSync(path.join(publicDir, document.file));
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
    expect(crypto.createHash("sha256").update(pdf).digest("hex").slice(0, 12)).toBe(document.revision);
    const stem = document.file.replace(/\.pdf$/, "");
    expect(fs.existsSync(path.join(publicDir, "thumbnails", `${stem}.webp`))).toBe(true);
    for (let page = 1; page <= document.pages; page++) {
      expect(fs.existsSync(path.join(publicDir, "pages", `${stem}-${page}.webp`))).toBe(true);
    }
  }
});
