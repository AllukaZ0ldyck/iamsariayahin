import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageRail } from "@/components/PageRail";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-editorial",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "iamSariayahin — Sariaya, Quezon Heritage & Community",
    template: "%s · iamSariayahin",
  },
  description:
    "Interactive heritage map, barangay explorer, Agawan Festival guide, eco-tourism planner, legislative catalog, and community services for Sariaya, Quezon.",
  openGraph: {
    title: "iamSariayahin — Sariaya, Quezon",
    description:
      "Heritage walks, barangay atlas, Agawan guide, and community tools for Sariaya, Quezon.",
    images: [{ url: "/images/gallery/church.jpg", alt: "Saint Francis of Assisi Parish Church, Sariaya" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "iamSariayahin — Sariaya, Quezon",
    description:
      "Heritage walks, barangay atlas, Agawan guide, and community tools for Sariaya, Quezon.",
    images: ["/images/gallery/church.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrains.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-parchment text-ink">
        <LanguageProvider>
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <SiteHeader />
          <PageRail />
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
