import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://devagowri.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Devagowri Ocean View | Homestay near Varkala Beach",
    template: "%s | Devagowri Ocean View",
  },
  description:
    "Stay at Devagowri Ocean View, a private service villa in Manthara, Varkala, Kerala. Enjoy comfortable rooms, a swimming pool and a peaceful garden near the coast.",
  keywords: [
    "Devagowri Ocean View",
    "best homestay in Varkala",
    "homestay near Varkala beach",
    "Varkala beach homestay",
    "private villa in Varkala",
    "family homestay in Varkala",
    "budget homestay Varkala",
    "service villa Varkala",
    "homestay in Varkala",
    "villa in Varkala",
    "accommodation in Varkala",
    "stay near Varkala beach",
    "Manthara Varkala",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Devagowri Ocean View",
    title: "Devagowri Ocean View | Homestay near Varkala Beach",
    description:
      "A private service villa in Varkala, Kerala, made for slower mornings, salty air and time well spent.",
    images: [
      {
        url: "/hero.jpg",
        width: 1600,
        height: 900,
        alt: "Devagowri Ocean View Service Villa in Varkala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devagowri Ocean View | Homestay near Varkala Beach",
    description:
      "Comfortable rooms, a swimming pool and peaceful garden stays in Varkala, Kerala.",
    images: ["/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": "https://devagowri.com/#lodging",
  url: "https://devagowri.com",
  image: "https://devagowri.com/hero.jpg",
  name: "Devagowri Ocean View",
  alternateName: "Devagowri Ocean View Service Villa",
  description:
    "A private service villa in Varkala with comfortable rooms, a swimming pool and a peaceful garden.",
  telephone: ["+91 94958 60071", "+91 97447 51388"],
  email: "rajimanthra1975@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Manthara",
    addressLocality: "Varkala",
    addressRegion: "Kerala",
    postalCode: "695311",
    addressCountry: "IN",
  },
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Swimming pool",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Garden",
      value: true,
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WBZWNJFZ"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
