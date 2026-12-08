import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400" });

const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://irfan-ai-portfolio.vercel.app");
const ogImage = { url: "/images/og/home.png", width: 1200, height: 630, alt: `${site.name}, AI Engineer` };

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${site.name} - AI Engineer | Machine Learning & Applied AI`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.name, description: site.description, siteName: site.name, type: "website", url: "/", images: [ogImage] },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: [ogImage.url] },
  icons: { icon: "/favicon.svg" },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "AI Engineer",
  url: metadataBase.toString(),
  image: new URL("/images/profile/irfan-profile.webp", metadataBase).toString(),
  address: { "@type": "PostalAddress", addressLocality: "Tangerang", addressCountry: "ID" },
  sameAs: [site.links.github, site.links.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Pamulang" },
  knowsAbout: ["Applied machine learning", "Retrieval-augmented generation", "LLM evaluation", "Credit-risk scoring", "FastAPI"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
        <nav aria-label="Skip navigation"><a className="skip-link" href="#main-content">Skip to content</a></nav>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </body>
    </html>
  );
}
