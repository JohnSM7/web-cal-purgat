export const site = {
  name: "Cal Purgat",
  legalName: "Restaurant Cal Purgat",
  phone: "+34 938 14 21 45",
  phoneCallable: "+34938142145",
  email: "info@calpurgat.com",
  url: "https://calpurgat.com",
  address: {
    street: "Carrer Arquebisbe Armanyà, 8",
    city: "Vilanova i la Geltrú",
    region: "Barcelona",
    postal: "08800",
    country: "ES",
    countryName: "Espanya",
  },
  geo: {
    lat: 41.226804,
    lng: 1.7274512,
  },
  cuisine: ["Mediterrània", "Catalana", "Tapes"],
  priceRange: "€€",
  rating: 4.7,
  ratingCount: 1810,
  hoursServed: {
    days: "Dt – Dg",
    midday: "13:00 – 16:00",
    night: "20:00 – 23:30",
    closed: "Dilluns",
  },
  social: {
    googleMaps:
      "https://www.google.com/maps/place/Restaurant+Cal+purgat/@41.226804,1.7274512,17z",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
  founders: ["Ramon"],
} as const;

export type Site = typeof site;
