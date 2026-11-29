import "./globals.css";
import localFont from "next/font/local";

// Fonts come from npm (@fontsource) and are bundled at build time, so a build never
// depends on reaching Google Fonts (a Google Fonts timeout once failed a Vercel deploy).
const urbanist = localFont({
  src: "../../node_modules/@fontsource-variable/urbanist/files/urbanist-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-text",
  display: "swap",
});

const dmMono = localFont({
  src: [
    { path: "../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-mono",
  display: "swap",
});

const title = "Chaman Kumar, software engineer";
const description =
  "Backend and full-stack software engineer. MS in Computer Science at Northeastern, graduating December 2026. Previously Amazon Redshift, Hydrow and AKQA.";

export const metadata = {
  metadataBase: new URL("https://chamankumar.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://chamankumar.vercel.app",
    siteName: "Chaman Kumar",
    images: [{ url: "/profile.jpeg", width: 1254, height: 1254, alt: "Chaman Kumar" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/profile.jpeg"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efe5" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1915" },
  ],
};

// Runs before paint so the saved (or system) theme never flashes.
const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${urbanist.variable} ${dmMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className="bg-bg text-ink antialiased"
        style={{ "--font-display": "var(--font-text)" }}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
