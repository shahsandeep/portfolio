import { aiBand, alsoWorkingWith, stack } from "@/data/site";
import { Section, SectionHeading } from "./SectionHeading";

export default function Stack() {
  return (
    <Section id="stack" className="border-t border-white/8">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Stack"
          align="wide"
          title={
            <>
              I&apos;d rather fit the tool to the problem than{" "}
              <span className="serif-accent text-accent">the other way round</span>
              .
            </>
          }
          intro="Mobile is where I've shipped the most, but the work has never stopped there — services in four ecosystems, web apps in three frameworks, and AI features that have to hold up in production."
        />

        {/* AI band */}
        <div
          data-reveal
          className="relative mt-14 overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/8 via-white/[0.02] to-transparent p-7 sm:p-10 lg:mt-20"
        >
          <div
            className="pointer-events-none absolute -top-28 -right-20 size-72 rounded-full bg-accent/20 blur-3xl"
            aria-hidden
          />
          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14">
            <div>
              <span className="eyebrow text-accent/80">Focus area</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] leading-tight tracking-[-0.025em] text-balance">
                {aiBand.title}
              </h3>
              <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-faint text-pretty">
                Already shipped: AI-assisted affirmations and guided content in
                Quellr, live on both stores.
              </p>
            </div>
            <div>
              <p className="leading-relaxed text-mute text-pretty">
                {aiBand.body}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {aiBand.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-accent/20 bg-accent/8 px-3 py-1.5 text-[0.85rem] text-accent-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tier 1 */}
        <div data-reveal className="mt-16 flex items-center gap-4">
          <span className="eyebrow">Shipped in production</span>
          <span className="h-px flex-1 bg-white/8" />
        </div>

        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2">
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

        {/* Tier 2 */}
        <div data-reveal className="mt-14">
          <div className="flex items-center gap-4">
            <span className="eyebrow">Also working with</span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <p className="mt-5 max-w-2xl text-[0.92rem] leading-relaxed text-faint text-pretty">
            {alsoWorkingWith.note}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {alsoWorkingWith.items.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-white/6 px-3 py-1.5 text-[0.85rem] text-mute transition-colors hover:border-white/16 hover:text-chalk/90"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
