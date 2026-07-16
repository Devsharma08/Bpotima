import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BPOptima — Enterprise AI Decision Platform",
  description:
    "Automate high-stakes business decisions with explainable AI. Trusted by 127 enterprises. 450M+ decisions processed annually with 98.7% accuracy.",
  keywords: [
    "enterprise AI",
    "decision automation",
    "business process automation",
    "AI decision platform",
    "procurement automation",
    "compliance automation",
  ],
  openGraph: {
    title: "BPOptima — Enterprise AI Decision Platform",
    description:
      "Automate high-stakes business decisions with explainable AI. Trusted by 127 enterprises.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BPOptima — Enterprise AI Decision Platform",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
