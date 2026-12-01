import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import JsonLd, { organizationSchema } from "@/components/JsonLd";
import AppShell from "@/components/AppShell";

// Fonts load via a Google Fonts <link> (next/font/google failed in the Vercel Turbopack build).
// --font-manrope / --font-fraunces are defined in globals.css.

export const metadata: Metadata = {
  metadataBase: new URL("https://www.y2kexim.com"),
  title: {
    default: "Y2K Exim Services | DGFT & Customs Consultants",
    template: "%s | Y2K Exim Services",
  },
  description:
    "Y2K Exim Pvt Ltd provides expert consultancy for DGFT licensing, Customs Clearance (CHA), GST taxation, and Industrial Subsidies across India.",
  keywords: [
    "DGFT Consultants",
    "EXIM Licensing",
    "Advance Authorisation",
    "EPCG Scheme",
    "Customs House Agent",
    "CHA Services",
    "ICEGATE Filing",
    "GST Consultants",
    "Income Tax Advisory",
    "Industrial Subsidies India",
    "Navi Mumbai EXIM Consultant",
    "Customs Clearance Nhava Sheva",
    "Y2K Exim"
  ],
  authors: [{ name: "Y2K Exim Services Pvt Ltd", url: "https://www.y2kexim.com" }],
  creator: "Y2K Exim Services Pvt Ltd",
  publisher: "Y2K Exim Services Pvt Ltd",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.y2kexim.com",
    siteName: "Y2K Exim Services",
    title: "Y2K Exim Services | Top DGFT Consultants, CA, Customs & Subsidies India",
    description:
      "Leading EXIM, DGFT Licensing, Customs House Agent (CHA), GST, and Industrial Subsidy consultants serving clients across India.",
    images: [
      {
        url: "/img/y2k-logo.webp",
        width: 800,
        height: 800,
        alt: "Y2K Exim Services Pvt Ltd Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Y2K Exim Services | Top DGFT Consultants, CA, Customs & Subsidies India",
    description:
      "Leading EXIM, DGFT Licensing, Customs House Agent (CHA), GST, and Industrial Subsidy consultants serving clients across India.",
    images: ["/img/y2k-logo.webp"],
    creator: "@y2kexim",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/img/y2k-logo.webp",
    shortcut: "/img/y2k-logo.webp",
    apple: "/img/y2k-logo.webp",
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
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
        />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <link rel="stylesheet" href="/guides/lead.css" />
        <JsonLd data={organizationSchema} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <AppShell>{children}</AppShell>
        {/* Lead popup on every page (15s after load). Leads -> /api/lead, view at /guides/leads?key=... */}
        <Script src="/guides/config.js" strategy="afterInteractive" />
        <Script src="/guides/lead.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
