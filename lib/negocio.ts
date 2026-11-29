// Datos del negocio en un solo lugar, para editarlos fácil.
// Fuentes: bio de Instagram (@globaldcarwash1) y ficha de Google Maps (consultadas 28/11/2026).

export const NEGOCIO = {
  nombre: "Global D Car Wash",
  direccion: "José Arenales 1645",
  zona: "Cruce Varela, Florencio Varela",
  cp: "B1888, Buenos Aires",
  horario: "Lunes a domingo · 9:00 a 18:00 hs",
  telefono: "011 2668-0833",
  telefonoHref: "tel:+541126680833",
  whatsapp: "https://wa.me/qr/DZ2K2RF3O6RUC1",
  // Número para mensajes armados. Sale del teléfono de Google Maps: confirmar que es el WhatsApp del lavadero.
  whatsappNumero: "5491126680833",
  instagram: "https://www.instagram.com/globaldcarwash1/",
  instagramUser: "@globaldcarwash1",
  maps: "https://www.google.com/maps/place/Lavadero+GlobalD/@-34.7830911,-58.2612737,17z",
  comoLlegar: "https://www.google.com/maps/dir/?api=1&destination=-34.7830911,-58.2612737",
  rating: "4,1",
  reseñas: 12,
};

// Precios de referencia (cartel del lavadero, agosto 2026). Confirmar con el dueño.
/** Precios del cartel de Instagram (nov-2026). */
export const PRECIOS = {
  auto: "$16.000",
  moto: "$12.000",
  camioneta: "$19.000",
  utilitario: "$19.000",
  altaGama: "$25.000",
  /** Limpieza de interior completo (flyer, nov-2026). */
  interior: "$80.000",
};

/** Link de WhatsApp con un mensaje ya escrito. */
export function waLink(mensaje: string) {
  return `https://wa.me/${NEGOCIO.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
}

export const RESEÑA_GOOGLE = NEGOCIO.maps;
