import Image from "next/image";
import Link from "next/link";
import { community, education, publications } from "../../data/profile";
import { storyHref } from "../../data/stories";
import { ArrowRight, ArrowUpRight } from "./icons";
import WatchLink from "./WatchLink";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 lg:py-32">
      <div className="wrap">
        <h2 id="education-title" className="h2 max-w-[16ch]">
          Education and research
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 lg:col-span-7">
            {education.map((e) => (
              <article key={e.school} className="card p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-inset ring-black/5">
                    <Image src={e.logo} alt={`${e.school} logo`} fill sizes="56px" className="object-contain p-1.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-[20px] font-semibold leading-tight">{e.school}</h3>
                      <p className="font-mono text-[13px] text-muted">{e.dates}</p>
                    </div>
                    <p className="mt-1.5 text-[16px] text-ink/80">
                      {e.degree}
                      <span className="mx-2 text-line/30">·</span>
                      <span className="font-semibold text-ink">{e.grade}</span>
                    </p>
                    <p className="mt-1 text-[15px] text-muted">{e.place}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {e.courses.map((c) => (
                    <span key={c} className="chip">
                      {c}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5">
            <h3 className="eyebrow">Publications</h3>
            <ul className="mt-4 border-t border-line/15">
              {publications.map((p) => (
                <li key={p.href} className="group relative border-b border-line/15 py-5">
                  <Link
                    href={storyHref(p.story)}
                    className="block text-[17px] font-semibold leading-snug after:absolute after:inset-0 group-hover:text-accent"
                  >
                    {p.title}
                  </Link>
                  <span className="mt-1.5 block font-mono text-[13px] text-muted">
                    Co-author · {p.venue} · {p.date}
                  </span>
                  <span className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent" aria-hidden="true">
                      Deep dive
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link relative z-10 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-muted hover:text-ink"
                    >
                      Read on IEEE Xplore
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <WatchLink slug={p.story} className="text-[14px]" />
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-12">Leadership and community</h3>
            <ul className="mt-4 space-y-3">
              {community.map((c) => (
                <li key={c.text} className="relative pl-5 text-[16px] leading-[1.6] text-ink/80">
                  <span className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {c.text}
                  {c.story && (
                    <>
                      {" "}
                      <Link href={storyHref(c.story)} className="link font-semibold text-accent">
                        Read the PepperUni deep dive
                      </Link>{" "}
                      <WatchLink slug={c.story} label="Watch the walkthrough" compact className="ml-1" />
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
