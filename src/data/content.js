// Contenido editable de la web. Solo información documentada del negocio.
import { whatsappLink } from "@/config/site.js";

import heroSmall from "@/assets/images/hero-ruta-mobile.webp";
import heroLarge from "@/assets/images/hero-ruta.webp";
import imgInterior from "@/assets/images/interior-asientos.webp";
import imgEncomiendas from "@/assets/images/encomiendas.webp";
import imgRutaDos from "@/assets/images/ruta-dos-unidades.webp";
import imgPlaza from "@/assets/images/flota-plaza.webp";
import imgHuarmaca from "@/assets/images/flota-huarmaca.webp";
import imgCarga from "@/assets/images/carga-lateral.webp";
import logo from "@/assets/images/logo-wjl.webp";
import logoMark from "@/assets/images/logo-wjl-emblema.webp";

export { logo, logoMark, heroSmall, heroLarge };

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Pasajeros", href: "#pasajeros" },
  { label: "Encomiendas", href: "#encomiendas" },
  { label: "Nuestras rutas", href: "#ruta" },
  { label: "Nuestra empresa", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export const cities = ["Huarmaca", "Olmos", "Chiclayo", "Lima"];

// ── Ruta (orden del recorrido)
export const routeStops = [
  { city: "Huarmaca", note: "Las 5 Esquinas · Parque Leoncio Prado" },
  { city: "Olmos", note: "Consulta el punto de abordaje por WhatsApp" },
  { city: "Chiclayo", note: "Parque de los Mecánicos" },
  { city: "Lima", note: "Consulta el punto de llegada por WhatsApp" },
];

// ── Mensajes de consulta (WhatsApp)
export const waLinks = {
  general: whatsappLink("Hola Turismo WJL, quisiera información sobre sus servicios."),
  horarios: whatsappLink("Hola Turismo WJL, quisiera consultar los horarios de salida."),
  encomiendas: whatsappLink("Hola Turismo WJL, quisiera consultar por el envío de una encomienda."),
  estado: whatsappLink("Hola Turismo WJL, quisiera consultar el estado de una encomienda."),
  giros: whatsappLink("Hola Turismo WJL, quisiera consultar por un giro."),
};

// ── Servicios principales
export const services = [
  {
    id: "pasajeros",
    name: "Transporte de pasajeros",
    text: "Viaja todos los días entre Huarmaca, Olmos, Chiclayo y Lima en combis climatizadas con asientos numerados. Revisa los horarios, elige tu fecha en el buscador y confirma tu asiento por WhatsApp.",
    facts: [
      { label: "Ruta", value: "Huarmaca – Olmos – Chiclayo – Lima" },
      { label: "Salidas", value: "Diarias, con horarios publicados Huarmaca ↔ Chiclayo" },
      { label: "Unidades", value: "Combis climatizadas, con asientos numerados" },
      { label: "Abordaje", value: "Las 5 Esquinas (Huarmaca) · Parque de los Mecánicos (Chiclayo)" },
      { label: "Reserva", value: "Consulta tu asiento por WhatsApp o llamada" },
    ],
    img: imgInterior,
    ratio: "4 / 5",
    alt: "Interior de una combi de Turismo WJL con asientos numerados",
    cta: { label: "Consultar horarios", href: waLinks.horarios },
    more: { label: "Buscar mi viaje", href: "#buscador" },
  },
  {
    id: "servicio-encomiendas",
    name: "Encomiendas",
    text: "Enviamos tus paquetes y mercadería en la misma ruta de nuestras combis: Huarmaca, Olmos, Chiclayo y Lima. Cada encomienda se registra al recibirla, se acomoda con cuidado y se asegura con red en el portaequipaje. Escríbenos por WhatsApp para coordinar el envío y consultar por tu paquete cuando lo necesites.",
    facts: [
      { label: "Cobertura", value: "Huarmaca – Olmos – Chiclayo – Lima" },
      { label: "Carga", value: "Registrada y asegurada con red" },
      { label: "Seguimiento", value: "Por WhatsApp o llamada" },
    ],
    img: imgCarga,
    ratio: "4 / 3",
    alt: "Combi de Turismo WJL con encomiendas aseguradas con red sobre el techo",
    cta: { label: "Consultar por encomiendas", href: waLinks.encomiendas },
    more: { label: "Cómo enviar", href: "#encomiendas" },
  },
];

// ── Servicio adicional (segundo nivel)
export const giros = {
  id: "giros",
  name: "Giros",
  text: "También atendemos giros. Escríbenos o llámanos para saber cómo enviar o recibir uno y conocer las condiciones.",
  cta: { label: "Consultar por giros", href: waLinks.giros },
};

// ── Salidas diarias (fuente: video institucional "horarios" de Turismo WJL)
export const departures = [
  { route: "Huarmaca → Chiclayo", times: ["4:30 am", "9:30 am", "12:30 pm", "3:00 pm"] },
  { route: "Chiclayo → Huarmaca", times: ["12:30 pm", "3:00 pm", "6:30 pm", "8:30 pm"] },
];

// ── Puntos de atención (solo los confirmados)
export const stops = [
  { city: "Huarmaca", place: "Las 5 Esquinas", detail: "Parque Leoncio Prado", mapUrl: "https://maps.app.goo.gl/x8X8T6FY3xYdd9MF8" },
  { city: "Chiclayo", place: "Parque de los Mecánicos", detail: "Esquina de la Calle San Isidro y Calle Labradores", mapUrl: "https://maps.app.goo.gl/YFJH64e1imKYNnNw7" },
];

// ── Encomiendas: cómo funciona (sin tarifas ni plazos: no están documentados)
export const encomiendaSteps = [
  { title: "Escríbenos", text: "Cuéntanos por WhatsApp el origen, el destino y qué quieres enviar." },
  { title: "Registramos tu paquete", text: "Te indicamos dónde entregarlo y las condiciones del servicio. Cada paquete se registra antes de cargarlo." },
  { title: "Viaja asegurado", text: "Lo cargamos con cuidado y lo aseguramos con red en el portaequipaje de la unidad que sale por la ruta." },
  { title: "Consulta el estado", text: "Pregunta por tu envío a los mismos números de atención hasta que llegue a su destino." },
];

// ── Por qué elegir WJL (sin cifras ni certificaciones)
export const benefits = [
  { icon: "users", title: "Atención cercana", text: "Hablas directo con el equipo de Turismo WJL, por WhatsApp o llamada." },
  { icon: "pin", title: "Conexión entre destinos", text: "Huarmaca, Olmos, Chiclayo y Lima en una misma ruta." },
  { icon: "clock", title: "Compromiso con la puntualidad", text: "Salidas diarias con horarios publicados en esta página." },
  { icon: "shield", title: "Seguridad y confianza", text: "Unidades identificadas con el nombre de la empresa y carga asegurada con red." },
  { icon: "box", title: "Pasajeros y encomiendas", text: "Viajas o envías por los mismos canales de atención." },
];

// ── Flota: fotografías reales sin editar (el recorte lo hace CSS)
export const fleet = [
  { img: imgRutaDos, w: 1080, h: 498, feature: true, type: "Combis en ruta", alt: "Dos combis de Turismo WJL en una carretera de montaña", caption: "En ruta hacia Huarmaca" },
  { img: imgHuarmaca, w: 1080, h: 504, type: "Combis y una unidad Mercedes-Benz", alt: "Combis de Turismo WJL estacionadas en una calle de Huarmaca", caption: "Unidades en Huarmaca" },
  { img: imgPlaza, w: 1080, h: 500, type: "Combis", alt: "Dos combis de Turismo WJL estacionadas junto a una plaza al amanecer", caption: "Antes de la salida" },
];

export const aboutPhoto = imgRutaDos;
export const encomiendasPhoto = imgEncomiendas;


export const address = {
  line: "Parque de los Mecánicos, esquina de la Calle San Isidro y Calle Labradores, Chiclayo",
  mapUrl: "https://maps.app.goo.gl/YFJH64e1imKYNnNw7",
};
