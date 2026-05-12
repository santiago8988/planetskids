import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Feature } from "@/components/Feature";
import { Gallery } from "@/components/Gallery";
import { ContactBand } from "@/components/ContactBand";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function HomePage() {
  return (
    <>
      <Nav activePath="home" />
      <main>
        <Hero />
        <Services id="servicios" />
        <Feature />
        <Gallery id="galeria" />
        <ContactBand
          id="contacto"
          eyebrow="Hablemos"
          title={
            <>
              ¿Listos para festejar{" "}
              <span className="accent-gradient">con nosotros?</span>
            </>
          }
          lead="Contanos qué evento estás planeando y armamos juntos la fiesta perfecta. Respondemos rápido por WhatsApp 💬"
          ctaLabel="Escribinos al WhatsApp"
        />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
