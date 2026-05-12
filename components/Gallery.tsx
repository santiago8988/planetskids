import Image from "next/image";
import { WaButton } from "./WaButton";

type Tile = { src: string; alt: string; cap: string; span?: string };

const tiles: Tile[] = [
  { src: "/images/pelotero-dia.webp", alt: "Pelotero gigante de Planet Kids con juegos infantiles", cap: "Pelotero principal", span: "sm:col-span-2 sm:row-span-2" },
  { src: "/images/salon-elegante.webp", alt: "Salón principal decorado para cumpleaños", cap: "Salón principal" },
  { src: "/images/nave-espacial.webp", alt: "Juego con forma de nave espacial", cap: "Nave espacial" },
  { src: "/images/salon-disco-2.webp", alt: "Pista de baile con luces de disco", cap: "Pista de baile", span: "sm:col-span-2" },
  { src: "/images/sala-pequenos.webp", alt: "Sala de juegos para los más chiquitos", cap: "Sala de los chiquitos" },
  { src: "/images/salon-inflable.webp", alt: "Inflable castillo y juegos", cap: "Inflables y juegos" },
];

type Props = { id?: string };

export function Gallery({ id }: Props) {
  return (
    <section
      id={id}
      className="py-20 md:py-28"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(199,236,232,0.45) 30%, rgba(235,217,239,0.45) 100%)",
      }}
    >
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="kicker">Conocé el espacio</span>
          <h2 className="mt-3">
            Una galaxia <span className="accent-gradient">para explorar</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Recorré nuestras instalaciones: pelotero, salones, decoraciones y
            mucho más.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-3 sm:gap-4">
          {tiles.map((t) => (
            <div
              key={t.src}
              className={`relative rounded-[22px] overflow-hidden group ${t.span ?? ""}`}
            >
              <Image
                src={t.src}
                alt={t.alt}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 bg-white/85 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-ink">
                {t.cap}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <WaButton variant="primary">¿Te gustó? Reservá visita</WaButton>
        </div>
      </div>
    </section>
  );
}
