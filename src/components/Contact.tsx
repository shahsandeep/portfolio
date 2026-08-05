import { profile } from "@/data/site";
import { Section } from "./SectionHeading";
import {
  ArrowUpRight,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "./icons";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MailIcon,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    Icon: PhoneIcon,
  },
  {
    label: "GitHub",
    value: "github.com/shahsandeep",
    href: profile.github,
    Icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    value: "in/shahsandeep103",
    href: profile.linkedin,
    Icon: LinkedInIcon,
  },
];

export default function Contact() {
  return (
    <Section id="contact" className="relative overflow-hidden border-t border-white/8">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[-14rem] h-[28rem] bg-[radial-gradient(38rem_20rem_at_50%_100%,color-mix(in_oklab,var(--color-accent)_16%,transparent),transparent_70%)]"
        aria-hidden
      />

      <div className="container-x relative">
        <div data-reveal className="max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.65rem] tracking-[0.2em] text-accent">
              06
            </span>
            <span className="h-px w-8 bg-white/15" />
            <span className="eyebrow">Contact</span>
          </div>

          <h2 className="mt-6 text-[length:var(--text-display)] leading-[0.95] font-medium tracking-[-0.045em] text-balance">
            Got something worth{" "}
            <span className="serif-accent bg-gradient-to-br from-accent-soft via-accent to-accent-deep bg-clip-text pr-1 text-transparent">
              building
            </span>
            ?
          </h2>

          <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-mute text-pretty">
            I&apos;m open to full-time remote roles, contract work and
            freelance builds. Tell me what you&apos;re making and where it&apos;s
            stuck — I usually reply within a day.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-ink-950 transition-transform duration-300 hover:-translate-y-0.5"
            >
              {profile.email}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 rounded-full border border-white/14 px-6 py-3.5 text-sm text-chalk transition-colors hover:border-white/30"
            >
              Download résumé
              <ArrowUpRight className="size-4 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-chalk" />
            </a>
          </div>
        </div>

        <ul
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {channels.map(({ label, value, href, Icon }) => (
            <li key={label} className="bg-ink-950">
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:bg-white/[0.02]"
              >
                <span className="flex items-center justify-between">
                  <Icon className="size-4 text-mute transition-colors group-hover:text-accent" />
                  <ArrowUpRight className="size-3.5 text-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-chalk" />
                </span>
                <span>
                  <span className="eyebrow block">{label}</span>
                  <span className="mt-1.5 block text-[0.92rem] break-all text-chalk/90">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
