import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { profile, SITE_URL } from "@/content/profile";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const clash = localFont({
  variable: "--font-clash",
  display: "swap",
  src: [
    { path: "../fonts/ClashDisplay-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ClashDisplay-600.woff2", weight: "600", style: "normal" },
  ],
});

const title = `${profile.name} — ${profile.title} | Full Stack & AI/ML`;
const description = `${profile.fullName} is a ${profile.title} and Computer Science undergraduate at South Eastern University of Sri Lanka, building full-stack web and mobile applications with a strong interest in AI and Machine Learning.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.fullName, url: SITE_URL }],
  creator: profile.fullName,
  keywords: [
    "Mohamed Imran",
    "Software Engineer",
    "Full Stack Developer",
    "AI",
    "Machine Learning",
    "React",
    "Node.js",
    "React Native",
    "Sri Lanka",
    "SEUSL",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.name} — Portfolio`,
    title,
    description,
    locale: "en_US",
    firstName: "Mohamed",
    lastName: "Imran",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
};

/** Runs before paint: flags JS, reduced motion, and whether to skip the intro. */
const bootScript = `(function(){var d=document.documentElement;d.setAttribute('data-js','');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(r)d.setAttribute('data-reduced','');try{if(r||sessionStorage.getItem('mi-intro'))d.setAttribute('data-intro','skip')}catch(e){d.setAttribute('data-intro','skip')}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.name,
  jobTitle: profile.title,
  url: SITE_URL,
  sameAs: [profile.socials.github, profile.socials.linkedin],
  address: { "@type": "PostalAddress", addressCountry: "LK" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "South Eastern University of Sri Lanka",
  },
  knowsAbout: ["Software Engineering", "Full Stack Development", "Machine Learning", "Artificial Intelligence", "Mobile Development"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${clash.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.intro-overlay{display:none!important}.hero-reveal{opacity:1!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-void"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
