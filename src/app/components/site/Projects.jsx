import Link from "next/link";
import { earlierProjects, person, projects } from "../../data/profile";
import { storyHref } from "../../data/stories";
import { ArrowRight, ArrowUpRight, GitHubMark } from "./icons";
import WatchLink from "./WatchLink";

function StackItem({ item }) {
  return (
    <span className="chip">
      {item.icon && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.icon}
          alt=""
          width={14}
          height={14}
          className={`h-3.5 w-3.5 object-contain ${item.ink ? "dark:invert" : ""}`}
        />
      )}
      {item.name}
    </span>
  );
}

function ProjectCard({ project }) {
  // The whole card opens the deep dive (stretched link on the title); the GitHub link sits above it.
  return (
    <article className="card-link group relative flex flex-col p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[13px] text-muted">{project.area}</span>
        <a
          href={`${person.github}/${project.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} on GitHub`}
          className="relative z-10 -m-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
        >
          <GitHubMark className="h-4 w-4" />
          Code
        </a>
      </div>

      <p className="mt-6 font-display text-[40px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-ink sm:text-[44px]">
        {project.metric}
      </p>
      <p className="mt-3 text-[15px] leading-snug text-muted">{project.metricLabel}</p>

      <div className="mt-7 border-t border-line/10 pt-6">
        <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em]">
          <Link href={storyHref(project.repo)} className="after:absolute after:inset-0 after:rounded-card">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-[15px] leading-[1.6] text-ink/75">{project.body}</p>
      </div>

      <div className="flex flex-wrap gap-2 pt-6">
        {project.stack.map((s) => (
          <StackItem key={s.name} item={s} />
        ))}
      </div>

      <p className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-semibold text-accent" aria-hidden="true">
        Read the deep dive
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </p>
      <WatchLink slug={project.repo} className="-mb-2 text-[15px]" />
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-surface py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="projects-title" className="h2 lg:col-span-5">
            Projects with measured results
          </h2>
          <p className="lead lg:col-span-6 lg:col-start-7 lg:pt-3">
            Each number is measured and written up in the repo&rsquo;s RESULTS.md, and every repo runs its tests in
            GitHub Actions.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.repo} project={p} />
          ))}

          <a
            href={person.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-card bg-ink p-6 text-bg transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgb(41_37_30/0.6)] sm:p-7"
          >
            <GitHubMark className="h-9 w-9" />
            <div className="mt-10">
              <p className="font-display text-[28px] font-semibold leading-tight tracking-[-0.02em]">
                Every repo, with its code and test runs
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-bg/80 transition-colors group-hover:text-bg">
                See all repos on GitHub
                <ArrowUpRight />
              </p>
            </div>
          </a>
        </div>

        <div className="mt-20">
          <h3 className="font-display text-[24px] font-medium tracking-[-0.02em] sm:text-[28px]">Earlier projects</h3>
          <ul className="mt-6 grid border-t border-line/15 sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-8">
            {earlierProjects.map((p) => (
              <li key={p.name} className="group relative border-b border-line/15 py-5">
                <span className="flex items-center justify-between gap-3">
                  <Link
                    href={storyHref(p.story)}
                    className="text-[17px] font-semibold after:absolute after:inset-0 group-hover:text-accent"
                  >
                    {p.name}
                  </Link>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} on GitHub`}
                    className="relative z-10 -my-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
                  >
                    <GitHubMark className="h-4 w-4" />
                  </a>
                </span>
                <span className="mt-1 block text-[15px] leading-[1.55] text-muted">{p.body}</span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent" aria-hidden="true">
                  Deep dive
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
                <WatchLink slug={p.story} label="Watch" compact className="ml-5 text-[14px]" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
