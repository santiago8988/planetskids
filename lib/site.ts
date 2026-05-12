export const SITE = {
  url: "https://planetkids.com.ar",
  name: "Planet Kids",
  shortDescription: "Salón de eventos infantiles en Mar del Plata",
  description:
    "Planet Kids — Salón de eventos infantiles en Mar del Plata. Pelotero, juegos, decoración temática, catering y mesa dulce. Creamos momentos inolvidables.",
  phone: "+542235253837",
  phoneDisplay: "0223 525-3837",
  wa: "5492235253837",
  instagram: "https://www.instagram.com/planetkids_salon/",
  instagramHandle: "@planetkids_salon",
  address: {
    street: "La Rioja 3549",
    city: "Mar del Plata",
    region: "Buenos Aires",
    postal: "B7600",
    country: "AR",
  },
  geo: { lat: -38.0023, lng: -57.5575 },
  hours: [
    { days: ["Mo", "Tu", "We", "Th", "Fr", "Sa"], open: "09:00", close: "21:00" },
    { days: ["Su"], open: "13:00", close: "20:00" },
  ],
  hoursDisplay: [
    "Lun a Sáb · 9:00 a 21:00",
    "Dom · 13:00 a 20:00",
    "Eventos de adultos: hasta la madrugada",
  ],
} as const;
