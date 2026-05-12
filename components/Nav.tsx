import Link from "next/link";
import Image from "next/image";
import { waUrl } from "@/lib/whatsapp";
import { WaIcon } from "./icons/Wa";
import { MobileDrawer } from "./MobileDrawer";

type Props = { activePath?: "home" | "nosotros" };

export function Nav({ activePath = "home" }: Props) {
  const linkBase =
    "font-display font-medium text-ink/85 hover:text-ink transition";
  return (
    <header className="sticky top-0 z-40 bg-cream/85 backdrop-blur-md border-b border-ink/5">
      <div className="container-x flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative w-11 h-11 rounded-full overflow-hidden bg-cream-warm">
            <Image
              src="/images/logo.png"
              alt="Planet Kids"
              fill
              sizes="44px"
              className="object-cover"
            />
          </span>
          <span className="font-display font-semibold leading-tight text-ink">
            <span className="block text-[15px]">Planet</span>
            <span className="block text-[15px] -mt-1">Kids</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          <Link href="/#servicios" className={linkBase}>Servicios</Link>
          <Link href="/#galeria" className={linkBase}>Galería</Link>
          <Link
            href="/nosotros"
            className={`${linkBase} ${activePath === "nosotros" ? "text-lila-deep" : ""}`}
            aria-current={activePath === "nosotros" ? "page" : undefined}
          >
            Nosotros
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mint text-ink font-display font-semibold text-sm shadow-soft hover:bg-mint-deep hover:text-white transition"
          >
            <WaIcon size={16} />
            <span>WhatsApp</span>
          </a>
        </nav>

        <MobileDrawer />
      </div>
    </header>
  );
}
