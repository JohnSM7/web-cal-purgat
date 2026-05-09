export const ca = {
  locale: "ca",
  htmlLang: "ca",
  altLocale: "es",
  altPath: "/es/",
  meta: {
    title: "Cal Purgat — Restaurant a Vilanova i la Geltrú",
    description:
      "Cuina catalana i mediterrània al cor del casc antic de Vilanova i la Geltrú. Cinc taules, una terrassa i una bodega amb més de 500 vins.",
    keywords:
      "Cal Purgat, restaurant Vilanova i la Geltrú, cuina catalana, tapes, xuletó, Penedès, Castell de la Geltrú",
  },
  nav: {
    casa: "La casa",
    cuina: "Cuina",
    bodega: "Bodega",
    galeria: "Galeria",
    eventos: "Esdeveniments",
    reserva: "Reserva",
    langSwitch: "ES",
    langSwitchAria: "Castellà",
  },
  hero: {
    eyebrow: "Vilanova i la Geltrú · Casc antic",
    titleTop: "Cal",
    titleBottom: "Purgat",
    subtitle: "Cuina catalana al peu del Castell de la Geltrú",
    description:
      "Cinc taules, una terrassa i una bodega que no s'acaba.",
    cta: "Reserva taula",
    secondary: "Veure la cuina",
    plate: "Des de fa anys, a tocar de la pedra antiga.",
  },
  casa: {
    eyebrow: "La casa",
    title: "Una taula al casc antic",
    body:
      "Al cor de Vilanova i la Geltrú, a tocar del Castell de la Geltrú, hi ha una casa petita on els bons dies són els que es passen a taula. Cal Purgat és cuina mediterrània feta amb el temps que demana. Receptes d'aquí amb tocs d'enllà, servides per en Ramon i el seu equip a només cinc taules i una terrassa.",
    detail: "Reservar amb antelació és sempre bona idea.",
    facts: [
      { label: "Mesas", value: "5" },
      { label: "Terrassa", value: "Sí" },
      { label: "Anys obert", value: "+10" },
      { label: "A tocar del", value: "Castell" },
    ],
  },
  cuina: {
    eyebrow: "La taula",
    title: "El que cuinem",
    lead:
      "Carta breu, producte triat, mà ferma. Mediterrània amb arrel catalana i alguna llicència que no fa nosa. Aquests són els que mai falten — la resta canvia amb el mercat.",
    note: "Opcions veganes, vegetarianes i sense gluten. Demana'ns sempre.",
    dishes: [
      {
        category: "Carns",
        name: "Xuletó a la brasa",
        body: "Carn madurada, brasa lenta, sal en escames i pebrot del piquillo. La nostra aposta segura.",
      },
      {
        category: "Carns",
        name: "Cotxinillo cruixent",
        body: "Pell ben torrada i carn que es desfà. Servit amb compota de poma.",
      },
      {
        category: "Per començar",
        name: "Pa amb tomàquet",
        body: "Pa torrat amb tomata del Penedès, oli verge i sal. I si vols, anxoves del Cantàbric.",
      },
      {
        category: "Per compartir",
        name: "Cecina i formatges",
        body: "Cecina de Lleó, selecció de formatges curats i pa amb tomàquet. Per anar fent.",
      },
      {
        category: "Amanides",
        name: "Amanida importante",
        body: "Burrata, pernil ibèric, brots de temporada i una mica de cremós balsàmic.",
      },
      {
        category: "Postres",
        name: "Coulant de xocolata",
        body: "Tendre per fora, líquid per dins. Acompanyat de gelat de vainilla.",
      },
    ],
  },
  bodega: {
    eyebrow: "La bodega",
    title: "Més de cinc-centes referències",
    body:
      "Al cor del Penedès, la nostra carta de vins és una invitació al viatge. El clàssic, el rar, i el que encara no coneixes. Demana consell: ens encanta acompanyar-te fins al maridatge perfecte.",
    statValue: "500+",
    statLabel: "vins a la carta",
    pillars: ["Penedès", "Priorat", "Empordà", "Rioja", "França", "Itàlia"],
  },
  galeria: {
    eyebrow: "La casa per dins",
    title: "Vine i seu-te",
    intro:
      "Cinc taules, parets vermelles, un prestatge llarg de vins. La porta dóna al casc antic; per dins, a una sobretaula.",
    captions: [
      "La porta — Carrer Arquebisbe Armanyà",
      "El prestatge",
      "Una sobretaula amb vins",
      "La barra",
    ],
    creditsNote: "Fotografia del carrer per Pimore (CC BY-SA 4.0). La resta, Cal Purgat.",
  },
  eventos: {
    eyebrow: "Esdeveniments",
    title: "Celebracions i sopars privats",
    body:
      "Tenim un reservat per a aniversaris, sopars d'empresa i festes familiars. Parla'ns del que tens al cap i muntem la vetllada amb tu.",
    cta: "Consulta'ns",
    bullets: [
      "Reservats per a fins a 20 comensals",
      "Menús a mida amb maridatge",
      "Disponible migdia i nit",
    ],
  },
  reserva: {
    eyebrow: "Reserva",
    title: "Vine a Cal Purgat",
    description:
      "Som petits, així que les reserves omplen ràpid. Truca'ns i et trobarem un lloc.",
    addressLabel: "On som",
    phoneLabel: "Truca'ns",
    hoursLabel: "Horari",
    hoursValue: "De dimarts a diumenge",
    hoursMidday: "Migdia 13:00 – 16:00",
    hoursNight: "Nit 20:00 – 23:30",
    hoursNote: "Tancat dilluns. Confirma el dia per telèfon.",
    cta: "Trucar ara",
    mapsCta: "Veure a Google Maps",
  },
  footer: {
    tagline:
      "Cuina catalana al casc antic de Vilanova i la Geltrú, a tocar del Castell de la Geltrú.",
    rights: "Tots els drets reservats.",
    legal: "Avís legal",
    privacy: "Privacitat",
    cookies: "Cookies",
    creditsTitle: "Crèdits fotografies",
    creditsBody:
      "Fotografies del local i dels plats: Cal Purgat, usades amb permís. Foto del carrer publicada a Wikimedia Commons sota Creative Commons.",
    poweredBy: "Fet per",
  },
};

export type Dict = typeof ca;
