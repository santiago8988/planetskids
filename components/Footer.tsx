import Link from "next/link";
import Image from "next/image";
import { waUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-cream pt-16 pb-10">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="relative w-12 h-12 rounded-full overflow-hidden bg-white/10">
                <Image src="/images/logo.png" alt="" fill sizes="48px" className="object-cover" />
              </span>
              <b className="font-display text-xl text-white">Planet Kids</b>
            </div>
            <p className="text-cream/80 max-w-[300px] text-[15px] leading-relaxed">
              Salón de eventos infantiles en Mar del Plata. Creamos momentos
              inolvidables para vos, tus hijos, amigos y familia. ✨
            </p>
          </div>

          <div>
            <h4 className="font-display text-white mb-3 text-sm uppercase tracking-[0.18em]">Sitio</h4>
            <ul className="space-y-2 text-cream/80 text-[15px]">
              <li><Link href="/" className="hover:text-white">Inicio</Link></li>
              <li><Link href="/#servicios" className="hover:text-white">Servicios</Link></li>
              <li><Link href="/#galeria" className="hover:text-white">Galería</Link></li>
              <li><Link href="/nosotros" className="hover:text-white">Nosotros</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white mb-3 text-sm uppercase tracking-[0.18em]">Visitanos</h4>
            <ul className="space-y-2 text-cream/80 text-[15px]">
              <li>{SITE.address.street}</li>
              <li>{SITE.address.city}, {SITE.address.postal.replace(/^B/, "")}</li>
              <li>Argentina</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white mb-3 text-sm uppercase tracking-[0.18em]">Contacto</h4>
            <ul className="space-y-2 text-cream/80 text-[15px]">
              <li>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp · {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Instagram · {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-2 md:justify-between text-cream/60 text-sm">
          <span>© {new Date().getFullYear()} Planet Kids · Todos los derechos reservados</span>
          <span>Salón de eventos · Mar del Plata, Argentina</span>
        </div>
      </div>
    </footer>
  );
}
