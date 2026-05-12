import { waUrl } from "@/lib/whatsapp";
import { WaIcon } from "./icons/Wa";

export function WhatsAppFab() {
  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="wa-pulse fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30 inline-flex items-center justify-center w-[62px] h-[62px] rounded-full bg-wa text-white shadow-[0_18px_40px_-12px_rgba(37,211,102,0.65)] hover:brightness-110 transition"
    >
      <WaIcon size={30} />
    </a>
  );
}
