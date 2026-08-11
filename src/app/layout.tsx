import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: "Sandeep Shah — Product engineer: mobile, web, backend & AI",
    template: "%s — Sandeep Shah",
  },
  description:
    "Sandeep Shah is a product engineer in Dehradun, India. Six years shipping Flutter apps to both stores, React and Next.js on the web, APIs in Node, NestJS, .NET and Django, and LLM features that hold up in production.",
  keywords: [
    "Sandeep Shah",
    "full stack developer India",
    "Flutter developer",
    "React developer",
    "Next.js developer",
    "TypeScript developer",
    "Node.js developer",
    "NestJS developer",
    ".NET developer",
    "Django developer",
    "Angular developer",
    "AI engineer",
    "LLM integration",
    "RAG developer",
    "mobile app developer Dehradun",
    "freelance software engineer",
  ],
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.site,
    siteName: profile.name,
    title: "Sandeep Shah — Product engineer: mobile, web, backend & AI",
    description:
      "Flutter apps on both stores, React and Next.js on the web, APIs in Node, NestJS, .NET and Django, and LLM features that hold up in production.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: profile.name }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandeep Shah — Product engineer: mobile, web, backend & AI",
    description:
      "Flutter apps on both stores, React and Next.js on the web, APIs in four ecosystems, and AI features that ship.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.employerRole,
  worksFor: { "@type": "Organization", name: profile.employer },
  email: `mailto:${profile.email}`,
  url: profile.site,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dehradun",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "Flutter",
    "Dart",
    "React",
    "Next.js",
    "TypeScript",
    "Angular",
    "Node.js",
    "NestJS",
    ".NET",
    "C#",
    "Django",
    "Python",
    "MongoDB",
    "PostgreSQL",
    "Firebase",
    "AWS",
    "Docker",
    "Large language models",
    "Retrieval-augmented generation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="grain antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-950"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
