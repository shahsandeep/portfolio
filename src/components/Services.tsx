import { services } from "@/data/site";
import { Section, SectionHeading } from "./SectionHeading";

export default function Services() {
  return (
    <Section className="border-t border-white/8">
      <div className="container-x">
        <SectionHeading
          index="05"
          label="How I can help"
          title={
            <>
              Bring me the problem,{" "}
              <span className="serif-accent text-accent">not the spec</span>.
            </>
          }
          intro="A new app, an existing one that's drifted, a backend that needs writing, an AI feature that needs to work on real data — I'm happy to take it on as a contractor or join a team full-time."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20">
          {services.map((s, i) => (
            <div
              key={s.n}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="card-surface group relative flex flex-col rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/16 sm:p-8"
            >
              <span className="font-mono text-[0.66rem] tracking-[0.18em] text-accent">
                {s.n}
              </span>
              <h3 className="mt-6 text-xl leading-tight tracking-[-0.025em]">
                {s.title}
              </h3>
              <p className="mt-3.5 text-[0.93rem] leading-relaxed text-mute text-pretty">
                {s.body}
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-7">
                {s.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-white/8 px-2.5 py-1 font-mono text-[0.64rem] text-faint"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
