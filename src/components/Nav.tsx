"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/data/site";
import { ArrowUpRight } from "./icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.6] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-white/8 bg-ink-950/72 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6 sm:h-[4.5rem]">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-[0.95rem] font-medium tracking-tight"
          >
            <span className="relative flex size-2 items-center justify-center">
              <span className="absolute size-2 rounded-full bg-accent" />
              <span className="absolute size-2 animate-ping rounded-full bg-accent/60" />
            </span>
            <span>
              sandeep
              <span className="text-accent">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-[0.83rem] transition-colors ${
                  active === item.href
                    ? "text-chalk"
                    : "text-mute hover:text-chalk"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer noopener"
              className="group hidden items-center gap-1.5 rounded-full border border-white/12 px-4 py-2 text-[0.83rem] text-chalk transition-colors hover:border-accent/50 hover:bg-accent/8 sm:inline-flex"
            >
              Résumé
              <ArrowUpRight className="size-3.5 text-mute transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex size-10 items-center justify-center rounded-full border border-white/12 md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-px w-full bg-chalk transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-full bg-chalk transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* mobile sheet */}
      <div
        className={`fixed inset-0 top-16 z-40 origin-top bg-ink-950/96 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav className="container-x flex flex-col pt-6">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-white/6 py-5 text-2xl tracking-tight"
            >
              {item.label}
              <span className="font-mono text-[0.65rem] text-faint">
                0{i + 1}
              </span>
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-ink-950"
          >
            Download résumé
          </a>
        </nav>
      </div>
    </header>
  );
}
