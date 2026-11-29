import { person } from "../../data/profile";
import { ArrowUpRight, Download, GitHubMark, LinkedInMark, Mail } from "./icons";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-[#29251e] text-[#f4efe5] dark:bg-[#120f0c]">
      <div className="wrap pb-10 pt-24 lg:pt-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-[13px] text-[#f4efe5]/60">{person.availability}</p>
            <h2
              id="contact-title"
              className="mt-5 font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[60px] lg:text-[76px]"
            >
              Contact me about new-grad engineering roles.
            </h2>
            <p className="mt-6 max-w-[52ch] text-[18px] leading-[1.6] text-[#f4efe5]/75">
              Backend, full-stack, platform, data or ML engineering, anywhere in the US. Email reaches me fastest.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <a
              href={`mailto:${person.email}`}
              className="btn h-12 bg-[#f4efe5] px-6 text-base text-[#29251e] hover:bg-[#e2b25c] lg:w-56"
            >
              <Mail />
              Email me
            </a>
            <a
              href={person.resume}
              target="_blank"
              rel="noopener"
              className="btn h-12 px-6 text-base text-[#f4efe5] ring-1 ring-inset ring-[#f4efe5]/25 hover:bg-[#f4efe5]/10 lg:w-56"
            >
              <Download />
              Download résumé
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-card bg-[#f4efe5]/10 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${person.email}`}
            className="group flex items-center justify-between gap-3 bg-[#29251e] px-5 py-5 transition-colors hover:bg-[#35312a] dark:bg-[#120f0c] dark:hover:bg-[#1f1b16]"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[#f4efe5]/60" />
              <span className="truncate text-[15px]">{person.email}</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#f4efe5]/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 bg-[#29251e] px-5 py-5 transition-colors hover:bg-[#35312a] dark:bg-[#120f0c] dark:hover:bg-[#1f1b16]"
          >
            <span className="flex items-center gap-3">
              <LinkedInMark className="h-5 w-5 text-[#f4efe5]/60" />
              <span className="text-[15px]">linkedin.com/in/chamankumar5</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#f4efe5]/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={person.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 bg-[#29251e] px-5 py-5 transition-colors hover:bg-[#35312a] dark:bg-[#120f0c] dark:hover:bg-[#1f1b16]"
          >
            <span className="flex items-center gap-3">
              <GitHubMark className="h-5 w-5 text-[#f4efe5]/60" />
              <span className="text-[15px]">github.com/byteKumar</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#f4efe5]/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={person.apps}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 bg-[#29251e] px-5 py-5 transition-colors hover:bg-[#35312a] dark:bg-[#120f0c] dark:hover:bg-[#1f1b16]"
          >
            <span className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/apps/eyeline-icon.png" alt="" width={20} height={20} className="h-5 w-5 rounded-[5px]" />
              <span className="text-[15px]">bytekumar.com, my apps</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#f4efe5]/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-[#f4efe5]/10 pt-6 text-[13px] text-[#f4efe5]/50 sm:flex-row sm:justify-between">
          <p>
            © {year} {person.name}. Built with Next.js and Tailwind CSS.
          </p>
          <p>Product names and logos are trademarks of their owners.</p>
        </div>
      </div>
    </footer>
  );
}
