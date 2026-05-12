"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { waUrl } from "@/lib/whatsapp";
import { WaIcon } from "./icons/Wa";

const links = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#galeria", label: "Galería" },
  { href: "/nosotros", label: "Nosotros" },
];

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-ink hover:bg-cream-warm transition"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setOpen(false)}
            className="absolute inset-0 w-full h-full bg-ink/50 cursor-default"
          />
          <div
            className="absolute top-0 left-0 right-0 rounded-b-[34px] shadow-card pt-3 pb-7 px-5"
            style={{ backgroundColor: "#FDF7EE" }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-display font-semibold text-base text-ink-soft uppercase tracking-[0.18em] text-xs">
                Menú
              </span>
              <button
                type="button"
                aria-label="Cerrar menú"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full text-ink hover:bg-cream-warm transition"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-ink/8">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="font-display text-xl font-semibold text-ink hover:text-lila-deep py-4 transition"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa w-full mt-5"
              onClick={() => setOpen(false)}
            >
              <WaIcon size={20} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
