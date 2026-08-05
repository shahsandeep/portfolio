import { experience } from "@/data/site";
import { Section, SectionHeading } from "./SectionHeading";

export default function Experience() {
  return (
    <Section id="work" className="border-t border-white/8">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Experience"
          title={
            <>
              Four years, three chairs,{" "}
              <span className="serif-accent text-accent">one habit</span>: get it
              released.
            </>
          }
        />

        <ol className="mt-14 lg:mt-20">
          {experience.map((job, i) => (
            <li
              key={job.company}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="group grid gap-6 border-t border-white/8 py-10 first:border-t-0 first:pt-0 sm:py-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12"
            >
              <div className="lg:pt-1">
                <p className="font-mono text-[0.72rem] tracking-[0.1em] text-faint">
                  {job.from} — {job.to}
                </p>
                {job.current ? (
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/8 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.14em] text-emerald-300 uppercase">
                    <span className="size-1 rounded-full bg-emerald-400" />
                    Current
                  </span>
                ) : null}
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] leading-tight tracking-[-0.025em]">
                  {job.role}
                </h3>
                <p className="mt-1.5 text-[0.95rem] text-mute">
                  <span className="text-accent">{job.company}</span>
                  <span className="text-faint"> · {job.place}</span>
                </p>

                <p className="mt-5 max-w-2xl leading-relaxed text-chalk/80 text-pretty">
                  {job.summary}
                </p>

                <ul className="mt-6 max-w-2xl space-y-3">
                  {job.points.map((p) => (
                    <li
                      key={p}
                      className="relative pl-5 text-[0.95rem] leading-relaxed text-mute text-pretty"
                    >
                      <span
                        className="absolute top-2.5 left-0 size-1 rounded-full bg-accent/60"
                        aria-hidden
                      />
                      {p}
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 font-mono text-[0.68rem] tracking-wide text-mute"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
