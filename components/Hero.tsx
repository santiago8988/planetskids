import Image from "next/image";
import Link from "next/link";
import { WaButton } from "./WaButton";
import { TwinkleStars } from "./TwinkleStars";

export function Hero() {
  return (
    <section className="relative pt-12 md:pt-20 pb-20 md:pb-28 overflow-hidden">
      <TwinkleStars variant="hero" />
      <div
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(60% 80% at 80% 10%, #EBD9EF 0%, transparent 60%), radial-gradient(50% 70% at 10% 80%, #C7ECE8 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur text-ink-soft text-sm font-semibold">
            <span className="w-2 h-2 rounded-full bg-mint-deep" />
            Salón de eventos · Mar del Plata
          </span>
          <h1 className="mt-6">
            Momentos<br />
            <span className="accent-gradient">inolvidables</span><br />
            en otro planeta.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-ink-soft max-w-xl leading-relaxed">
            Cumpleaños, animaciones y celebraciones para vos, tus hijos, amigos
            y familia. Pelotero, juegos, decoración temática y todo lo que
            necesitás para una fiesta soñada.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <WaButton variant="primary">Reservá tu fecha</WaButton>
            <Link href="#servicios" className="btn btn-ghost">
              Ver servicios →
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
            <div>
              <b className="block font-display text-2xl md:text-3xl text-ink">+10</b>
              <span className="text-sm text-ink-soft">Años creando fiestas</span>
            </div>
            <div>
              <b className="block font-display text-2xl md:text-3xl text-ink">500m²</b>
              <span className="text-sm text-ink-soft">De diversión cubierta</span>
            </div>
            <div>
              <b className="block font-display text-xl md:text-2xl text-ink">★★★★★</b>
              <span className="text-sm text-ink-soft">Familias felices</span>
            </div>
          </div>
        </div>

        <div className="relative h-[460px] md:h-[560px] lg:h-[600px]">
          <div className="absolute top-0 left-4 sm:left-0 w-[64%] aspect-[4/5] rounded-[28px] overflow-hidden shadow-card rotate-[-3deg]">
            <Image
              src="/images/pelotero-dia.webp"
              alt="Pelotero gigante de Planet Kids con juegos infantiles"
              fill
              sizes="(min-width:1024px) 30vw, 70vw"
              className="object-cover"
              priority
              fetchPriority="high"
              loading="eager"
            />
          </div>
          <div className="absolute top-12 right-0 w-[52%] aspect-square rounded-[24px] overflow-hidden shadow-card rotate-[4deg]">
            <Image
              src="/images/salon-elegante.webp"
              alt="Salón principal decorado para cumpleaños"
              fill
              sizes="(min-width:1024px) 25vw, 55vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-12 sm:left-16 w-[52%] aspect-[4/3] rounded-[24px] overflow-hidden shadow-card rotate-[2deg]">
            <Image
              src="/images/nave-espacial.webp"
              alt="Juego con forma de nave espacial"
              fill
              sizes="(min-width:1024px) 25vw, 55vw"
              className="object-cover"
            />
          </div>

          <div className="absolute top-2 right-6 sm:top-4 sm:right-12 bg-white px-4 py-2 rounded-full shadow-soft flex items-center gap-2 text-sm font-semibold rotate-[-6deg]">
            <span>✨</span> Ambiente climatizado
          </div>
          <div className="absolute bottom-8 right-2 sm:bottom-12 sm:right-6 bg-mint text-ink px-4 py-2 rounded-full shadow-soft flex items-center gap-2 text-sm font-semibold rotate-[5deg]">
            <span>🎈</span> Pelotero gigante
          </div>
        </div>
      </div>
    </section>
  );
}
