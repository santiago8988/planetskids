type Star = {
  top: string;
  left?: string;
  right?: string;
  size: number;
  color: string;
  delay: 0 | 1 | 2 | 3;
};

const heroStars: Star[] = [
  { top: "8%", left: "6%", size: 28, color: "#C9A0D1", delay: 0 },
  { top: "22%", right: "10%", size: 22, color: "#6FCFC6", delay: 1 },
  { top: "60%", left: "48%", size: 24, color: "#F4C9D9", delay: 2 },
  { top: "78%", right: "20%", size: 18, color: "#C9A0D1", delay: 3 },
];

const pageHeroStars: Star[] = [
  { top: "20%", left: "8%", size: 24, color: "#C9A0D1", delay: 0 },
  { top: "30%", right: "10%", size: 20, color: "#6FCFC6", delay: 2 },
  { top: "70%", left: "22%", size: 18, color: "#F4C9D9", delay: 1 },
];

const delayClass = ["", "twinkle-d1", "twinkle-d2", "twinkle-d3"] as const;

type Props = { variant?: "hero" | "pageHero" };

export function TwinkleStars({ variant = "hero" }: Props) {
  const stars = variant === "hero" ? heroStars : pageHeroStars;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((s, i) => (
        <svg
          key={i}
          className={`twinkle ${delayClass[s.delay]} absolute`}
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: s.size,
            height: s.size,
          }}
          viewBox="0 0 30 30"
        >
          <path
            d="M15 0 L17 13 L30 15 L17 17 L15 30 L13 17 L0 15 L13 13 Z"
            fill={s.color}
          />
        </svg>
      ))}
    </div>
  );
}
