import Link from "next/link";

type Service = {
  title: string;
  description: string;
  color: string;
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    title: "Cumpleaños infantiles",
    description:
      "El cumple de tus sueños: animación, juegos, pelotero y todo el espacio para que los chicos vivan su día.",
    color: "#EBD9EF",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 14h20l-2 14H8z" />
        <path d="M16 14V6" />
        <path d="M16 6c-3 0-3-3 0-3s3 3 0 3z" />
        <path d="M11 14v-3M21 14v-3M16 14v-3" />
      </svg>
    ),
  },
  {
    title: "Pelotero y juegos",
    description:
      "Pelotero gigante, inflables, nave espacial, sala de los pequeños y mucho más para todas las edades.",
    color: "#C7ECE8",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="11" />
        <path d="M5 16h22M16 5c3 3 3 19 0 22M16 5c-3 3-3 19 0 22" />
      </svg>
    ),
  },
  {
    title: "Catering y mesa dulce",
    description:
      "Mesa dulce, candy bar y catering completo. Sabores ricos y presentación que combina con la temática.",
    color: "#FCEEF3",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 12h16l-2 14H10z" />
        <path d="M11 12V8a5 5 0 0 1 10 0v4" />
        <circle cx="13" cy="18" r="1.2" fill="currentColor" />
        <circle cx="19" cy="18" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Decoración temática",
    description:
      "Princesas, espacio, superhéroes o lo que sueñes. Diseñamos tu temática con globos, telas y mil detalles.",
    color: "#FBEFDC",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 22 16 6l10 16z" />
        <path d="M6 22h20" />
        <path d="M11 22v-6M21 22v-6" />
      </svg>
    ),
  },
];

type Props = { id?: string };

export function Services({ id }: Props) {
  return (
    <section id={id} className="py-20 md:py-28">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="kicker">¿Qué ofrecemos?</span>
          <h2 className="mt-3">
            Una fiesta <span className="accent-gradient">a tu medida</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Desde el primer cumple hasta el evento más grande del año. Acá tenés
            todo lo necesario para que vos solo tengas que divertirte.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="bg-white rounded-[28px] p-7 shadow-soft hover:shadow-card transition-shadow"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-5 text-ink"
                style={{ background: s.color }}
              >
                <span className="block w-7 h-7">{s.icon}</span>
              </div>
              <h3 className="text-xl mb-2">{s.title}</h3>
              <p className="text-ink-soft leading-relaxed">{s.description}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-ink-soft">
          ¿Es un evento de adultos?{" "}
          <Link
            href="#contacto"
            className="font-bold text-lila-deep border-b-2 border-lila-soft hover:border-lila-deep"
          >
            Hablemos por WhatsApp →
          </Link>{" "}
          Trabajamos hasta la madrugada.
        </p>
      </div>
    </section>
  );
}
