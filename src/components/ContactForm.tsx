"use client";

import { useState, type FormEvent } from "react";
import { contact, profile } from "@/data/site";
import { ArrowUpRight } from "./icons";

type State = "idle" | "sending" | "sent" | "error";

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[0.95rem] text-chalk placeholder:text-faint transition-colors focus:border-accent/50 focus:bg-white/[0.05] focus:outline-none";

const keyIsSet =
  contact.accessKey.length > 0 &&
  contact.accessKey !== "YOUR_WEB3FORMS_ACCESS_KEY";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload: Record<string, string> = {
      access_key: contact.accessKey,
      subject: `New enquiry from ${data.get("name") || "the site"} — devsandeep.in`,
      from_name: "devsandeep.in",
    };
    data.forEach((value, key) => {
      if (typeof value === "string") payload[key] = value;
    });

    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message ?? "failed");
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="card-surface flex min-h-[26rem] flex-col items-start justify-center rounded-2xl p-8 sm:p-10">
        <span className="flex size-11 items-center justify-center rounded-full border border-accent/30 bg-accent/10">
          <svg viewBox="0 0 20 20" fill="none" className="size-5">
            <path
              d="m4.5 10.5 3.5 3.5 7.5-8"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="mt-6 text-2xl tracking-[-0.025em]">Message sent.</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-mute text-pretty">
          Thanks — it&apos;s in my inbox. I&apos;ll get back to you within a day,
          usually sooner.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-7 text-[0.88rem] text-accent underline-offset-4 hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-surface rounded-2xl p-6 sm:p-8">
      {/* Web3Forms honeypot — real people never see or fill this */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden
        className="hidden"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="eyebrow block">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={`mt-2.5 ${fieldBase}`}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="eyebrow block">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={`mt-2.5 ${fieldBase}`}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-type" className="eyebrow block">
          What do you need built?
        </label>
        <div className="relative mt-2.5">
          <select
            id="cf-type"
            name="projectType"
            defaultValue={contact.projectTypes[0]}
            className={`${fieldBase} appearance-none pr-10`}
          >
            {contact.projectTypes.map((t) => (
              <option key={t} value={t} className="bg-ink-850 text-chalk">
                {t}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-4 size-3.5 -translate-y-1/2 text-faint"
          >
            <path
              d="m4 6.5 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-message" className="eyebrow block">
          Tell me about it
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          placeholder="What are you building, who's it for, and where are you stuck?"
          className={`mt-2.5 resize-y ${fieldBase}`}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending" || !keyIsSet}
          className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-ink-950 transition-transform duration-300 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send message"}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <p className="text-[0.8rem] text-faint">
          Or email me directly, if you prefer.
        </p>
      </div>

      {!keyIsSet ? (
        <p className="mt-4 rounded-xl border border-amber-400/25 bg-amber-400/8 px-4 py-3 text-[0.85rem] text-amber-200">
          Setup needed: add your Web3Forms access key to{" "}
          <code className="font-mono text-[0.8rem]">contact.accessKey</code> in{" "}
          <code className="font-mono text-[0.8rem]">src/data/site.ts</code>.
          Until then, please email{" "}
          <a href={`mailto:${profile.email}`} className="underline">
            {profile.email}
          </a>
          .
        </p>
      ) : null}

      {state === "error" ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-400/25 bg-red-400/8 px-4 py-3 text-[0.85rem] text-red-200"
        >
          That didn&apos;t send. Please email me directly instead —{" "}
          <a href={`mailto:${profile.email}`} className="underline">
            {profile.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
