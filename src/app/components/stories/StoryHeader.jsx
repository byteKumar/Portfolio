import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GitHubMark, PlayCircle } from "../site/icons";
import { animationHref } from "../../data/animations";

const kindLabel = {
  work: "Work experience",
  project: "Project",
  app: "App",
  earlier: "Earlier project",
  research: "Research paper",
};

export default function StoryHeader({ story, minutes, role, stack }) {
  const meta = [kindLabel[story.kind], story.period, role, minutes && `${minutes} min read`].filter(Boolean);
  const watch = animationHref(story.slug);

  return (
    <header className="pb-10 pt-6 sm:pt-10">
      <Link
        href="/stories"
        className="link inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-muted hover:text-ink"
      >
        <ArrowLeft />
        All deep dives
      </Link>

      <p className="mt-6 font-mono text-[13px] text-muted">
        {meta.map((m, i) => (
          <span key={m}>
            {i > 0 && <span className="mx-2 text-line/30">/</span>}
            {m}
          </span>
        ))}
      </p>
      <h1 className="mt-3 max-w-[22ch] font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[52px] lg:text-[60px]">
        {story.title}
      </h1>
      {story.summary && (
        <p className="mt-5 max-w-[60ch] text-[18px] leading-[1.6] text-ink/75 sm:text-[20px]">{story.summary}</p>
      )}

      {watch && (
        <div className="mt-7">
          <a href={watch} className="btn-primary">
            <PlayCircle className="h-4 w-4" />
            Watch the animated walkthrough
          </a>
        </div>
      )}

      {(story.links?.length > 0 || stack?.length > 0) && (
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {story.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary min-h-[40px] px-4 text-[14px]"
            >
              {l.label === "GitHub" ? <GitHubMark /> : null}
              {l.label === "GitHub" ? "See the code" : l.label === "Live site" ? "Open the live site" : `Read on ${l.label}`}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
          {stack?.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}
