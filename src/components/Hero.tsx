import { hero, profile } from "@/data/site";
import { ArrowDown, ArrowUpRight, GitHubIcon, LinkedInIcon } from "./icons";

const marqueeItems = [
  "Flutter",
  "Dart",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  ".NET",
  "Django",
  "Angular",
  "LLM APIs",
  "RAG",
  "MongoDB",
  "PostgreSQL",
  "Firebase",
  "AWS",
  "Docker",
  "WebRTC",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="glow-top" aria-hidden />
      <div className="grid-lines" aria-hidden />

      <div className="container-x relative">
        <div
          data-reveal
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5"
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-1.5 animate-ping rounded-full bg-emerald-400/70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[0.62rem] tracking-[0.14em] text-mute uppercase sm:text-[0.66rem]">
            <span className="sm:hidden">{hero.eyebrowShort}</span>
            <span className="hidden sm:inline">{hero.eyebrow}</span>
          </span>
        </div>

        <h1
          data-reveal
          style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          className="mt-8 max-w-5xl text-[length:var(--text-display)] leading-[0.94] font-medium tracking-[-0.045em] text-balance"
        >
          {hero.headlinePre}{" "}
          <span className="serif-accent -mr-2 bg-gradient-to-br from-accent-soft via-accent to-accent-deep bg-clip-text pr-2 text-transparent">
            {hero.headlineAccent}
          </span>
          {hero.headlinePost}
        </h1>

        <div className="mt-10 flex flex-col gap-10">
          <p
            data-reveal
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="max-w-2xl text-[1.05rem] leading-relaxed text-mute sm:text-[1.15rem] text-pretty"
          >
            {hero.sub}
          </p>

          <div
            data-reveal
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-chalk px-6 py-3.5 text-sm font-medium text-ink-950 transition-transform duration-300 hover:-translate-y-0.5"
            >
              See the work
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full border border-white/14 px-6 py-3.5 text-sm text-chalk transition-colors duration-300 hover:border-accent/50 hover:bg-accent/8"
            >
              Get in touch
              <ArrowUpRight className="size-4 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </a>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: profile.github, Icon: GitHubIcon, label: "GitHub" },
                {
                  href: profile.linkedin,
                  Icon: LinkedInIcon,
                  label: "LinkedIn",
                },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-white/10 text-mute transition-colors hover:border-white/25 hover:text-chalk"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* stats */}
        <dl
          data-reveal
          style={{ "--reveal-delay": "320ms" } as React.CSSProperties}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:mt-20 lg:grid-cols-4"
        >
          {hero.stats.map((s) => (
            <div key={s.label} className="bg-ink-950 px-5 py-6 sm:px-7 sm:py-8">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
                  {s.value}
                </span>
                <span className="mt-2 block text-[0.8rem] leading-snug text-faint">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-white/8 py-4 sm:mt-24">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent"
          aria-hidden
        />
        <div className="marquee-track flex w-max items-center" aria-hidden>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-8 px-5 font-mono text-[0.72rem] tracking-[0.18em] text-faint uppercase"
            >
              {item}
              <span className="size-1 rounded-full bg-accent/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
