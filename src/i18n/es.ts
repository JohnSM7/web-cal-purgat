import type { Dict } from "./ca";

export const es: Dict = {
  locale: "es",
  htmlLang: "es",
  altLocale: "ca",
  altPath: "/",
  meta: {
    title: "Cal Purgat — Restaurante en Vilanova i la Geltrú",
    description:
      "Cocina catalana y mediterránea en el corazón del casco antiguo de Vilanova i la Geltrú. Cinco mesas, terraza y una bodega con más de 500 vinos.",
    keywords:
      "Cal Purgat, restaurante Vilanova i la Geltrú, cocina catalana, tapas, chuletón, Penedès, Castell de la Geltrú",
  },
  nav: {
    casa: "La casa",
    cuina: "Cocina",
    bodega: "Bodega",
    galeria: "Galería",
    eventos: "Eventos",
    reserva: "Reserva",
    langSwitch: "CA",
    langSwitchAria: "Català",
  },
  hero: {
    eyebrow: "Vilanova i la Geltrú · Casco antiguo",
    titleTop: "Cal",
    titleBottom: "Purgat",
    subtitle: "Cocina catalana al pie del Castell de la Geltrú",
    description:
      "Cinco mesas, una terraza y una bodega que no se acaba.",
    cta: "Reservar mesa",
    secondary: "Ver la cocina",
    plate: "Desde hace años, junto a la piedra antigua.",
  },
  casa: {
    eyebrow: "La casa",
    title: "Una mesa en el casco antiguo",
    body:
      "En el corazón de Vilanova i la Geltrú, junto al Castell de la Geltrú, hay una casa pequeña donde los buenos días son los que se pasan a la mesa. Cal Purgat es cocina mediterránea hecha con el tiempo que pide. Recetas de aquí con toques de allá, servidas por Ramon y su equipo en apenas cinco mesas y una terraza.",
    detail: "Reservar con antelación siempre es buena idea.",
    facts: [
      { label: "Mesas", value: "5" },
      { label: "Terraza", value: "Sí" },
      { label: "Años abiertos", value: "+10" },
      { label: "Junto al", value: "Castillo" },
    ],
  },
  cuina: {
    eyebrow: "La mesa",
    title: "Lo que cocinamos",
    lead:
      "Carta breve, producto escogido, mano firme. Mediterránea con raíz catalana y alguna licencia que no estorba. Estos no faltan nunca — el resto cambia con el mercado.",
    note: "Opciones veganas, vegetarianas y sin gluten. Pídenoslo siempre.",
    dishes: [
      {
        category: "Carnes",
        name: "Chuletón a la brasa",
        body: "Carne madurada, brasa lenta, sal en escamas y piquillos. Nuestra apuesta segura.",
      },
      {
        category: "Carnes",
        name: "Cochinillo crujiente",
        body: "Piel bien tostada y carne que se deshace. Servido con compota de manzana.",
      },
      {
        category: "Para empezar",
        name: "Pa amb tomàquet",
        body: "Pan tostado con tomate del Penedès, aceite virgen y sal. Y si quieres, anchoas del Cantábrico.",
      },
      {
        category: "Para compartir",
        name: "Cecina y quesos",
        body: "Cecina de León, selección de quesos curados y pa amb tomàquet. Para ir picando.",
      },
      {
        category: "Ensaladas",
        name: "Ensalada importante",
        body: "Burrata, jamón ibérico, brotes de temporada y un toque de cremoso balsámico.",
      },
      {
        category: "Postres",
        name: "Coulant de chocolate",
        body: "Tierno por fuera, líquido por dentro. Acompañado de helado de vainilla.",
      },
    ],
  },
  bodega: {
    eyebrow: "La bodega",
    title: "Más de quinientas referencias",
    body:
      "En pleno Penedès, nuestra carta de vinos es una invitación al viaje. El clásico, el raro y el que aún no conoces. Pide consejo: nos encanta acompañarte hasta el maridaje perfecto.",
    statValue: "500+",
    statLabel: "vinos en carta",
    pillars: ["Penedès", "Priorat", "Empordà", "Rioja", "Francia", "Italia"],
  },
  galeria: {
    eyebrow: "La casa por dentro",
    title: "Ven y siéntate",
    intro:
      "Cinco mesas, paredes rojas, una estantería larga de vinos. La puerta da al casco antiguo; por dentro, a una sobremesa.",
    captions: [
      "La puerta — Carrer Arquebisbe Armanyà",
      "La estantería",
      "Una sobremesa con vinos",
      "La barra",
    ],
    creditsNote: "Fotografía de la calle por Pimore (CC BY-SA 4.0). El resto, Cal Purgat.",
  },
  eventos: {
    eyebrow: "Eventos",
    title: "Celebraciones y cenas privadas",
    body:
      "Tenemos un reservado para cumpleaños, cenas de empresa y fiestas familiares. Cuéntanos lo que tienes en mente y montamos la velada contigo.",
    cta: "Consúltanos",
    bullets: [
      "Reservados hasta 20 comensales",
      "Menús a medida con maridaje",
      "Disponible mediodía y noche",
    ],
  },
  reserva: {
    eyebrow: "Reserva",
    title: "Ven a Cal Purgat",
    description:
      "Somos pequeños, así que las reservas se llenan rápido. Llámanos y te encontraremos un sitio.",
    addressLabel: "Dónde estamos",
    phoneLabel: "Llámanos",
    hoursLabel: "Horario",
    hoursValue: "De martes a domingo",
    hoursMidday: "Mediodía 13:00 – 16:00",
    hoursNight: "Noche 20:00 – 23:30",
    hoursNote: "Cerrado los lunes. Confirma el día por teléfono.",
    cta: "Llamar ahora",
    mapsCta: "Ver en Google Maps",
  },
  footer: {
    tagline:
      "Cocina catalana en el casco antiguo de Vilanova i la Geltrú, junto al Castell de la Geltrú.",
    rights: "Todos los derechos reservados.",
    legal: "Aviso legal",
    privacy: "Privacidad",
    cookies: "Cookies",
    creditsTitle: "Créditos fotografías",
    creditsBody:
      "Fotografías del local y los platos: Cal Purgat, usadas con permiso. Foto de la calle publicada en Wikimedia Commons bajo Creative Commons.",
    poweredBy: "Hecho por",
  },
};
