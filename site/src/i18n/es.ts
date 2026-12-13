// Spanish copy (US Hispanic business audience: "renta de autos", "flota").
// Typed against the English dictionary, so a missing or extra key fails the type check.
// Have a native speaker review before launch.
import type { Dictionary } from "./en";

export const es: Dictionary = {
  meta: {
    title: "Smart Auto Workforce Solutions | Soluciones de personal automotriz",
    titleTemplate: "%s | Smart Auto Workforce Solutions",
    description:
      "Smart Auto ofrece soluciones especializadas de personal automotriz para operaciones de renta de autos, aeropuertos y flotas: limpieza y preparación de vehículos, movimiento de flota, apoyo de inventario, atención al cliente y personal flexible.",
  },
  common: {
    skipToContent: "Saltar al contenido",
    homeLabel: "Smart Auto Workforce Solutions, inicio",
    talkToTeam: "Hable con nuestro equipo",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mainNav: "Principal",
    mobileNav: "Móvil",
    language: "Idioma",
    placeholder: "Marcador",
    kinds: { Photo: "Foto", Video: "Video", Illustration: "Ilustración", Logo: "Logotipo" },
    illustrative: "Ilustrativo",
    animatedIllustration: "Ilustración animada",
  },
  announcement: {
    title: "Se acerca la temporada alta. ¿Está listo su personal?",
    text: "Limpieza de vehículos, movimiento de flota y atención al cliente, con personal según su demanda.",
    cta: "Planifique su cobertura",
  },
  solutions: {
    "vehicle-cleaning-preparation": {
      title: "Limpieza y preparación de vehículos",
      short: "Limpieza interior y exterior, aspirado, preparación de vehículos y apoyo para dejarlos listos para la renta.",
      cta: "Ver limpieza de vehículos",
      imageBrief: "Equipo detallando el interior de vehículos en una línea de limpieza",
      tagline: "Limpieza interior y exterior",
    },
    "fleet-movement": {
      title: "Movimiento de flota",
      short: "Traslado de vehículos, transferencias de flota, preparación de la línea de entrega, organización del lote y reubicación.",
      cta: "Ver movimiento de flota",
      imageBrief: "Conductores acomodando vehículos en la línea de entrega de un aeropuerto",
      tagline: "Traslado de vehículos",
    },
    "inventory-support": {
      title: "Apoyo de inventario",
      short: "Conteo de vehículos, verificación de inventario, inspecciones y organización de la flota.",
      cta: "Ver apoyo de inventario",
      imageBrief: "Empleado contando y revisando vehículos en un estacionamiento",
      tagline: "Conteo de vehículos",
    },
    "customer-guest-services": {
      title: "Atención al cliente",
      short: "Recepción de clientes, orientación y otro apoyo operativo de cara al cliente.",
      cta: "Ver atención al cliente",
      imageBrief: "Recepcionista ayudando a un viajero en una agencia de renta",
      tagline: "Recepción de clientes",
    },
    "flexible-workforce": {
      title: "Soluciones de personal flexible",
      short: "Personal de temporada, mano de obra general, proyectos especiales y asignación de personal según cambien las necesidades.",
      cta: "Ver personal flexible",
      imageBrief: "Equipo de temporada en una reunión al inicio de un turno de alta demanda",
      tagline: "Personal de temporada",
    },
  },
  nav: {
    solutions: { label: "Soluciones", intro: ["Cómo Smart Auto ofrece ", "resultados", " para operaciones de renta"] },
    approach: {
      label: "Nuestro enfoque",
      intro: ["Cómo ", "gestionamos", " su personal"],
      items: ["El enfoque Smart Auto", "Modelo de personal flexible", "Desempeño y responsabilidad"],
    },
    company: {
      label: "Empresa",
      intro: ["Conozca más ", "sobre", " Smart Auto"],
      items: ["Acerca de Smart Auto", "Industrias que atendemos", "Contacto"],
    },
    careers: {
      label: "Empleos",
      intro: ["El buen trabajo empieza con ", "buena gente", ""],
      items: ["Vacantes", "Por qué trabajar con nosotros", "Postúlese ahora"],
    },
  },
  hero: {
    titleBefore: "Su flota no espera.",
    titleAccent: "Su personal tampoco.",
    text: "Cuando se acumulan las devoluciones y crece la fila en el mostrador, Smart Auto coloca limpiadores, conductores y encargados de lote capacitados justo donde los necesita.",
    primaryCta: "Conozca nuestras soluciones",
    secondaryCta: "Hablemos",
    eyebrow: "Más que personal",
    chips: ["Limpieza de vehículos", "Movimiento de flota", "Atención al cliente"],
    sceneLabel: "Ilustración animada de una línea de entrega de renta: autos que llegan y se estacionan, un auto que sale y un miembro del equipo limpiando un auto en el área de lavado.",
  },
  flex: {
    titleBefore: "Un personal que ",
    words: ["se ajusta", "crece", "se adapta"],
    titleAfter: " a la demanda.",
    cards: [
      { title: "Temporada alta", text: "Cobertura adicional para vacaciones de primavera, viajes de verano y días festivos." },
      { title: "Picos por eventos", text: "Personal con poco aviso cuando convenciones, partidos o el clima aumentan el volumen." },
      { title: "Volumen inesperado", text: "Reemplazos rápidos cuando se disparan las devoluciones o falta personal en un turno." },
      { title: "Proyectos especiales", text: "Equipos para retiros de flota, transferencias, auditorías y aperturas de nuevas sucursales." },
    ],
    cta: "Ver soluciones de personal flexible",
  },
  approach: {
    before: "El enfoque Smart Auto está diseñado para ",
    accent: "mantener su flota en movimiento",
    intro: "Un proceso sencillo y repetible que conecta a las personas adecuadas con su operación y mantiene la cobertura alineada con la demanda.",
    step: "Paso",
    steps: [
      { title: "Entender", text: "Identificar los requisitos del cliente y las necesidades operativas." },
      { title: "Reclutar", text: "Conseguir el personal adecuado para cada asignación." },
      { title: "Asignar", text: "Brindar cobertura de personal según la demanda operativa." },
      { title: "Gestionar", text: "Apoyar el desempeño del personal y la consistencia del servicio." },
      { title: "Adaptar", text: "Ajustar el personal a medida que cambian las necesidades del negocio." },
    ],
    note: "Pasos del proceso mostrados para revisión; deben confirmarse con Smart Auto antes de publicarse.",
  },
  banner: {
    title: "Hecho para rendir. Diseñado para responder.",
    text: "Asistencia, productividad, calidad y consistencia, gestionadas en cada turno.",
    cta: "Conozca nuestro enfoque",
    imageAlt: "Un supervisor y un líder de equipo de Smart Auto recorren la línea de entrega mientras el equipo prepara los vehículos",
  },
  solutionsSection: {
    before: "Soluciones de personal para cada etapa del ",
    accent: "ciclo de renta",
    intro: "Desde el carril de devolución hasta la línea de entrega, Smart Auto aporta las personas detrás de cada paso de su operación.",
  },
  industries: {
    before: "Dónde Smart Auto genera ",
    accent: "impacto",
    intro: "Smart Auto está pensado para operaciones automotrices donde la preparación de los vehículos y la confiabilidad del personal definen directamente la experiencia del cliente.",
    lead: "Industrias y puestos que apoyamos:",
    industriesTitle: "Industrias",
    rolesTitle: "Puestos que cubrimos",
    industryItems: ["Empresas de renta de autos", "Agencias de renta de autos en aeropuertos", "Operaciones de flotas automotrices"],
    roleItems: [
      "Limpiadores y detallistas de vehículos",
      "Conductores y choferes de traslado",
      "Encargados de lote y línea de entrega",
      "Apoyo de inventario y registro",
      "Recepcionistas de clientes",
      "Mano de obra general",
    ],
    cta: "Ver industrias",
  },
  cta: {
    title: "¿Listo para formar un mejor equipo?",
    text: "Armemos una cobertura a la medida de su operación y su demanda.",
    button: "Hable con nuestro equipo",
  },
  footer: {
    blurb: "Soluciones de personal automotriz para operaciones de renta de autos, aeropuertos y flotas.",
    contactPending: "Dirección, teléfono y correo electrónico por agregar.",
    copyright: "© 2026 Smart Auto Workforce Solutions. Todos los derechos reservados.",
    legal: ["Política de privacidad", "Términos de uso", "Declaración de accesibilidad"],
  },
};
