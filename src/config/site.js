// Datos oficiales de contacto: único lugar donde se definen
export const COMPANY = "Turismo WJL E.I.R.L.";
export const SLOGAN = "Uniendo Familias";

export const PHONE_E164 = "51997625403";
export const PHONE_DISPLAY = "+51 997 625 403";
export const PHONE2_E164 = "51999713436";
export const PHONE2_DISPLAY = "+51 999 713 436";
export const EMAIL = "Wilsontineo764@gmail.com";
export const HOURS = "Lun–Dom · 7:00 am – 10:00 pm";

export const SOCIAL = {
  facebook: "https://www.facebook.com/share/1A71Jvfe4d/",
  instagram: "https://www.instagram.com/turismowjl",
  tiktok: "https://www.tiktok.com/@wjl_wilson",
};

/** Enlace wa.me con el mensaje ya codificado. */
export function whatsappLink(message = "Hola Turismo WJL, quisiera información.") {
  return `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(message)}`;
}

export const mapsLink = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
