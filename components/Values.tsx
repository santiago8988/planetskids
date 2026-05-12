type Value = { num: string; title: string; desc: string; color: string };

const values: Value[] = [
  {
    num: "01",
    title: "Alegría",
    color: "#C7ECE8",
    desc: "Creemos que la alegría se contagia. Por eso trabajamos para que cada chico que entra al salón se sienta protagonista de su día. Las risas, los juegos y los abrazos son lo que mide el éxito de una fiesta.",
  },
  {
    num: "02",
    title: "Atención personalizada",
    color: "#EBD9EF",
    desc: "No hay dos fiestas iguales. Te escuchamos, te conocemos y armamos tu evento desde cero pensando en lo que te hace ilusión. De la temática a los sabores de la mesa dulce, todo se adapta a vos.",
  },
  {
    num: "03",
    title: "Detalle y cuidado",
    color: "#FCEEF3",
    desc: "Espacio climatizado, instalaciones seguras, decoración cuidada y un equipo que está al lado tuyo en todo momento. Para que vos solo tengas que disfrutar de tu evento.",
  },
];

export function Values() {
  return (
    <section
      className="py-20 md:py-28"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(235,217,239,0.5) 30%, rgba(199,236,232,0.45) 100%)",
      }}
    >
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="kicker">Lo que nos mueve</span>
          <h2 className="mt-3">
            Nuestros <span className="accent-gradient">valores</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Las tres cosas que están en el centro de todo lo que hacemos.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <article
              key={v.num}
              className="bg-white rounded-[28px] p-8 shadow-soft hover:shadow-card transition-shadow"
            >
              <div
                className="inline-flex items-center justify-center w-14 h-14 rounded-full font-display font-bold text-xl text-ink mb-5"
                style={{ background: v.color }}
              >
                {v.num}
              </div>
              <h3 className="text-2xl mb-3">{v.title}</h3>
              <p className="text-ink-soft leading-relaxed">{v.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
