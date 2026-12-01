// The registry of every deep dive on the site. Three types:
//   data       a story file in this folder, rendered by StoryArticle (see SCHEMA.md)
//   legacy     a journey restored from the earlier site, rendered as-is
//   component  the interactive Amazon and Hydrow stories
// To add a story: write the data file (or component), then add one entry below.

import pgDurableQueue from "./pg-durable-queue";
import ledgerService from "./ledger-service";
import lsmKvStore from "./lsm-kv-store";
import timeseriesViewer from "./timeseries-viewer";
import movementClassifier from "./movement-classifier";
import jobMatchRanker from "./job-match-ranker";
import taxiLakehouse from "./taxi-lakehouse";
import newsIntelligenceStudio from "./news-intelligence-studio";
import eyeline from "./eyeline";
import freshroles from "./freshroles";
import startToday from "./start-today";
import akqa from "./akqa";
import { amazonQuestions, hydrowQuestions } from "./work-questions";

const fromData = (story, extra = {}) => ({ type: "data", data: story, ...pick(story), ...extra });
const pick = ({ slug, kind, title, summary, period, links = [] }) => ({ slug, kind, title, summary, period, links });

export const groups = [
  { id: "work", title: "Work experience" },
  { id: "project", title: "Projects" },
  { id: "app", title: "Apps" },
  { id: "earlier", title: "Earlier projects" },
  { id: "research", title: "Research" },
];

export const stories = [
  {
    type: "component",
    component: "amazon",
    slug: "amazon-redshift",
    kind: "work",
    title: "Amazon Redshift internship",
    summary:
      "Server-side WHERE filtering for Redshift's SHOW commands in C++, reusing PostgreSQL's executor; exact-name lookups went from 2.7 s to 127 ms.",
    period: "Jun – Sep 2026",
    links: [],
    questions: amazonQuestions,
  },
  {
    type: "component",
    component: "hydrow",
    slug: "hydrow",
    kind: "work",
    title: "Hydrow co-op",
    summary:
      "A firmware diagnostics tool, workout APIs and authoring tools for Hydrow's strength product, in NestJS, TypeScript, React and PostgreSQL.",
    period: "Jan – May 2026",
    links: [],
    questions: hydrowQuestions,
  },
  fromData(akqa),

  fromData(pgDurableQueue),
  fromData(ledgerService),
  fromData(lsmKvStore),
  fromData(timeseriesViewer),
  fromData(movementClassifier),
  fromData(jobMatchRanker),
  fromData(taxiLakehouse),
  fromData(newsIntelligenceStudio),

  fromData(eyeline),
  fromData(freshroles),
  fromData(startToday),

  {
    type: "legacy",
    component: "pepperuni",
    slug: "pepperuni",
    kind: "earlier",
    title: "PepperUni",
    summary:
      "An AI resume tailoring platform built for Northeastern's Aspiring Product Managers Club, from wireframes to a production MERN app.",
    links: [
      { label: "Live site", href: "https://pepperuni.onrender.com/" },
      { label: "GitHub", href: "https://github.com/byteKumar/pepperuni" },
    ],
  },
  {
    type: "legacy",
    component: "leetcode",
    slug: "leetcode-power-up",
    kind: "earlier",
    title: "LeetCode Power-Up",
    summary: "A Chrome extension that adds solution videos and a per-problem scratchpad to LeetCode.",
    links: [{ label: "GitHub", href: "https://github.com/byteKumar/LeetCode-Power-Up" }],
  },
  {
    type: "legacy",
    component: "designcraft",
    slug: "designcraft",
    kind: "earlier",
    title: "DesignCraft",
    summary: "OOP, SOLID and design-pattern lessons with 50+ Java examples.",
    links: [{ label: "GitHub", href: "https://github.com/byteKumar/systemdesign" }],
  },
  {
    type: "legacy",
    component: "image-processor",
    slug: "image-processor",
    kind: "earlier",
    title: "Image manipulation app",
    summary: "A Java MVC image editor built around the Strategy, Factory and Command patterns.",
    links: [
      { label: "GitHub", href: "https://github.com/byteKumar/advanced_image_manipulation_and_enhancement_application" },
    ],
  },
  {
    type: "legacy",
    component: "google-slides",
    slug: "google-slides-generator",
    kind: "earlier",
    title: "Google Slides generator",
    summary: "A full-stack app that builds decks through the Google Slides API, with OAuth and database-backed templates.",
    links: [{ label: "GitHub", href: "https://github.com/byteKumar/google_slide_generator" }],
  },
  {
    type: "legacy",
    component: "recipehub",
    slug: "recipehub",
    kind: "earlier",
    title: "RecipeHub",
    summary: "A MERN app to browse, search and save recipes, with sign-in, editing and a personal feed.",
    links: [{ label: "GitHub", href: "https://github.com/byteKumar/RecipeHub" }],
  },

  {
    type: "legacy",
    component: "paper-facial",
    slug: "facial-recognition-attendance",
    kind: "research",
    title: "Evaluation of Tracking System using Facial Recognition and Location",
    summary: "Classroom attendance that checks identity with facial recognition and presence with device location. IEEE ICAC3N-23.",
    period: "Dec 2023",
    links: [{ label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/10541414" }],
  },
  {
    type: "legacy",
    component: "paper-banking",
    slug: "banking-trust-india",
    kind: "research",
    title: "Understanding Factors Affecting Trust and Satisfaction with Banking in India",
    summary: "What drives trust and satisfaction in Indian mobile banking, and a redesigned app flow built on it. IEEE ICAC3N-23.",
    period: "Dec 2023",
    links: [{ label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/10541439" }],
  },
];

export const storyBySlug = Object.fromEntries(stories.map((s) => [s.slug, s]));

export const storyHref = (slug) => `/stories/${slug}`;

// Rough reading time for a data story, from its word count.
export function readMinutes(data) {
  const words = JSON.stringify(data).split(/\s+/).length;
  return Math.max(3, Math.round(words / 220));
}
