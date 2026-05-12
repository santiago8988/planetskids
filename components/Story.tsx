import Image from "next/image";

export function Story() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <div className="relative aspect-[4/5] w-full rounded-[32px] overflow-hidden shadow-card">
            <Image
              src="/images/salon-elegante.webp"
              alt="Salón principal de Planet Kids decorado"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -top-6 -left-4 sm:-left-8 w-36 h-36 rounded-full bg-mint text-ink flex flex-col items-center justify-center text-center shadow-card rotate-[-6deg] p-3">
            <span className="text-xs uppercase tracking-widest opacity-80">✨</span>
            <b className="font-display text-sm leading-tight mt-1">
              Mar del Plata<br />desde hace años
            </b>
          </div>
        </div>

        <div>
          <span className="kicker">Nuestra historia</span>
          <h2 className="mt-3">
            Nacimos para crear<br />
            <span className="accent-gradient">recuerdos.</span>
          </h2>
          <div className="mt-6 space-y-5 text-lg text-ink-soft leading-relaxed">
            <p>
              Planet Kids nació en Mar del Plata con una idea simple pero
              enorme: que ningún cumple, ningún festejo y ninguna familia
              tenga que conformarse con menos. Queríamos un lugar donde los
              chicos pudieran ser chicos, donde los grandes pudieran relajarse,
              y donde cada detalle —desde la decoración hasta la mesa dulce—
              estuviera pensado para que la fiesta sea inolvidable.
            </p>
            <p>
              Con los años nos fuimos especializando en eventos infantiles,
              sumando un pelotero gigante, una nave espacial, sala de los más
              chicos, inflables y un salón principal que se transforma según la
              temática que sueñes. Y aunque amamos los cumples, también abrimos
              las puertas a eventos de adultos: cumpleaños, despedidas,
              festejos que se estiran hasta la madrugada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
