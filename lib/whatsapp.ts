import { SITE } from "./site";

export const WA_MESSAGE =
  "¡Hola Planet Kids! Quiero info para reservar mi evento ✨";

export const waUrl = `https://wa.me/${SITE.wa}?text=${encodeURIComponent(
  WA_MESSAGE
)}`;
