import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { newsArticle } from "./schemaTypes/newsArticle.js";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
if (!projectId) throw new Error("Set SANITY_STUDIO_PROJECT_ID in studio/.env.local before starting the Studio.");

export default defineConfig({
  name: "robofounders",
  title: "RoboFounders News",
  projectId,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [structureTool()],
  schema: { types: [newsArticle] },
});
