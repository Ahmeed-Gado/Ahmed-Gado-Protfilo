import type { Metadata, Viewport } from "next";
import { Archivo, Newsreader, Reenie_Beanie } from "next/font/google";
import { ChatAssistant } from "@/components/chat/ChatAssistant";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { profile } from "@/content/profile";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], style: "italic", axes: ["opsz"], variable: "--font-newsreader", display: "swap" });
const reenie = Reenie_Beanie({ subsets: ["latin"], weight: "400", variable: "--font-reenie", display: "swap" });

const title = `${profile.name}, ${profile.title} in Malaysia`;
const description = "Full-stack developer working with React, Node.js, Laravel and PostgreSQL. ERP modules, a tested CRM and a computer vision app. Available immediately in Kuala Lumpur.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${profile.name}, ${profile.title}` }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.name,
  jobTitle: profile.title,
  url: profile.site,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Cyberjaya", addressCountry: "MY" },
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${newsreader.variable} ${reenie.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <a href="#intro" className="fixed left-4 top-0 z-[60] -translate-y-full bg-red px-5 py-3 font-semibold text-white focus:translate-y-4">
          Skip the introduction
        </a>
        <MotionRoot />
        <SiteHeader />
        {children}
        <Footer />
        <ChatAssistant />
      </body>
    </html>
  );
}
