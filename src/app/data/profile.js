// Everything the site says lives here, so updating the portfolio means editing
// this one file. Numbers come from the resume (Nov 2026) and each project's
// RESULTS.md on GitHub.

export const person = {
  name: "Chaman Kumar",
  role: "Backend and full-stack software engineer",
  location: "Boston, MA",
  email: "kumar.cham@northeastern.edu",
  linkedin: "https://www.linkedin.com/in/chamankumar5/",
  github: "https://github.com/byteKumar",
  apps: "https://bytekumar.com/",
  resume: "/Chaman_Kumar_Resume.pdf",
  availability: "Open to full-time roles from January 2027",
  summary:
    "MS in Computer Science at Northeastern, graduating December 2026. Most recently an SDE intern on Amazon Redshift, where I cut catalog lookups from 2.7 s to 127 ms.",
};

export const experience = [
  {
    id: "amazon",
    company: "Amazon Web Services",
    team: "Amazon Redshift",
    role: "Software Development Engineer Intern",
    dates: "Jun 2026 – Sep 2026",
    place: "East Palo Alto, CA",
    logo: "/icons/aws.svg",
    logoFit: "contain",
    stack: ["C++", "PostgreSQL internals", "Java", "JDBC"],
    points: [
      "Built server-side WHERE filtering in C++ for Redshift's SHOW TABLES, COLUMNS, SCHEMAS and GRANTS, fixing matches that were silently dropped past a roughly 100K-row cap.",
      "Reused PostgreSQL's analyzer and executor instead of writing a new evaluator, matching SELECT semantics across 13 SQL operators.",
      "Cut exact-name lookups on 30K tables from 2.7 s to 127 ms (21×) by narrowing catalog scans, with identical results.",
    ],
    story: { href: "/stories/amazon-redshift", label: "Read the Redshift deep dive" },
  },
  {
    id: "hydrow",
    company: "Hydrow",
    team: "Strength and LYQUID",
    role: "Software Engineering Co-op",
    dates: "Jan 2026 – May 2026",
    place: "Boston, MA",
    logo: "/hydrow.jpg",
    logoFit: "cover",
    stack: ["TypeScript", "NestJS", "PostgreSQL", "React", "Next.js"],
    points: [
      "Built a diagnostics tool the firmware team uses to inspect any strength session: a NestJS endpoint, S3 log fetch and a dependency-free protobuf decoder charting 7 signals per handle.",
      "Shipped workout-history, interval-stats and 1RM REST APIs (NestJS, TypeORM, PostgreSQL) covered by 15 end-to-end tests.",
      "Halved plotted points for hour-long workout logs (360K to 180K) with time-based downsampling.",
    ],
    story: { href: "/stories/hydrow", label: "Read the Hydrow deep dive" },
  },
  {
    id: "northeastern",
    company: "Northeastern University",
    team: "CS4530, Fundamentals of Software Engineering",
    role: "Graduate Teaching Assistant",
    dates: "Jan 2025 – present",
    place: "Boston, MA",
    logo: "/northeastern.png",
    logoFit: "contain",
    stack: ["TypeScript", "React", "Node.js", "MongoDB"],
    points: [
      "TA for CS4530 across Spring, Summer and Fall 2025: labs, office hours and code reviews for 100+ students.",
      "Mentored 5 student teams on test-driven development and peer review while they shipped full-stack MERN projects.",
    ],
    links: [
      { href: "https://neu-se.github.io/CS4530-Fall-2025/staff/", label: "See the course staff page" },
    ],
  },
  {
    id: "akqa",
    company: "AKQA",
    team: "IWC Schaffhausen and Montblanc",
    role: "Software Engineer",
    dates: "Jul 2022 – Aug 2024",
    place: "Gurgaon, India",
    logo: "/akqa.png",
    logoFit: "contain",
    stack: ["React", "Redux", "TypeScript", "AEM", "Jenkins"],
    points: [
      "Built a React/Redux watch-strap configurator for IWC's global store, cutting page load from 11 s to 4 s and lifting engagement 18%.",
      "Built an AEM tool (TypeScript, React, REST APIs) that lets content authors generate SEO-friendly URLs.",
      "Cut deployment errors 30% with Jenkins CI/CD, raised code coverage 20% and fixed 30+ browser and WCAG issues. Received AKQA's Q3 award for the IWC project.",
    ],
    story: { href: "/stories/akqa", label: "Read the AKQA deep dive" },
  },
  {
    id: "bluepi",
    company: "BluePi",
    team: "Cloud and data consulting",
    role: "Software Engineering Intern",
    dates: "Nov 2021 – Feb 2022",
    place: "Gurgaon, India",
    logo: "/bluepi.jpeg",
    logoFit: "cover",
    stack: ["Java", "Spring Boot", "AWS"],
    points: [
      "Built Java and Spring Boot CRUD services with JUnit tests running in CI.",
      "Helped right-size EC2 and RDS with autoscaling and CloudWatch alarms, cutting AWS cost 10%.",
    ],
  },
];

export const projects = [
  {
    name: "Durable job queue on PostgreSQL",
    repo: "pg-durable-queue",
    area: "Backend",
    metric: "0 of 1M",
    metricLabel: "jobs lost across 530 worker crashes",
    body: "TypeScript job queue with SKIP LOCKED claims, idempotency keys, heartbeat leases and dead-lettering. Runs 12,632 jobs/s.",
    stack: [
      { name: "TypeScript", icon: "/icons/typescript.svg" },
      { name: "PostgreSQL", icon: "/icons/postgres.svg" },
      { name: "Fastify" },
      { name: "k6" },
    ],
  },
  {
    name: "Double-entry ledger service",
    repo: "ledger-service",
    area: "Backend",
    metric: "0",
    metricLabel: "double spends in 2M concurrent transfers",
    body: "Java 21 and Spring Boot ledger with idempotent transfers and a transactional outbox to Kafka, tested on real PostgreSQL and Kafka.",
    stack: [
      { name: "Java", icon: "/icons/java.svg" },
      { name: "Spring Boot", icon: "/icons/spring.svg" },
      { name: "Kafka", icon: "/icons/kafka.svg", ink: true },
      { name: "PostgreSQL", icon: "/icons/postgres.svg" },
    ],
  },
  {
    name: "LSM-tree key-value store",
    repo: "lsm-kv-store",
    area: "Systems",
    metric: "525K/s",
    metricLabel: "writes on one thread, 0 lost in 100 crash tests",
    body: "C++20 storage engine with a write-ahead log, Bloom filters and compaction. Missing-key reads run 23× faster.",
    stack: [
      { name: "C++20", icon: "/icons/c-plusplus.svg" },
      { name: "GoogleTest" },
      { name: "Sanitizers" },
    ],
  },
  {
    name: "Time-series viewer for millions of points",
    repo: "timeseries-viewer",
    area: "Frontend",
    metric: "4,393 → 72 ms",
    metricLabel: "to render 5M points, panning at 60 fps",
    body: "React chart rebuilt on canvas with LTTB downsampling in a Web Worker. Lighthouse performance score 100.",
    stack: [
      { name: "React", icon: "/icons/react.svg" },
      { name: "TypeScript", icon: "/icons/typescript.svg" },
      { name: "Playwright", icon: "/icons/playwright.svg" },
    ],
  },
  {
    name: "Movement classifier from phone sensors",
    repo: "movement-classifier",
    area: "ML engineering",
    metric: "0.45 ms",
    metricLabel: "per prediction, served as ONNX via FastAPI",
    body: "PyTorch 1D-CNN against gradient boosting on smartphone accelerometer and gyroscope data, with a drift check that raised 0 false alarms in 200 clean batches.",
    stack: [
      { name: "PyTorch", icon: "/icons/pytorch.svg" },
      { name: "FastAPI", icon: "/icons/fastapi.svg" },
      { name: "ONNX" },
    ],
  },
  {
    name: "Resume-to-job matching",
    repo: "job-match-ranker",
    area: "ML engineering",
    metric: "+54%",
    metricLabel: "nDCG@10 over BM25, 23 ms p99 on 10K jobs",
    body: "Sentence-transformer embeddings and a FAISS index that rank job postings for a resume.",
    stack: [
      { name: "Python", icon: "/icons/python.svg" },
      { name: "FAISS" },
      { name: "sentence-transformers" },
    ],
  },
  {
    name: "NYC taxi lakehouse",
    repo: "taxi-lakehouse",
    area: "Data engineering",
    metric: "98.3M",
    metricLabel: "taxi trips, loaded incrementally",
    body: "DuckDB, dbt and Dagster pipeline over the public NYC trip records, with 45 data-quality tests.",
    stack: [
      { name: "dbt", icon: "/icons/dbt.svg" },
      { name: "DuckDB" },
      { name: "Dagster" },
    ],
  },
  {
    name: "News intelligence studio",
    repo: "news-intelligence-studio",
    area: "NLP, team project",
    metric: "97.85%",
    metricLabel: "test accuracy on fake-news classification",
    body: "Classification, summarization and claim checks for news. My part was LDA, NMF and KMeans topic modeling.",
    stack: [
      { name: "Python", icon: "/icons/python.svg" },
      { name: "scikit-learn" },
    ],
  },
];

export const apps = [
  {
    name: "EyeLine",
    story: "eyeline",
    kind: "macOS app",
    body: "A teleprompter that hangs from the MacBook notch, under the camera, and stays out of screen shares. Free and open source.",
    href: "https://eyeline.bytekumar.com/",
    icon: "/apps/eyeline-icon.png",
    shot: "/apps/eyeline-prompter.png",
    shotFit: "contain",
  },
  {
    name: "FreshRoles",
    story: "freshroles",
    kind: "Web app",
    body: "Tech jobs pulled straight from company career pages, with filters for level, pay and H-1B filings. No sign-up.",
    href: "https://freshroles.bytekumar.com/",
    icon: "/apps/freshroles-icon.svg",
    shot: "/apps/freshroles-menu.jpg",
    shotFit: "cover",
  },
  {
    name: "Start Today",
    story: "start-today",
    kind: "Web app",
    body: "Tracks weight, meals and habits, with everything kept in your own browser.",
    href: "https://starttoday.bytekumar.com/",
    icon: "/apps/starttoday-icon.svg",
    shot: "/apps/starttoday-menu.jpg",
    shotFit: "cover",
  },
];

export const earlierProjects = [
  {
    name: "PepperUni",
    story: "pepperuni",
    body: "MERN app that tailors a resume to a job description with GPT-4 Turbo. Built while leading tech at Northeastern's product club.",
    href: "https://github.com/byteKumar/pepperuni",
    live: "https://pepperuni.onrender.com/",
  },
  {
    name: "LeetCode Power-Up",
    story: "leetcode-power-up",
    body: "Chrome extension that adds solution videos and a per-problem scratchpad to LeetCode.",
    href: "https://github.com/byteKumar/LeetCode-Power-Up",
  },
  {
    name: "DesignCraft",
    story: "designcraft",
    body: "OOP, SOLID and design-pattern lessons with 50+ Java examples, used by 500+ students.",
    href: "https://github.com/byteKumar/systemdesign",
  },
  {
    name: "Image manipulation app",
    story: "image-processor",
    body: "Java MVC image editor built around the Strategy, Factory and Command patterns.",
    href: "https://github.com/byteKumar/advanced_image_manipulation_and_enhancement_application",
  },
  {
    name: "Google Slides generator",
    story: "google-slides-generator",
    body: "Full-stack app that builds decks through the Google Slides API, with OAuth and database-backed templates.",
    href: "https://github.com/byteKumar/google_slide_generator",
  },
  {
    name: "RecipeHub",
    story: "recipehub",
    body: "MERN app to browse, search and save recipes, with sign-in, editing and a personal feed.",
    href: "https://github.com/byteKumar/RecipeHub",
  },
];

export const skills = [
  {
    group: "Languages",
    items: [
      { name: "TypeScript", icon: "/icons/typescript.svg" },
      { name: "Java", icon: "/icons/java.svg" },
      { name: "C++", icon: "/icons/c-plusplus.svg" },
      { name: "Python", icon: "/icons/python.svg" },
      { name: "SQL" },
      { name: "JavaScript" },
    ],
  },
  {
    group: "Backend and data",
    items: [
      { name: "Node.js", icon: "/icons/nodejs.svg" },
      { name: "NestJS", icon: "/icons/nestjs.svg" },
      { name: "Spring Boot", icon: "/icons/spring.svg" },
      { name: "Kafka", icon: "/icons/kafka.svg", ink: true },
      { name: "PostgreSQL", icon: "/icons/postgres.svg" },
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "Redis", icon: "/icons/redis.svg" },
      { name: "Amazon Redshift" },
      { name: "Fastify" },
      { name: "DuckDB" },
      { name: "dbt", icon: "/icons/dbt.svg" },
      { name: "Dagster" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", icon: "/icons/react.svg" },
      { name: "Next.js", icon: "/icons/nextjs.svg", ink: true },
      { name: "Redux" },
      { name: "Canvas" },
      { name: "Web Workers" },
      { name: "Playwright", icon: "/icons/playwright.svg" },
      { name: "Lighthouse CI" },
    ],
  },
  {
    group: "Machine learning",
    items: [
      { name: "PyTorch", icon: "/icons/pytorch.svg" },
      { name: "scikit-learn" },
      { name: "FAISS" },
      { name: "ONNX Runtime" },
      { name: "FastAPI", icon: "/icons/fastapi.svg" },
      { name: "MLflow" },
    ],
  },
  {
    group: "Cloud and tools",
    items: [
      { name: "AWS", icon: "/icons/aws.svg", ink: true },
      { name: "Docker", icon: "/icons/docker.svg" },
      { name: "GitHub Actions", icon: "/icons/github-actions.svg" },
      { name: "Jenkins" },
      { name: "Prometheus" },
      { name: "Grafana" },
      { name: "Testcontainers" },
      { name: "Linux" },
    ],
  },
];

export const education = [
  {
    school: "Northeastern University",
    degree: "MS in Computer Science",
    dates: "Sep 2024 – Dec 2026",
    place: "Boston, MA",
    grade: "GPA 3.8 / 4.0",
    logo: "/northeastern.png",
    courses: [
      "Algorithms",
      "Database Management Systems",
      "Computer Systems",
      "Program Design Paradigms",
      "Web Development",
      "Natural Language Processing",
    ],
  },
  {
    school: "Galgotias University",
    degree: "B.Tech in Computer Science",
    dates: "Aug 2018 – May 2022",
    place: "Delhi, India",
    grade: "GPA 8.4 / 10",
    logo: "/galgotias.jpeg",
    courses: ["Operating Systems", "Data Structures", "Distributed Systems", "Cloud Computing"],
  },
];

export const publications = [
  {
    title: "Evaluation of Tracking System using Facial Recognition and Location",
    story: "facial-recognition-attendance",
    venue: "IEEE ICAC3N-23",
    date: "Dec 2023",
    href: "https://ieeexplore.ieee.org/document/10541414",
  },
  {
    title: "Understanding Factors Affecting Trust and Satisfaction with Banking in India",
    story: "banking-trust-india",
    venue: "IEEE ICAC3N-23",
    date: "Dec 2023",
    href: "https://ieeexplore.ieee.org/document/10541439",
  },
];

export const certifications = [
  "AWS Certified Developer – Associate",
  "AWS Certified Cloud Practitioner",
];

export const community = [
  {
    text: "Led technical development for PepperUni at Northeastern's Aspiring Product Managers Club.",
    story: "pepperuni",
  },
  { text: "Open-source contributor to GirlScript Summer of Code (ML and AI track)." },
  { text: "Two years volunteering with the Welfare Association for the Handicapped, distributing food and teaching." },
];
