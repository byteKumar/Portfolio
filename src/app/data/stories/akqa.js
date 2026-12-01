const story = {
  slug: "akqa",
  kind: "work",
  title: "AKQA: IWC Schaffhausen's global store",
  summary:
    "Two years building IWC Schaffhausen's global e-commerce site on AEM, including a strap configurator that cut page load from 11 s to 4 s.",
  role: "Software Engineer (promoted from Associate)",
  period: "Jul 2022 – Aug 2024",
  links: [],
  stack: ["React", "Redux", "TypeScript", "AEM", "HTL", "SCSS", "LESS", "Java", "JUnit", "Jenkins", "Google Tag Manager"],
  pitch:
    "At AKQA in Gurgaon I spent two years on IWC Schaffhausen's global e-commerce site, built on Adobe Experience Manager. I built a React and Redux watch-strap configurator that cut page load from 11 seconds to 4, revamped the watch detail page, and built an AEM tool that lets content authors generate SEO-friendly URLs. I also worked on the Jenkins CI/CD pipelines, which cut deployment errors by 30%. I was promoted from Associate to Software Engineer, and the IWC project received AKQA's Q3 award.",
  numbers: [
    { value: "11 s → 4 s", label: "page load for the strap configurator, measured with Lighthouse" },
    { value: "+18%", label: "user engagement on the strap configurator, in site analytics" },
    { value: "−30%", label: "deployment errors after the Jenkins CI/CD work" },
    { value: "+20%", label: "code coverage" },
  ],
  sections: [
    {
      title: "What I worked on",
      paragraphs: [
        "IWC Schaffhausen's global store runs on Adobe Experience Manager (AEM). Pages are built from components: HTL markup, styles in LESS or SCSS, and Java on the server side. Richer features, like the strap configurator, were React and Redux built into AEM pages, and Dynamic Media optimized how images and other assets were delivered.",
        "My work covered three kinds of users: shoppers on the store, content authors who build pages and URLs in AEM, and the marketing team who reads the analytics.",
      ],
    },
    {
      title: "How the pieces fit",
      steps: [
        "A shopper opens a watch on the store. The watch detail page is an AEM page built in HTL, LESS and JavaScript, with images delivered through Dynamic Media.",
        "The strap configurator, built in React and Redux from Figma designs, walks the shopper through a strap, a material, a color and a compatible buckle. Every step reads from one shared Redux state.",
        "Content authors use an AEM tool I built in TypeScript and React, backed by REST APIs, to generate SEO-friendly URLs through a two-filter workflow.",
        "Google Tag Manager and dataLayer tracking record how people use the site, so the marketing team can see what changed.",
        "Every change goes through Jenkins CI/CD: review, build, tests (including JUnit tests for the Java on AEM) and deploy.",
      ],
    },
    {
      title: "Key pieces",
      items: [
        {
          title: "Watch-strap configurator",
          body: "Built in React and Redux from Figma designs: straps, materials, colors and compatible buckles. Page load went from 11 s to 4 s, measured with Lighthouse, and user engagement rose 18% in the site analytics.",
        },
        {
          title: "Watch detail page",
          body: "I revamped IWC's watch detail page in AEM, HTL, LESS and JavaScript for interactivity, performance and accessibility. User engagement on it rose 15%.",
        },
        {
          title: "SEO URL tool for content authors",
          body: "An AEM tool in TypeScript and React, backed by REST APIs, that lets content authors generate SEO-friendly URLs through a two-filter workflow. User engagement rose 13%.",
        },
        {
          title: "Jenkins CI/CD",
          body: "I worked on the Jenkins pipelines that every change goes through. Deployment errors dropped 30% and code coverage rose 20%.",
        },
        {
          title: "Accessibility and browsers",
          body: "I fixed more than 30 browser and accessibility issues against WCAG 2.1, and ticket resolution got about 10% faster.",
        },
        {
          title: "Analytics",
          body: "I set up Google Tag Manager and dataLayer tracking so the marketing team could see how people used the site. The engagement numbers on this page come from those site analytics.",
        },
      ],
    },
    {
      title: "How I measured it",
      paragraphs: [
        "Load time was measured with Lighthouse. Engagement percentages are user engagement in the site analytics (Google Tag Manager). Each number belongs to the feature it is listed with.",
      ],
      table: {
        head: ["Feature", "Result"],
        rows: [
          ["Strap configurator", "Page load 11 s → 4 s (Lighthouse), +18% user engagement"],
          ["Watch detail page", "+15% user engagement"],
          ["SEO URL tool", "+13% user engagement"],
          ["Jenkins CI/CD", "Deployment errors −30%, code coverage +20%"],
          ["Accessibility and browsers", "30+ browser and WCAG issues fixed, ticket resolution about 10% faster"],
        ],
      },
    },
  ],
  questions: [
    {
      q: "What did you build at AKQA?",
      a: "Features for IWC Schaffhausen's global e-commerce site on AEM: a React and Redux watch-strap configurator, a revamped watch detail page, and an AEM tool that lets content authors generate SEO-friendly URLs. I also worked on the Jenkins CI/CD pipelines and on accessibility fixes.",
    },
    {
      q: "Which result are you proudest of?",
      a: "The strap configurator. I built it in React and Redux from Figma designs, with straps, materials, colors and compatible buckles. Page load went from 11 s to 4 s, measured with Lighthouse, and user engagement rose 18% in the site analytics.",
    },
    {
      q: "How did the strap configurator keep its steps consistent?",
      a: "Each choice goes into one Redux store, so every step reads from the same shared state instead of keeping its own copy. The last step offers only the buckles that are compatible with what the shopper already picked.",
    },
    {
      q: "Who used the SEO URL tool?",
      a: "Content authors, not shoppers. It's an AEM tool in TypeScript and React, backed by REST APIs, that generates SEO-friendly URLs through a two-filter workflow. User engagement rose 13%.",
    },
    {
      q: "How did you keep releases safe?",
      a: "Every change went through Jenkins CI/CD: review, build, tests and deploy. Deployment errors dropped 30% and code coverage rose 20%; the Java on AEM had JUnit tests.",
    },
    {
      q: "What accessibility work did you do?",
      a: "I fixed more than 30 browser and accessibility issues against WCAG 2.1, so the site worked across browsers and with assistive technology. Ticket resolution got about 10% faster.",
    },
    {
      q: "How did you grow there?",
      a: "I was promoted from Associate to Software Engineer, and the IWC project received AKQA's Q3 award.",
    },
  ],
  terms: [
    { term: "AEM", def: "Adobe Experience Manager, a content management system where pages are built from components." },
    { term: "HTL", def: "AEM's templating language for component markup." },
    { term: "Dynamic Media", def: "AEM's image and asset delivery." },
    { term: "dataLayer", def: "A page-level object that sends events to Google Tag Manager for analytics." },
    { term: "Lighthouse", def: "Google's tool for measuring page load and other page-quality scores." },
  ],
};

export default story;
