import { stack } from "@/data/site";
import { Section, SectionHeading } from "./SectionHeading";

export default function Stack() {
  return (
    <Section id="stack" className="border-t border-white/8">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Stack"
          title={
            <>
              Tools I reach for{" "}
              <span className="serif-accent text-accent">without thinking</span>.
            </>
          }
          intro="Grouped by what I actually use them for, roughly in order of how often I open them."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:mt-20">
          {stack.map((group, i) => (
            <div
              key={group.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              className="bg-ink-950 p-7 sm:p-9"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg tracking-[-0.02em]">{group.title}</h3>
                <span className="font-mono text-[0.62rem] text-faint">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-1.5 text-[0.85rem] text-faint">{group.note}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[0.85rem] text-chalk/85 transition-colors hover:border-accent/40 hover:text-chalk"
                  >
                    {item}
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
