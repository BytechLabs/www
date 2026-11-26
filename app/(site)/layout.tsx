import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Libre_Baskerville } from "next/font/google"; // [MODIFIED] Switched to Serif
import "./globals.css";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScroll } from "@/components/SmoothScroll";
import { NavigationSystem } from "@/components/layout/NavigationSystem";
import { Footer } from "@/components/layout/Footer";
import { DevTools } from "@/components/DevTools";
import { CookieConsent } from "@/components/ui/CookieConsent";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-cormorant",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
});

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre",
});

const SITE_URL = "https://bytechlabs.com";
const DEFAULT_TITLE = "BytechLabs | Canadian Enterprise Software & Security Engineering";
const DEFAULT_DESCRIPTION =
  "BytechLabs (bytechlabs.com) is an independent Canadian software architecture and security engineering studio building high-performance applications, cloud platforms, and resilient enterprise systems.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | BytechLabs",
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "BytechLabs",
    url: SITE_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "BytechLabs",
      url: SITE_URL,
      email: "contact@bytechlabs.com",
      description: DEFAULT_DESCRIPTION,
      sameAs: ["https://github.com/BytechLabs"],
      address: {
        "@type": "PostalAddress",
        addressCountry: "CA",
      },
      areaServed: ["Canada", "United States", "Global"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "BytechLabs",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "BytechLabs",
      url: SITE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      email: "contact@bytechlabs.com",
      description: DEFAULT_DESCRIPTION,
      areaServed: ["Canada", "United States", "Global"],
      serviceType: [
        "Enterprise Software Development",
        "Systems Architecture",
        "Cloud-Native Infrastructure",
        "Cybersecurity Engineering & DevSecOps",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${cormorant.variable} ${jetbrains.variable} ${libre.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SITE_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <div className="vignette" />
        <ScrollProgress />

        {/* Navigation System (Configurable via SYS.UI) */}
        <NavigationSystem />

        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>
        <DevTools />
        <CookieConsent />
      </body>
    </html>
  );
}
