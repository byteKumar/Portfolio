// Deep dives that have an animated walkthrough at /animations/<slug>.html.
// The pages live in public/animations/ (see public/animations/README.md). Add a slug here once its page exists.
export const animatedSlugs = [
  "amazon-redshift",
  "hydrow",
  "akqa",
  "pg-durable-queue",
  "ledger-service",
  "lsm-kv-store",
  "timeseries-viewer",
  "movement-classifier",
  "job-match-ranker",
  "taxi-lakehouse",
  "news-intelligence-studio",
  "eyeline",
  "freshroles",
  "start-today",
  "pepperuni",
  "leetcode-power-up",
  "designcraft",
  "image-processor",
  "google-slides-generator",
  "recipehub",
  "facial-recognition-attendance",
  "banking-trust-india",
];

const set = new Set(animatedSlugs);

export const animationHref = (slug) => (slug && set.has(slug) ? `/animations/${slug}.html` : null);

// "/stories/amazon-redshift" → "amazon-redshift"
export const slugFromStoryHref = (href) => (href ? href.split("/").filter(Boolean).pop() : null);
