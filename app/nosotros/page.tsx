import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Story } from "@/components/Story";
import { Values } from "@/components/Values";
import { LocationBlock } from "@/components/LocationBlock";
import { ContactBand } from "@/components/ContactBand";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conocé Planet Kids: salón de eventos infantiles en Mar del Plata. Nuestra historia, nuestros valores y dónde encontrarnos en La Rioja 3549.",
  alternates: { canonical: "/nosotros" },
  openGraph: {
    url: "/nosotros",
    title: "Nosotros · Planet Kids",
    description:
      "Conocé Planet Kids: salón de eventos infantiles en Mar del Plata. Nuestra historia y valores.",
  },
};

export default function NosotrosPage() {
  return (
    <>
      <Nav activePath="nosotros" />
      <main>
        <PageHero />
        <Story />
        <Values />
        <LocationBlock />
        <ContactBand
          eyebrow="¿Festejamos?"
          title={
            <>
              Empezá tu fiesta{" "}
              <span className="accent-gradient">hoy mismo.</span>
            </>
          }
          lead="Te respondemos rápido por WhatsApp. Contanos qué imaginás y armamos algo único para vos."
          ctaLabel="Reservá tu fecha"
        />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
