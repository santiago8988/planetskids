import Image from "next/image";

const checks = [
  {
    title: "Ambiente climatizado",
    desc: "Frío o calor afuera, acá adentro la fiesta sigue cómoda todo el año.",
  },
  {
    title: "Luces, sonido y pista",
    desc: "Sistema profesional, luces de colores e iluminación de show para que prendan la noche.",
  },
  {
    title: "Sala de los pequeños",
    desc: "Un rincón seguro para los más chiquitos: cocinita, juegos blandos y rinconcito de princesas.",
  },
];

export function Feature() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <div className="relative aspect-[4/5] w-full rounded-[32px] overflow-hidden shadow-card">
            <Image
              src="/images/salon-disco-1.webp"
              alt="Pista de baile con luces de disco"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 sm:-right-8 w-32 h-32 rounded-full bg-lila text-white flex flex-col items-center justify-center text-center shadow-card rotate-[-8deg]">
            <small className="font-display text-xs uppercase tracking-widest opacity-90">Modo</small>
            <b className="font-display text-lg leading-tight mt-1">Disco<br />Party</b>
          </div>
        </div>

        <div>
          <span className="kicker">El salón</span>
          <h2 className="mt-3">
            Dos ambientes,<br />
            <span className="accent-gradient">mil posibilidades.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Un espacio grande pensado para que la fiesta fluya: zona de juegos
            para los más chicos, salón principal para la celebración, pista de
            baile y rincones con encanto para sentarse, conversar y disfrutar.
          </p>

          <div className="mt-8 space-y-5">
            {checks.map((c) => (
              <div key={c.title} className="flex gap-4">
                <div className="shrink-0 w-9 h-9 rounded-full bg-mint flex items-center justify-center text-ink font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-display font-semibold text-lg">{c.title}</h4>
                  <p className="text-ink-soft mt-1">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
