import Link from "next/link";
import SiteNav from "../components/site/SiteNav";
import Contact from "../components/site/Contact";
import { groups, readMinutes, stories, storyHref } from "../data/stories";
import { ArrowRight } from "../components/site/icons";

export const metadata = {
  title: "Deep dives · Chaman Kumar",
  description:
    "The full story behind each role, project, app and paper: the problem, how it was built, the trade-offs, the numbers and the questions it raises.",
};

export default function StoriesIndex() {
  return (
    <>
      <SiteNav onHome={false} />
      <main id="main" className="wrap pb-24">
        <header className="pb-12 pt-10 sm:pt-16">
          <p className="font-mono text-[13px] text-muted">{stories.length} deep dives</p>
          <h1 className="mt-3 max-w-[18ch] font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[60px]">
            Deep dives into my work
          </h1>
          <p className="mt-5 max-w-[60ch] text-[18px] leading-[1.6] text-ink/75 sm:text-[20px]">
            The full story behind each role, project, app and paper: the problem, how I built it, the trade-offs, the
            numbers, and the questions it tends to raise.
          </p>
        </header>

        <div className="space-y-16">
          {groups.map((g) => {
            const items = stories.filter((s) => s.kind === g.id);
            if (!items.length) return null;
            return (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
                <div className="flex items-baseline justify-between gap-4 border-b border-line/15 pb-4">
                  <h2 id={`${g.id}-title`} className="font-display text-[26px] font-semibold tracking-[-0.02em] sm:text-[32px]">
                    {g.title}
                  </h2>
                  <span className="font-mono text-[13px] text-muted">{items.length}</span>
                </div>
                <ul>
                  {items.map((s) => (
                    <li key={s.slug} className="border-b border-line/15">
                      <Link
                        href={storyHref(s.slug)}
                        className="group grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-8"
                      >
                        <span className="text-[19px] font-semibold leading-snug transition-colors group-hover:text-accent sm:col-span-4">
                          {s.title}
                        </span>
                        <span className="text-[16px] leading-[1.6] text-ink/75 sm:col-span-6">{s.summary}</span>
                        <span className="inline-flex items-center gap-2 font-mono text-[13px] text-muted sm:col-span-2 sm:justify-end">
                          {s.type === "data" ? `${readMinutes(s.data)} min` : s.period || "Read"}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>
      <Contact />
    </>
  );
}
