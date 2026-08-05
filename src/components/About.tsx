import Image from "next/image";
import { about, education } from "@/data/site";
import { Section, SectionHeading } from "./SectionHeading";
import { ArrowUpRight } from "./icons";

export default function About() {
  return (
    <Section id="about">
      <div className="container-x">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              I like the part where it{" "}
              <span className="serif-accent text-accent">goes live</span>.
            </>
          }
        />

        <div className="mt-14 grid items-start gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20">
          <div data-reveal className="space-y-6">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-[1.15rem] leading-relaxed text-chalk/90 sm:text-[1.25rem] text-pretty"
                    : "leading-relaxed text-mute text-pretty"
                }
              >
                {p}
              </p>
            ))}

            <dl className="hairline mt-10 grid gap-px bg-white/8 pt-px sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.k} className="bg-ink-950 py-5 pr-6">
                  <dt className="eyebrow">{f.k}</dt>
                  <dd className="mt-2 text-[0.95rem] text-chalk/90">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            data-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            className="lg:sticky lg:top-28 lg:self-start lg:pt-2"
          >
            <div className="relative">
              <div
                className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/18 via-transparent to-transparent blur-2xl"
                aria-hidden
              />
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-ink-850">
                <Image
                  src="/sandeep.jpg"
                  alt="Sandeep Shah"
                  width={640}
                  height={640}
                  sizes="(min-width: 1024px) 26rem, 90vw"
                  className="aspect-square w-full object-cover object-center"
                  priority={false}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[0.66rem] tracking-[0.16em] text-mute uppercase">
                    Dehradun · Uttarakhand
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div data-reveal className="mt-16 lg:mt-20">
          <div className="flex items-center gap-4">
            <span className="eyebrow">Education & training</span>
            <span className="h-px flex-1 bg-white/8" />
          </div>

          <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-3">
            {education.map((e) => (
              <li
                key={e.title}
                className="flex flex-col bg-ink-950 p-6 sm:p-7"
              >
                <span className="font-mono text-[0.66rem] tracking-[0.1em] text-faint">
                  {e.period}
                </span>
                <p className="mt-4 text-[1.02rem] tracking-[-0.01em] text-chalk/90">
                  {e.title}
                </p>
                <p className="mt-1.5 text-[0.87rem] text-mute">{e.org}</p>
                {e.href ? (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group mt-auto inline-flex w-fit items-center gap-1 pt-5 text-[0.8rem] text-accent"
                  >
                    {e.hrefLabel}
                    <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
