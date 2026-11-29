import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site, formattedAddress } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.address.city}`,
    template: `%s | ${site.name}`,
  },
  description:
    `${site.name} — a Sikh place of worship in ${site.address.city}. ` +
    `Daily diwan, langar and community programmes. All are welcome.`,
  openGraph: {
    title: site.name,
    description: `A Sikh place of worship in ${site.address.city}. All are welcome.`,
    locale: "en_GB",
    type: "website",
  },
  // TODO: set this to the live domain once it is known, so that
  // Open Graph and canonical URLs resolve correctly.
  // metadataBase: new URL("https://example.org"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Structured data helps search engines show opening times and location.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "PlaceOfWorship",
    name: site.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      postalCode: site.address.postcode,
      addressCountry: "GB",
    },
    telephone: site.phone,
    email: site.email,
    description: `A Sikh place of worship at ${formattedAddress()}.`,
  };

  return (
    <html lang="en-GB">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          // Static, author-controlled JSON — no user input is interpolated.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
