import ExpandAll from "./ExpandAll";

export default function QuestionList({ questions, id = "questions" }) {
  if (!questions?.length) return null;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line/15 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id={`${id}-title`} className="font-display text-[26px] font-semibold tracking-[-0.02em] sm:text-[30px]">
          Questions and answers
        </h2>
        <ExpandAll targetId={`${id}-list`} />
      </div>
      <div
        id={`${id}-list`}
        className="mt-6 divide-y divide-line/10 overflow-hidden rounded-card bg-card ring-1 ring-inset ring-line/10"
      >
        {questions.map((q, i) => (
          <details key={i} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-[16px] font-semibold leading-snug transition-colors hover:bg-ink/[0.03] sm:px-6 [&::-webkit-details-marker]:hidden">
              <span>{q.q}</span>
              <span
                aria-hidden="true"
                className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink/[0.06] text-[15px] leading-none transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="px-5 pb-5 text-[16px] leading-[1.7] text-ink/80 sm:px-6">{q.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
