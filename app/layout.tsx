import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/fraunces/index.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource/anton";
import "@fontsource/noto-sans-telugu/400.css";
import "@fontsource/noto-sans-telugu/500.css";
import "@fontsource/noto-sans-telugu/600.css";
import "@fontsource/noto-sans-telugu/700.css";
import "@fontsource/suranna";
import "./globals.css";
import { PlanProvider } from "@/lib/plan";
import PlanDrawer from "@/components/PlanDrawer";
import Intro from "@/components/Intro";
import CallBar from "@/components/CallBar";
import ScrollProgress from "@/components/ScrollProgress";
import { BRAND, SITE } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "BILLA Events · పెళ్లి అలంకరణ · Wedding & Event Decorators in Kathlapur, Telangana",
  description:
    "BILLA Events designs and builds wedding mandapams, reception stages, haldi décor, grand entrances, birthday balloon décor and cradle ceremonies across Telangana. Call Ganesh Billa on +91 94417 01754.",
  keywords: ["wedding decorators Telangana", "mandapam decoration", "haldi decoration", "event planner Vemulawada", "Kathlapur", "BILLA Events", "birthday balloon decoration", "reception stage", "trending wedding backdrop", "Radha Krishna backdrop", "పెళ్లి డెకరేషన్", "పెళ్లి మండపం అలంకరణ", "హల్దీ డెకరేషన్", "పుట్టినరోజు డెకరేషన్"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "BILLA Events · మీ ముహూర్తానికి, మా అలంకరణ",
    description: "పెళ్లి మండపాలు, హల్దీ, రిసెప్షన్, పుట్టినరోజు అలంకరణ · Trending Radha Krishna, Sita Rama & Shiva Parvati backdrops. Kathlapur, Telangana · Call +91 94417 01754.",
    images: [{ url: "/og-billa.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "BILLA Events · Wedding & Event Decorators" }],
    type: "website",
    url: SITE,
    siteName: "BILLA Events",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", images: ["/og-billa.jpg"] },
};

export const viewport: Viewport = { themeColor: "#5C0E1C", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BRAND.name,
  description: "Wedding and event decoration: mandapams, receptions, haldi, entrances, birthdays and cradle ceremonies.",
  telephone: BRAND.phoneRaw,
  image: `${SITE}/og-billa.jpg`,
  url: SITE,
  address: { "@type": "PostalAddress", streetAddress: "Vemulawada Road, opposite the substation", addressLocality: "Kathlapur", addressRegion: "Telangana", postalCode: "505462", addressCountry: "IN" },
  founder: BRAND.owner,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <PlanProvider>
          <Intro />
          <ScrollProgress />
          {children}
          <CallBar />
          <PlanDrawer />
        </PlanProvider>
      </body>
    </html>
  );
}
