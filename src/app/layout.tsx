import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import CursorFollower from "@/components/CursorFollower";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mitchellbassett.com"),
  title: "Mitchell Bassett | Growth Marketing, Marketing Operations & Marketing Engineering",
  description:
    "Growth marketing and marketing operations professional specializing in paid acquisition, CRM automation, marketing analytics and technical marketing systems.",
  alternates: { canonical: "/" },
  keywords: [
    "growth marketing",
    "AI automation",
    "marketing operations",
    "CRM automation",
    "conversion tracking",
    "n8n",
    "marketing engineering",
  ],
  openGraph: {
    title: "Mitchell Bassett | Growth Marketing, Marketing Operations & Marketing Engineering",
    description:
      "Growth strategy, CRM automation, marketing measurement and technical implementation.",
    url: "https://mitchellbassett.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-bg-deep text-white`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-bg-deep focus:px-4 focus:py-3 focus:text-white">Skip to content</a>
        <div className="grain-overlay" aria-hidden="true" />
        <CursorFollower />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Mitchell Bassett",
          url: "https://mitchellbassett.com",
          sameAs: ["https://www.linkedin.com/in/mitchell-bassett-50ab791b8/"],
          jobTitle: "Growth Marketing and Marketing Operations Professional",
          knowsAbout: ["Growth marketing", "GoHighLevel", "Marketing automation", "Conversion tracking", "Marketing engineering"],
        }).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
