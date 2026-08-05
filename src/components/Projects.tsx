import { projects, type Project } from "@/data/site";
import { Section, SectionHeading } from "./SectionHeading";
import AppTile from "./AppTile";
import {
  AndroidIcon,
  AppleIcon,
  ArrowUpRight,
  DownloadIcon,
  StarIcon,
} from "./icons";

function Platforms({ list }: { list: Project["platforms"] }) {
  return (
    <span className="flex items-center gap-1.5 text-faint">
      {list.includes("Android") ? (
        <>
          <AndroidIcon className="size-3.5" />
          <span className="sr-only">Android</span>
        </>
      ) : null}
      {list.includes("iOS") ? (
        <>
          <AppleIcon className="size-3.5" />
          <span className="sr-only">iOS</span>
        </>
      ) : null}
    </span>
  );
}

function Metrics({ p, compact = false }: { p: Project; compact?: boolean }) {
  const m = p.metrics;
  if (!m && !p.delisted) return null;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.7rem] tracking-wide ${
        compact ? "" : ""
      }`}
    >
      {m?.rating ? (
        <span className="inline-flex items-center gap-1.5 text-chalk/90">
          <StarIcon className="size-3 text-accent" />
          {m.rating}
          {m.reviews ? (
            <span className="text-faint">({m.reviews})</span>
          ) : null}
        </span>
      ) : null}
      {m?.installs ? (
        <span className="inline-flex items-center gap-1.5 text-chalk/90">
          <DownloadIcon className="size-3 text-mute" />
          {m.installs}
        </span>
      ) : null}
      {p.delisted ? (
        <span className="text-faint">Client project · no longer listed</span>
      ) : null}
    </div>
  );
}

function StoreLinks({ p }: { p: Project }) {
  if (!p.links.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer noopener"
          className="group/link inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-[0.78rem] text-chalk/90 transition-colors hover:border-accent/50 hover:bg-accent/8"
        >
          {l.label}
          <ArrowUpRight className="size-3 text-mute transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-accent" />
        </a>
      ))}
    </div>
  );
}

function FeaturedCard({ p, i }: { p: Project; i: number }) {
  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
      className="card-surface group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/16 sm:p-8"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40"
        style={{ background: p.colors[0] }}
        aria-hidden
      />

      <div className="relative flex items-start justify-between gap-4">
        <AppTile project={p} />
        <div className="flex flex-col items-end gap-2">
          <Platforms list={p.platforms} />
          <span className="font-mono text-[0.66rem] text-faint">{p.year}</span>
        </div>
      </div>

      <div className="relative mt-7">
        <h3 className="text-2xl leading-tight tracking-[-0.03em]">
          {p.name}
          {p.suite ? (
            <span className="text-faint"> {p.suite}</span>
          ) : null}
        </h3>
        <p className="mt-1 font-mono text-[0.66rem] tracking-[0.14em] text-accent uppercase">
          {p.kind}
        </p>
        <p className="mt-4 text-[1.02rem] leading-snug text-chalk/90 text-pretty">
          {p.tagline}
        </p>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-mute text-pretty">
          {p.description}
        </p>
      </div>

      <div className="relative mt-6">
        <p className="text-[0.82rem] leading-relaxed text-faint text-pretty">
          <span className="text-mute">My role — </span>
          {p.role.replace(/^[^—]*—\s*/, "")}
        </p>
      </div>

      <div className="relative mt-auto pt-7">
        <Metrics p={p} />
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.64rem] text-mute"
            >
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <StoreLinks p={p} />
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
      className="group relative border-t border-white/8 py-8 transition-colors first:border-t-0 sm:py-9"
    >
      <div className="grid gap-5 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-start lg:gap-8">
        <AppTile project={p} size="sm" />

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg tracking-[-0.02em]">
              {p.name}
              {p.suite ? <span className="text-faint"> {p.suite}</span> : null}
            </h3>
            <span className="font-mono text-[0.62rem] tracking-[0.14em] text-accent uppercase">
              {p.kind}
            </span>
            <span className="font-mono text-[0.62rem] text-faint">
              {p.year}
            </span>
            <Platforms list={p.platforms} />
          </div>

          <p className="mt-2.5 text-[0.98rem] text-chalk/85 text-pretty">
            {p.tagline}
          </p>
          <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-mute text-pretty">
            {p.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.64rem] text-mute"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 lg:items-end lg:text-right">
          <Metrics p={p} compact />
          <StoreLinks p={p} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" className="border-t border-white/8">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Selected projects"
          align="wide"
          title={
            <>
              Eight apps in production, and the{" "}
              <span className="serif-accent text-accent">receipts</span> to prove
              it.
            </>
          }
          intro="Ratings and install counts below come straight from the store listings. Two older client apps have since been delisted by their owners — they're here because the work was real, not because the link still is."
        />

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3">
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} p={p} i={i} />
          ))}
        </div>

        <div className="mt-20">
          <div data-reveal className="flex items-center gap-4">
            <span className="eyebrow">More work</span>
            <span className="h-px flex-1 bg-white/8" />
            <span className="font-mono text-[0.66rem] text-faint">
              {String(rest.length).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-4">
            {rest.map((p, i) => (
              <ProjectRow key={p.slug} p={p} i={i} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
