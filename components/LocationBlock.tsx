import Image from "next/image";
import { SITE } from "@/lib/site";
import { waUrl } from "@/lib/whatsapp";

const mapQuery = encodeURIComponent(
  `${SITE.address.street}, ${SITE.address.city}, Argentina`
);
const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

const items = [
  {
    label: "Dirección",
    icon: "📍",
    body: (
      <>
        {SITE.address.street}, {SITE.address.city} ({SITE.address.postal.replace(/^B/, "")}), Argentina
      </>
    ),
  },
  {
    label: "Horarios",
    icon: "🕘",
    body: (
      <>
        {SITE.hoursDisplay.map((h, i) => (
          <span key={i} className="block">
            {h}
          </span>
        ))}
      </>
    ),
  },
  {
    label: "WhatsApp",
    icon: "💬",
    body: (
      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-mint-deep font-semibold hover:underline">
        Escribinos ahora · {SITE.phoneDisplay} →
      </a>
    ),
  },
  {
    label: "Instagram",
    icon: "📷",
    body: (
      <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-lila-deep font-semibold hover:underline">
        {SITE.instagramHandle} →
      </a>
    ),
  },
];

export function LocationBlock() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <span className="kicker">Visitanos</span>
          <h2 className="mt-3">
            Estamos en<br />
            <span className="accent-gradient">Mar del Plata.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Te invitamos a conocer el salón. Pasá a tomar mates, te mostramos
            todos los espacios y armamos juntos tu evento.
          </p>

          <ul className="mt-8 space-y-5">
            {items.map((i) => (
              <li key={i.label} className="flex gap-4">
                <span className="text-2xl shrink-0" aria-hidden="true">{i.icon}</span>
                <div>
                  <span className="block text-xs uppercase tracking-[0.18em] font-bold text-ink-soft mb-1">
                    {i.label}
                  </span>
                  <div className="text-ink leading-relaxed">{i.body}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden shadow-card">
            <Image
              src="/images/fachada.webp"
              alt={`Fachada de Planet Kids en ${SITE.address.street}, ${SITE.address.city}`}
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden shadow-soft border border-ink/5">
            <iframe
              src={mapEmbed}
              title={`Mapa: ${SITE.address.street}, ${SITE.address.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              allowFullScreen
            />
          </div>
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-mint-deep font-semibold hover:underline"
          >
            Cómo llegar en Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
}
