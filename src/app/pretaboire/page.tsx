import type { Metadata } from "next";
import { Hero } from "@/components/pretaboire/Hero";
import { Excellence, Gather, Hospitality, Promise, Scale, Sectors } from "@/components/pretaboire/Sections";
import { SiteFooter } from "@/components/pretaboire/SiteFooter";
import { SiteHeader } from "@/components/pretaboire/SiteHeader";
import { RevealObserver } from "@/components/ui/RevealObserver";

export const metadata: Metadata = {
  title: "Prêt à Boire — The brewing experience",
  description:
    "Your menu, your rituals and your standards, delivered by a trained team and sustained at the same level every day. Choose the scale: Petite, Petite L or Grande.",
  alternates: { canonical: "/pretaboire" },
  openGraph: {
    title: "Prêt à Boire — The brewing experience",
    description: "Hospitality is a craft. We have built a discipline around it.",
    images: [{ url: "/pretaboire/cups-duo.webp", width: 1280, height: 720 }],
    type: "website",
  },
};

export default function PretaboireHome() {
  return (
    <div data-brand="pretaboire">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Promise />
        <Hospitality />
        <Scale />
        <Sectors />
        <Excellence />
        <Gather />
      </main>
      <SiteFooter />
      <RevealObserver />
    </div>
  );
}
