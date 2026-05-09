export interface PhotoCredit {
  file: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export const photoCredits: PhotoCredit[] = [
  {
    file: "Carrer de l'Arquebisbe Armanyà",
    author: "Pimore",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Carrer_de_l%27Arquebisbe_Armanya.jpg",
  },
  {
    file: "Castell de la Geltrú al vespre",
    author: "Kasls Kasls",
    license: "Google Maps · ús editorial",
    licenseUrl:
      "https://maps.google.com/help/legalnotices_maps/",
    sourceUrl:
      "https://www.google.com/maps/place/Castell+de+la+Geltr%C3%BA/@41.22689,1.72782,3a,75y,90t/",
  },
];
