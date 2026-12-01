import Image from "next/image";
import Link from "next/link";
import { experience } from "../../data/profile";
import { ArrowRight, ArrowUpRight } from "./icons";
import WatchLink from "./WatchLink";
import { slugFromStoryHref } from "../../data/animations";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="experience-title" className="h2 lg:col-span-5">
            Work experience
          </h2>
          <p className="lead lg:col-span-6 lg:col-start-7 lg:pt-3">
            Two years full-time at AKQA, then a co-op at Hydrow and an internship on Amazon Redshift. The work runs from
            database internals to backend APIs and frontend performance.
          </p>
        </div>

        <ol className="mt-14 border-t border-line/15">
          {experience.map((job) => (
            <li key={job.id} className="grid gap-6 border-b border-line/15 py-10 lg:grid-cols-12 lg:gap-8">
              <div className="flex items-start gap-4 lg:col-span-4">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-inset ring-black/5">
                  <Image
                    src={job.logo}
                    alt={`${job.company} logo`}
                    fill
                    sizes="56px"
                    className={job.logoFit === "cover" ? "object-cover" : "object-contain p-2"}
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-[18px] font-semibold leading-tight">{job.company}</p>
                  <p className="mt-1 text-[15px] text-muted">{job.team}</p>
                  <p className="mt-3 font-mono text-[13px] text-muted">
                    {job.dates}
                    <span className="mx-2 text-line/30">/</span>
                    {job.place}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <h3 className="font-display text-[24px] font-medium leading-tight tracking-[-0.02em] sm:text-[28px]">
                  {job.role}
                </h3>
                <ul className="mt-5 space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="relative pl-5 text-[16px] leading-[1.65] text-ink/80 sm:text-[17px]">
                      <span className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {job.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>

                {(job.story || job.links) && (
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                    {job.story && (
                      <Link
                        href={job.story.href}
                        className="link inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-accent"
                      >
                        {job.story.label}
                        <ArrowRight />
                      </Link>
                    )}
                    {job.story && <WatchLink slug={slugFromStoryHref(job.story.href)} className="text-[15px]" />}
                    {job.links?.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-accent"
                      >
                        {l.label}
                        <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
