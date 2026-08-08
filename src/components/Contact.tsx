import { contact, profile } from "@/data/site";
import { Section } from "./SectionHeading";
import ContactForm from "./ContactForm";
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
    <Section
      id="contact"
      className="relative overflow-hidden border-t border-white/8"
    >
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
            {contact.heading.pre}{" "}
            <span className="serif-accent -mr-2 bg-gradient-to-br from-accent-soft via-accent to-accent-deep bg-clip-text pr-2 text-transparent">
              {contact.heading.accent}
            </span>
            {contact.heading.post}
          </h2>

          <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-mute text-pretty">
            {contact.body}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8">
          <div data-reveal>
            <ContactForm />
          </div>

          <div
            data-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            className="flex flex-col gap-6"
          >
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map(({ label, value, href, Icon }) => (
                <li key={label} className="bg-ink-950">
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http")
                        ? "noreferrer noopener"
                        : undefined
                    }
                    className="group flex h-full items-center gap-4 p-5 transition-colors hover:bg-white/[0.02]"
                  >
                    <Icon className="size-4 shrink-0 text-mute transition-colors group-hover:text-accent" />
                    <span className="min-w-0 flex-1">
                      <span className="eyebrow block">{label}</span>
                      <span className="mt-1 block truncate text-[0.9rem] text-chalk/90">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-chalk" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="card-surface rounded-2xl p-6">
              <span className="eyebrow">Working hours</span>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-mute text-pretty">
                Based in India (IST, UTC+5:30) and used to working across
                European and US time zones — mornings and late evenings overlap
                comfortably with both.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
