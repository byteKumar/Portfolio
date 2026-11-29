import { certifications, skills } from "../../data/profile";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-surface py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="skills-title" className="h2 lg:col-span-5">
            Languages and tools
          </h2>
          <p className="lead lg:col-span-6 lg:col-start-7 lg:pt-3">
            What I have shipped with at work or in the projects above, grouped by where it sits in a system.
          </p>
        </div>

        <dl className="mt-14 border-t border-line/15">
          {skills.map((g) => (
            <div key={g.group} className="grid gap-4 border-b border-line/15 py-7 lg:grid-cols-12 lg:gap-8">
              <dt className="text-[17px] font-semibold lg:col-span-3 lg:pt-1.5">{g.group}</dt>
              <dd className="flex flex-wrap gap-2.5 lg:col-span-9">
                {g.items.map((s) => (
                  <span
                    key={s.name}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-card px-4 text-[15px] font-medium ring-1 ring-inset ring-line/10"
                  >
                    {s.icon && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={s.icon}
                        alt=""
                        width={18}
                        height={18}
                        className={`h-[18px] w-[18px] object-contain ${s.ink ? "dark:invert" : ""}`}
                      />
                    )}
                    {s.name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
          <div className="grid gap-4 border-b border-line/15 py-7 lg:grid-cols-12 lg:gap-8">
            <dt className="text-[17px] font-semibold lg:col-span-3 lg:pt-1.5">Certifications</dt>
            <dd className="flex flex-wrap gap-2.5 lg:col-span-9">
              {certifications.map((c) => (
                <span
                  key={c}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-card px-4 text-[15px] font-medium ring-1 ring-inset ring-line/10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/aws.svg" alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain dark:invert" />
                  {c}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
