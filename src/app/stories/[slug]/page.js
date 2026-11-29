import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "../../components/site/SiteNav";
import Contact from "../../components/site/Contact";
import StoryHeader from "../../components/stories/StoryHeader";
import StoryArticle from "../../components/stories/StoryArticle";
import WorkStory from "../../components/stories/WorkStory";
import QuestionList from "../../components/stories/QuestionList";
import { legacyStories } from "../../components/stories/legacy";
import { readMinutes, stories, storyBySlug, storyHref } from "../../data/stories";
import { ArrowLeft, ArrowRight } from "../../components/site/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = storyBySlug[params.slug];
  if (!s) return {};
  const title = `${s.title} · Chaman Kumar`;
  return { title, description: s.summary, openGraph: { title, description: s.summary } };
}

export default function StoryPage({ params }) {
  const story = storyBySlug[params.slug];
  if (!story) notFound();

  const i = stories.indexOf(story);
  const prev = stories[i - 1];
  const next = stories[i + 1];
  const Legacy = story.type === "legacy" ? legacyStories[story.component] : null;
  const data = story.type === "data" ? story.data : null;

  return (
    <>
      <SiteNav onHome={false} />
      <main id="main" className="wrap pb-24">
        <StoryHeader
          story={story}
          minutes={data ? readMinutes(data) : null}
          role={data?.role}
          stack={data?.stack}
        />

        {data && <StoryArticle story={data} />}
        {story.type === "component" && (
          <>
            <WorkStory component={story.component} title={story.title} />
            <div className="mt-14 max-w-[960px]">
              <QuestionList questions={story.questions} />
            </div>
          </>
        )}
        {Legacy && (
          <div className="legacy-story max-w-[960px]">
            <Legacy />
          </div>
        )}

        <nav aria-label="More deep dives" className="mt-20 grid gap-4 border-t border-line/15 pt-10 sm:grid-cols-2">
          {prev ? (
            <Link href={storyHref(prev.slug)} className="card-link group p-5 sm:p-6">
              <span className="inline-flex items-center gap-2 font-mono text-[13px] text-muted">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous
              </span>
              <span className="mt-2 block text-[17px] font-semibold leading-snug group-hover:text-accent">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={storyHref(next.slug)} className="card-link group p-5 text-right sm:p-6">
              <span className="inline-flex items-center gap-2 font-mono text-[13px] text-muted">
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-2 block text-[17px] font-semibold leading-snug group-hover:text-accent">{next.title}</span>
            </Link>
          )}
        </nav>
      </main>
      <Contact />
    </>
  );
}
