import { profile } from "@/data/site";
import { ArrowUpRight } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/8">
      <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
          <p className="text-[0.85rem] text-faint">
            © {new Date().getFullYear()} {profile.name}. Built in Dehradun with
            Next.js.
          </p>
        </div>

        <div className="flex items-center gap-5 text-[0.85rem]">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="link-underline text-mute transition-colors hover:text-chalk"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="link-underline text-mute transition-colors hover:text-chalk"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-mute transition-colors hover:text-chalk"
          >
            Back to top
            <ArrowUpRight className="size-3 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
