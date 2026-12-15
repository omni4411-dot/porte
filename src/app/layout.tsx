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
  metadataBase: new URL("https://waefandb.example"),
  title: {
    default: "WAE F&B",
    template: "%s | WAE F&B",
  },
  description:
    "WAE F&B: three brands across the brewing journey — LORIENTALIS, BREWMATIC and PRETABOIRE.",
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
