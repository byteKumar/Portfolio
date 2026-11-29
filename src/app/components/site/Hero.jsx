import Image from "next/image";
import portrait from "../../../../public/profile.jpeg";
import { experience, person } from "../../data/profile";
import { Download, GitHubMark, LinkedInMark, Mail, MapPin } from "./icons";

const recent = experience.filter((e) => ["amazon", "hydrow", "akqa"].includes(e.id));

const years = (dates) => {
  const [start, end] = dates.match(/\d{4}/g);
  return !end || start === end ? start : `${start}–${end}`;
};

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between pb-8 pt-8 sm:pt-12 lg:pt-10"
    >
      <div className="wrap grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="enter inline-flex items-center gap-2.5 rounded-full bg-card py-1.5 pl-3 pr-4 text-[14px] font-medium text-ink/85 ring-1 ring-inset ring-line/10">
            <span className="live-dot h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {person.availability}
          </p>

          <h1
            id="hero-title"
            className="enter mt-7 font-display text-[48px] font-semibold leading-[1] tracking-[-0.045em] sm:text-[72px] lg:text-[88px]"
            style={{ "--d": "80ms" }}
          >
            {person.name}
            <span className="mt-3 block max-w-[18ch] text-[30px] font-medium leading-[1.08] tracking-[-0.03em] text-muted sm:text-[42px] lg:text-[52px]">
              {person.role}.
            </span>
          </h1>

          <p className="enter mt-7 max-w-[40ch] text-[18px] leading-[1.6] text-ink/80 sm:text-[20px]" style={{ "--d": "160ms" }}>
            {person.summary}
          </p>

          <div className="enter mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ "--d": "240ms" }}>
            <a href={person.resume} target="_blank" rel="noopener" className="btn-primary h-12 px-6 text-base">
              <Download />
              Download résumé
            </a>
            <a href={`mailto:${person.email}`} className="btn-secondary h-12 px-6 text-base">
              <Mail />
              Email me
            </a>
          </div>

          <ul className="enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-muted" style={{ "--d": "320ms" }}>
            <li className="inline-flex items-center gap-2">
              <MapPin />
              {person.location}, open to relocation
            </li>
            <li>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2 py-2 hover:text-ink">
                <LinkedInMark />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={person.github} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2 py-2 hover:text-ink">
                <GitHubMark />
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div className="enter lg:col-span-5" style={{ "--d": "200ms" }}>
          <div className="relative aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-[28px] sm:max-w-[360px] lg:max-w-[420px] bg-surface ring-1 ring-inset ring-line/10 lg:ml-auto">
            <Image
              src={portrait}
              alt="Portrait of Chaman Kumar"
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </div>

      <div className="wrap mt-12 lg:mt-10">
        <ul className="enter grid gap-px overflow-hidden rounded-card bg-line/10 ring-1 ring-inset ring-line/10 sm:grid-cols-3" style={{ "--d": "400ms" }}>
          {recent.map((job) => (
            <li key={job.id} className="flex items-center gap-4 bg-card px-5 py-4">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-inset ring-black/5">
                <Image
                  src={job.logo}
                  alt=""
                  fill
                  sizes="44px"
                  className={job.logoFit === "cover" ? "object-cover" : "object-contain p-1.5"}
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-semibold">{job.company}</span>
                <span className="block truncate text-[14px] text-muted">
                  {job.role.replace("Software Development Engineer", "SDE")}, {years(job.dates)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
