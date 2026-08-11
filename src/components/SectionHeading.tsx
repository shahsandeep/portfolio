import type { ReactNode } from "react";

export function SectionHeading({
  index,
  label,
  title,
  intro,
  align = "left",
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "wide";
}) {
  return (
    <div
      data-reveal
      className={align === "wide" ? "max-w-3xl" : "max-w-2xl"}
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-[0.65rem] tracking-[0.2em] text-accent">
          {index}
        </span>
        <span className="h-px w-8 bg-white/15" />
        <span className="eyebrow">{label}</span>
      </div>
      <h2 className="mt-5 text-[length:var(--text-h2)] leading-[1.06] tracking-[-0.03em] text-balance">
        {title}
      </h2>
      {intro ? (
        <p className="mt-5 text-[1.02rem] leading-relaxed text-mute text-pretty">
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 py-24 sm:py-32 lg:py-40 ${className}`}
    >
      {children}
    </section>
  );
}
