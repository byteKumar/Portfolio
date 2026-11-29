import QuestionList from "./QuestionList";

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function Section({ section }) {
  const id = slugify(section.title);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line/15 pt-10">
      <h2 id={`${id}-title`} className="font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] sm:text-[30px]">
        {section.title}
      </h2>

      {section.paragraphs?.map((p, i) => (
        <p key={i} className="mt-5 max-w-[68ch] text-[17px] leading-[1.75] text-ink/85">
          {p}
        </p>
      ))}

      {section.steps?.length > 0 && (
        <ol className="mt-6 space-y-4">
          {section.steps.map((s, i) => (
            <li key={i} className="flex gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-mono text-[13px] text-bg">
                {i + 1}
              </span>
              <span className="pt-1 text-[17px] leading-[1.7] text-ink/85">{s}</span>
            </li>
          ))}
        </ol>
      )}

      {section.bullets?.length > 0 && (
        <ul className="mt-5 space-y-3">
          {section.bullets.map((b, i) => (
            <li key={i} className="relative max-w-[68ch] pl-5 text-[17px] leading-[1.7] text-ink/85">
              <span className="absolute left-0 top-[0.72em] h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
      )}

      {section.items?.length > 0 && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {section.items.map((it, i) => (
            <div key={i} className="card p-5 sm:p-6">
              <h3 className="text-[17px] font-semibold leading-snug">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.65] text-ink/75">{it.body}</p>
            </div>
          ))}
        </div>
      )}

      {section.table && (
        <div className="mt-6 overflow-x-auto rounded-card ring-1 ring-inset ring-line/10">
          <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
            <thead className="bg-surface">
              <tr>
                {section.table.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-mono text-[12px] font-medium text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, i) => (
                <tr key={i} className="border-t border-line/10 bg-card">
                  {row.map((cell, j) => (
                    <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "font-medium" : "text-ink/80"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function StoryArticle({ story }) {
  const toc = [
    ...story.sections.map((s) => ({ id: slugify(s.title), label: s.title })),
    story.code?.length ? { id: "code", label: "Code" } : null,
    story.questions?.length ? { id: "questions", label: "Questions and answers" } : null,
    story.terms?.length ? { id: "terms", label: "Terms to know" } : null,
  ].filter(Boolean);

  return (
    <>
      {/* The revision card: what to say first, and the numbers to remember. */}
      <div className="overflow-hidden rounded-[22px] bg-[#29251e] text-[#f4efe5] dark:bg-[#120f0c]">
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-[13px] text-[#f4efe5]/60">The 30-second version</p>
            <p className="mt-4 text-[19px] leading-[1.65] sm:text-[21px]">{story.pitch}</p>
          </div>
          {story.numbers?.length > 0 && (
            <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-card bg-[#f4efe5]/10 lg:col-span-5">
              {story.numbers.map((n) => (
                <div key={n.label} className="bg-[#29251e] p-4 dark:bg-[#120f0c] sm:p-5">
                  <dt className="sr-only">{n.label}</dt>
                  <dd>
                    <span className="block font-display text-[26px] font-semibold leading-none tracking-[-0.03em] tabular-nums sm:text-[30px]">
                      {n.value}
                    </span>
                    <span className="mt-2 block text-[13px] leading-snug text-[#f4efe5]/65">{n.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-[13px] text-muted">On this page</p>
            <ul className="mt-4 space-y-1 border-l border-line/15">
              {toc.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[14px] text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="min-w-0 space-y-14 lg:col-span-9">
          {story.sections.map((s) => (
            <Section key={s.title} section={s} />
          ))}

          {story.code?.length > 0 && (
            <section id="code" aria-labelledby="code-title" className="scroll-mt-28 border-t border-line/15 pt-10">
              <h2 id="code-title" className="font-display text-[26px] font-semibold tracking-[-0.02em] sm:text-[30px]">
                Code
              </h2>
              <div className="mt-6 space-y-6">
                {story.code.map((c) => (
                  <figure key={c.title} className="overflow-hidden rounded-card bg-[#1c1915] ring-1 ring-inset ring-black/10">
                    <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 px-5 py-3">
                      <span className="text-[14px] font-semibold text-[#f4efe5]">{c.title}</span>
                      {c.file && <span className="font-mono text-[12px] text-[#f4efe5]/50">{c.file}</span>}
                    </figcaption>
                    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-[#f4efe5]/90">
                      <code>{c.source}</code>
                    </pre>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <QuestionList questions={story.questions} />

          {story.terms?.length > 0 && (
            <section id="terms" aria-labelledby="terms-title" className="scroll-mt-28 border-t border-line/15 pt-10">
              <h2 id="terms-title" className="font-display text-[26px] font-semibold tracking-[-0.02em] sm:text-[30px]">
                Terms to know
              </h2>
              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {story.terms.map((t) => (
                  <div key={t.term}>
                    <dt className="font-mono text-[14px] font-medium text-accent">{t.term}</dt>
                    <dd className="mt-1 text-[15px] leading-[1.6] text-ink/80">{t.def}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
