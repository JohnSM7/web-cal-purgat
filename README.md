# Cal Purgat — Web

Lloc web per al **Restaurant Cal Purgat**, al casc antic de Vilanova i la Geltrú, a tocar del Castell de la Geltrú.

Stack: **Astro 6** · TypeScript strict · **Tailwind CSS v4** (via `@tailwindcss/vite`).

## Idiomes

- `/` → Català (per defecte)
- `/es/` → Castellà

Les traduccions viuen a `src/i18n/ca.ts` i `src/i18n/es.ts`. La forma del diccionari està tipada per `Dict` (arrelada a `ca.ts`), de manera que afegir un text nou en català obliga a traduir-lo també al castellà — TypeScript se'n queixarà.

## Estructura

```
src/
  data/site.ts          # dades del negoci (telèfon, adreça, geo, schema)
  i18n/                 # ca.ts, es.ts, index.ts
  layouts/Layout.astro  # SEO + schema.org Restaurant + fonts
  components/
    Header.astro
    Hero.astro
    LaCasa.astro
    Cocina.astro
    Bodega.astro
    Galeria.astro
    Eventos.astro
    Reserva.astro
    Footer.astro
    decor/
      RomanArch.astro       # arc de mig punt (motiu romànic)
      CastleSilhouette.astro
      Wordmark.astro
  pages/
    index.astro      # CA
    es/index.astro   # ES
public/
  og-image.svg
  favicon.svg / favicon.ico
  robots.txt
```

## Disseny

- Paleta: **vi profund, terracota, pedra daurada, crema/pergamí**, accents en **or**.
- Tipografia: **Cormorant Garamond** (display) + **Inter** (sans).
- Motiu recurrent: l'**arc de mig punt** (referència al Castell de la Geltrú).
- Textures sutils tipus pedra/pergamí (SVG noise).

## Imatges

Les imatges de la galeria són **placeholders il·lustratius** (gradients amb textura). Cal substituir-los per fotografies reals del local:

1. Afegeix les imatges a `src/assets/` (Astro optimitza automàticament).
2. Edita `src/components/Galeria.astro` per usar `<Image>` d'`astro:assets` enlloc dels gradients.

## Comandes

```bash
npm run dev       # localhost:4321
npm run build     # ./dist
npm run preview   # serveix ./dist
```

## Deploy

Pensat per a **Vercel** o **Netlify**. Sortida estàtica, no cal adaptador SSR.

## TODO abans de publicar

- [ ] Afegir fotografies reals (galeria, hero, casa).
- [ ] Confirmar horari real i actualitzar `src/data/site.ts` + `src/i18n/*`.
- [ ] Donar d'alta domini i actualitzar `site.url` i el `link[rel=canonical]`.
- [ ] Substituir links de xarxes socials.
- [ ] Generar `sitemap` afegint la integració `@astrojs/sitemap` si es vol indexar més fi.
- [ ] Verificar Schema.org amb [Rich Results Test](https://search.google.com/test/rich-results).
