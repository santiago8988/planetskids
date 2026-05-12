import { WaButton } from "./WaButton";

type Props = {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  ctaLabel: string;
};

export function ContactBand({ id, eyebrow, title, lead, ctaLabel }: Props) {
  return (
    <section id={id} className="py-16 md:py-24">
      <div className="container-x">
        <div
          className="rounded-[34px] md:rounded-[48px] px-7 py-12 md:px-16 md:py-20 text-white relative overflow-hidden"
          style={{
            background:
              "linear-gradient(125deg, #3FA8A0 0%, #A87BB4 55%, #C9A0D1 100%)",
          }}
        >
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-xs font-extrabold text-white/85">
                {eyebrow}
              </span>
              <h2 className="mt-3 text-white">{title}</h2>
              <p className="mt-5 text-white/90 text-lg leading-relaxed max-w-xl">
                {lead}
              </p>
            </div>
            <div className="md:text-center">
              <WaButton variant="big" iconSize={22}>
                {ctaLabel}
              </WaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
