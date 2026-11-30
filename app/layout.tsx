import type { Metadata } from "next";
import { Barlow_Semi_Condensed, Source_Sans_3 } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site, formattedAddress } from "@/content/site";
import "./globals.css";

/* Stand-in for Katerina, which is not available from Google Fonts and
   must be self-hosted — see the @font-face block in app/globals.css.
   Barlow Semi Condensed is the closest widely available match to the
   supplied design. Remove this once Katerina's files are in place. */
const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display-family",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body-family",
  display: "swap",
});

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
  icons: {
    icon: [{ url: "/images/icon-512.png", type: "image/png", sizes: "512x512" }],
    apple: "/images/apple-icon.png",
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
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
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
