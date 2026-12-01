import Image from "next/image";
import Link from "next/link";
import { apps, person } from "../../data/profile";
import { storyHref } from "../../data/stories";
import { ArrowRight, ArrowUpRight } from "./icons";
import WatchLink from "./WatchLink";

export default function Apps() {
  return (
    <section id="apps" aria-labelledby="apps-title" className="py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="apps-title" className="h2 lg:col-span-5">
            Three apps you can use today
          </h2>
          <p className="lead lg:col-span-6 lg:col-start-7 lg:pt-3">
            I design, build and host these myself. All three are free and none needs an account; they live together
            at{" "}
            <a href={person.apps} target="_blank" rel="noopener noreferrer" className="link font-semibold text-ink">
              bytekumar.com
            </a>
            .
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {apps.map((app) => (
            <article key={app.name} className="card-link group relative flex flex-col overflow-hidden">
              <div className="relative aspect-[2/1] overflow-hidden bg-screen">
                <Image
                  src={app.shot}
                  alt={`${app.name} screenshot`}
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className={`zoom ${app.shotFit === "contain" ? "object-contain p-3" : "object-cover object-left-top"}`}
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center gap-3.5">
                  <Image src={app.icon} alt="" width={48} height={48} className="h-12 w-12 rounded-[12px]" />
                  <div>
                    <h3 className="text-[19px] font-semibold leading-tight">
                      <a
                        href={app.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="after:absolute after:inset-0"
                      >
                        {app.name}
                      </a>
                    </h3>
                    <p className="font-mono text-[13px] text-muted">{app.kind}</p>
                  </div>
                </div>
                <p className="mt-4 text-[15px] leading-[1.6] text-ink/75">{app.body}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-6">
                  <span className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-accent" aria-hidden="true">
                    Open {app.name}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  {app.story && (
                    <Link
                      href={storyHref(app.story)}
                      className="link relative z-10 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-ink/75 hover:text-ink"
                    >
                      Read the build story
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                  {app.story && <WatchLink slug={app.story} className="text-[15px]" />}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
