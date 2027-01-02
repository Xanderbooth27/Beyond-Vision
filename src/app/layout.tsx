import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteTracker from "@/components/SiteTracker";
import { FORBES_ARTICLE } from "@/components/ForbesFeature";
import { SITE_URL, OG_IMAGE } from "@/lib/seo";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const HOME_TITLE = "Beyond Vision | UK Creator Management Agency for TikTok and Instagram";
const HOME_DESC = "UK creator management and influencer marketing agency. We manage TikTok and Instagram creators and run campaigns for brands in the UK and US.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: "%s | Beyond Vision" },
  description: HOME_DESC,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo_main.jpg", type: "image/jpeg", sizes: "1080x1080" },
    ],
    shortcut: "/favicon.ico",
    apple: "/logo_main.jpg",
  },
  openGraph: {
    type: "website",
    siteName: "Beyond Vision",
    locale: "en_GB",
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESC,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESC,
    images: [OG_IMAGE.url],
  },
  // ChatGPT business profile verification (Xander, 2026-12-10).
  other: {
    "business-profile-verification": "rNTirRUnG_ZmmPPmXqS4X6GpkbTTPHMWIo_zjTGaFa0",
  },
};

// Tells Google who we are: name, logo and our social profiles.
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Beyond Vision",
  legalName: "Beyond Vision Ltd",
  url: SITE_URL,
  logo: `${SITE_URL}/logo_main.jpg`,
  description: HOME_DESC,
  email: "campaigns@beyondvisionagency.com",
  foundingDate: "2022",
  founder: {
    "@type": "Person",
    name: "Cory Hodkinson",
    jobTitle: "Founder and CEO",
    subjectOf: { "@type": "Article", headline: FORBES_ARTICLE.title, url: FORBES_ARTICLE.url, datePublished: "2026-03-20" },
  },
  address: { "@type": "PostalAddress", addressCountry: "GB" },
  knowsAbout: ["Influencer marketing", "TikTok marketing", "Creator management", "Creator rates and CPM"],
  areaServed: ["GB", "US"],
  sameAs: [
    "https://www.instagram.com/beyondvisionltd/",
    "https://www.linkedin.com/company/beyond-vision-ltd/",
    "https://x.com/Beyondvisionllc",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable} suppressHydrationWarning>
      <head>
        <style>{`
          html, body { background: var(--bv-bg-deep) !important; color-scheme: dark; }
        `}</style>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
      </head>
      <body suppressHydrationWarning>
        <SiteTracker />
        {children}
      </body>
    </html>
  );
}
