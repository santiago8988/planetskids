import { waUrl } from "@/lib/whatsapp";
import { WaIcon } from "./icons/Wa";

type Variant = "primary" | "ghost" | "wa" | "nav" | "big";

const variantClass: Record<Variant, string> = {
  primary: "btn btn-primary",
  ghost: "btn btn-ghost",
  wa: "btn btn-wa",
  nav: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint text-ink font-semibold text-sm shadow-soft hover:bg-mint-deep hover:text-white transition",
  big: "inline-flex items-center gap-3 px-7 py-5 rounded-full bg-wa text-white font-semibold text-lg shadow-[0_24px_60px_-22px_rgba(37,211,102,0.6)] hover:brightness-110 transition",
};

type Props = {
  variant?: Variant;
  className?: string;
  withIcon?: boolean;
  iconSize?: number;
  children: React.ReactNode;
};

export function WaButton({
  variant = "primary",
  className = "",
  withIcon = true,
  iconSize = 20,
  children,
}: Props) {
  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClass[variant]} ${className}`.trim()}
      aria-label="Escribinos por WhatsApp"
    >
      {withIcon && <WaIcon size={iconSize} />}
      <span>{children}</span>
    </a>
  );
}
