import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Marcellus, Merriweather } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  // Figma uses the true italic ("daily", "gather"), not a slanted roman.
  style: ["normal", "italic"],
  display: "swap",
});

// Flared serif used by the Figma headings ("Hospitality is a craft.", "Petite", …).
const marcellus = Marcellus({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const merriweather = Merriweather({
  variable: "--font-serif",
  subsets: ["latin"],
  // Display optical size + width are used by the "Prêt à Boire" wordmark.
  axes: ["opsz", "wdth"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: "Prêt à Boire",
  description: "Hospitality is a craft. We have built a discipline around it.",
};

export const viewport: Viewport = {
  themeColor: "#0a0908",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${marcellus.variable} ${merriweather.variable} ${manrope.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
