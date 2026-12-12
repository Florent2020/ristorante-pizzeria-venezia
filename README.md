# Ristorante Venezia

Versioni React i dizajnit të fundit të Ristorante Venezia. Përmbajtja e faqes është në gjermanisht, për klientët e restorantit në Bonfeld.

## Hape në kompjuter

Shpaketo ZIP-in dhe hape terminalin brenda folderit `venezia-react`. Rekomandohet Node.js 22 LTS ose 24 LTS.

```bash
npm ci
npm start
```

Hape <http://localhost:3000>. Për build-in e prodhimit:

```bash
npm run build
```

## Organizimi

- `src/pages/` — Home, About, Menu, Gallery, Contact dhe 404; çdo faqe ka Styled Components në të njëjtin skedar me JSX-in e vet.
- `src/components/` — Header, Footer, Logo, Button dhe komponentët e përbashkët; secili me stilet në skedarin e vet.
- `src/App.jsx` — React Router, lëvizja në krye të faqes dhe stilet bazë të dokumentit (fontet, reset dhe ngjyrat). Nuk ka skedarë të ndarë CSS, Tailwind apo theme object.
- `src/data/` — Të dhënat e restorantit, kategoritë e menusë dhe pjatat.
- `public/` — Logoja, fotot dhe fontet lokale, me licencat e fonteve në `public/fonts/`.

## Publikimi

Ky projekt përdor Create React App. Build-i ruhet në `build/`. Për Vercel dhe Netlify, projekti përfshin rregullat SPA që mundësojnë hapjen direkte të nënfaqeve. Në host tjetër, konfiguroje që rrugët e aplikacionit të kthehen te `index.html`, duke ruajtur shërbimin normal të aseteve. Nuk ka backend: rezervimi bëhet në telefon, adresa hap Google Maps dhe menuja e plotë hap PDF-in zyrtar.

Logoja dhe fotot e ambienteve janë marrë nga faqja e restorantit. Kontrollo lejen e përdorimit para publikimit. Fotografitë e katër pjatave të përzgjedhura janë ilustrime të gjeneruara me AI dhe janë shënuar si të tilla në faqe. Verifiko menunë, çmimet dhe orarin me restorantin para publikimit.
