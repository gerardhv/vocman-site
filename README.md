# Vocman – commerciële website

Statische Astro-site (Astro 7) in het Nederlands en Engels voor Vocman, software voor thesaurusbeheer en vocabulairebeheer (thesaurus, taxonomie, waardelijst/codelijst, begrippenkader volgens NL-SBB, business glossary). Geen externe scripts, fonts of trackers: alles wordt vanaf de eigen server geladen, zodat de site op elke Europese (soevereine) host kan draaien.

## Starten

```bash
npm install
npm run dev       # http://localhost:4321/nl/
npm run build     # statische site in dist/
npm run preview
```

`dist/` is gewone HTML/CSS. Zet hem achter nginx, Caddy of een statische host in de EU. Stel `/` in als redirect naar `/nl/` (of laat `dist/index.html` dat doen) en `404.html` als foutpagina.

## Waar staat wat

| Wat | Waar |
| --- | --- |
| Domein, contactadres, app-URL, proefperiode, mock-schakelaar | `src/config.ts` |
| Prijzen en limieten van Pro en Premium | `src/config.ts` (`plans`, `extraEditor`) |
| URL’s per taal (vindbare slugs) | `src/i18n/routes.ts` |
| Teksten per pagina (NL en EN naast elkaar) | `src/i18n/*.ts` |
| Voorbeeldverhalen (Markdown, één bestand per taal) | `src/content/stories/{nl,en}/` |
| Paginaopbouw | `src/views/*.astro` (de bestanden in `src/pages/` zijn alleen de routes) |
| Logo en favicon | `src/components/Logo.astro`, `public/favicon.svg` |
| Huisstijl (kleuren, typografie) | `src/styles/global.css` |
| Site-URL voor canonical, hreflang en sitemap | `astro.config.mjs` (`site`) |

Een nieuw voorbeeldverhaal: maak een `.md` in beide taalmappen met dezelfde `key`; de taalwissel en de “meer voorbeelden” werken dan vanzelf.

## URL’s

| Pagina | NL | EN |
| --- | --- | --- |
| Home | `/nl/` | `/en/` |
| Functies (thesaurusbeheer) | `/nl/thesaurusbeheer/` | `/en/thesaurus-management/` |
| Gedeelde waarheid | `/nl/gedeelde-waarheid/` | `/en/single-source-of-truth/` |
| Toepassingen | `/nl/toepassingen/` | `/en/use-cases/` |
| Prijzen | `/nl/prijzen/` | `/en/pricing/` |
| Soevereiniteit | `/nl/soevereiniteit/` | `/en/sovereignty/` |
| Aanmelden (mock) | `/nl/aanmelden/` | `/en/signup/` |
| Privacy | `/nl/privacy/` | `/en/privacy/` |

Voorbeeldverhalen staan onder `/nl/toepassingen/<bestandsnaam>/` en `/en/use-cases/<bestandsnaam>/`; de slug is de bestandsnaam in `src/content/stories/{nl,en}/` en begint met het soort vocabulaire (bijv. `thesaurus-archief`, `taxonomy-asset-management-bim`). Pagina’s in `src/pages/` en de sleutels in `src/i18n/routes.ts` moeten dezelfde slugs gebruiken.

## Aanmelden en betalen

`/nl/aanmelden/` en `/en/signup/` zijn een **mock**: alles gebeurt in de browser en er wordt niets verstuurd. `?plan=pro|premium` kiest vooraf het pakket. Vervang later de `submit`-handler in `src/views/Signup.astro` door de echte aanmelding (bijv. magic link + werkruimte aanmaken) en koppel betaling (Stripe, of Mollie als Europees alternatief). Zet daarna `signupMock` in `src/config.ts` op `false`.

## SEO

- Per pagina eigen title en description, canonical en `hreflang` (nl-NL, en-GB, x-default).
- Sitemap via `@astrojs/sitemap` (`/sitemap-index.xml`), `robots.txt` in `public/`.
- JSON-LD: `SoftwareApplication` met subcategorie thesaurusbeheer, trefwoorden en aanbiedingen (home), `FAQPage` (prijzen), `Article` (verhalen).
- Hoofdterm is thesaurusbeheer (EN: thesaurus management). Die staat in de title, h1 en description van de homepage en in de URL van de functiepagina.
- Overkoepelende term voor wat je in Vocman beheert: vocabulaire (EN: vocabulary). “Begrippenkader” staat alleen waar het om die toepassing gaat (NL-SBB, de verhalen over woningcorporaties en gemeente).
- Verder in titels en koppen: taxonomie, waardelijst/codelijst, business glossary, voorkeursterm, niet-voorkeursterm, BT/NT/RT, scope note, SKOS, NL-SBB, single source of truth.

## Nog te doen

- Definitief domein invullen (`astro.config.mjs`, `src/config.ts`, `public/robots.txt`).
- Social-preview-afbeelding (`og:image`, 1200×630 PNG) toevoegen.
- Volledige privacyverklaring, algemene voorwaarden en verwerkersovereenkomst.
- Echte aanmeldflow en billing.
