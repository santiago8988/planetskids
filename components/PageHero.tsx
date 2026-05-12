import { TwinkleStars } from "./TwinkleStars";

export function PageHero() {
  return (
    <section className="relative pt-16 md:pt-24 pb-12 md:pb-16 overflow-hidden">
      <TwinkleStars variant="pageHero" />
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(60% 80% at 20% 0%, #EBD9EF 0%, transparent 60%), radial-gradient(50% 70% at 90% 100%, #C7ECE8 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div className="container-x max-w-3xl text-center">
        <span className="kicker">Nosotros</span>
        <h1 className="mt-4">
          Un planeta hecho<br />
          de <span className="accent-gradient">alegría compartida.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-ink-soft leading-relaxed">
          Somos un salón de eventos donde cada cumpleaños, cada celebración y
          cada risa importan. Creemos que las fiestas no se organizan: se viven.
          Y por eso ponemos el corazón en cada detalle.
        </p>
      </div>
    </section>
  );
}
