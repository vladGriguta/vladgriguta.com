# vladgriguta.com

Site personal construit cu Astro, găzduit pe Cloudflare Workers (static assets). Fiecare commit pe `main` publică automat.

## Lucru local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # generează ./dist
```

## Structură

- `src/content/posts/ro|en/*.mdx`: articolele, câte un fișier pe limbă, cu același nume
- `src/components/charts/`: componentele de grafice folosite în articole
- `src/scripts/charts.js`, `src/scripts/search.js` și `src/data/*.json`: logica și datele graficelor și ale căutării demonstrative
- `analysis/`: scripturile și datele deschise din care se generează `src/data` (vezi `analysis/README.md`)
- `src/components/Home.astro`: prima pagină (engleză la `/`, română la `/ro/`), cu textele în ambele limbi
- `src/services.ts`: textele paginilor de servicii, în ambele limbi (`/services/...` și `/ro/servicii/...`)
- `src/components/Contact.astro`: pagina de contact; vizitele ei arată câți oameni vor să scrie
- `src/components/Call.astro`: pagina de programare a unei discuții (`/call/` și `/ro/discutie/`). Trimite către pagina de programări din Google Calendar (`BOOKING_URL` în `src/site.ts`); zilele și orele se schimbă în Google Calendar, nu aici
- `src/layouts/Base.astro`, `src/styles/global.css`, `src/components/Mark.astro`: layout, stil și logo
- `public/og.png`, `public/favicon.*`, `public/apple-touch-icon.png`, `public/images/vlad.*`: imaginea pentru linkuri distribuite, iconițe, portret
- `src/site.ts`: datele comune (nume, e-mail de contact, linkuri, oraș), folosite în pagini și în datele structurate
- `public/robots.txt`: permite accesul roboților și indică sitemap-ul (`/sitemap-index.xml`, generat la build)
- `worker/index.js`: redirecționează `www.vladgriguta.com` către `vladgriguta.com`
- `wrangler.jsonc`: configurația Cloudflare (servește `./dist`, domeniile proprii)

## Articol nou

Repo-ul e public: ciornele și imaginile încărcate se văd aici înainte să fie publicate, iar imaginile ajung și pe site.

**Din editorul vizual:** intră pe [app.pagescms.org](https://app.pagescms.org), loghează-te cu GitHub și alege repo-ul. Articolele noi pornesc ca ciorne; apar pe site când debifezi „Ciornă”. Configurarea e în `.pages.yml`.

**Din cod:** creează `src/content/posts/ro/nume-articol.md` (și opțional varianta din `en/`, cu același nume de fișier) cu `title`, `description`, `date`, `lang` în antet. Numele fișierului devine adresa articolului. Pentru articole cu grafice folosește `.mdx` și importă componentele din `src/components/charts/`.

Analizele sunt reconstituiri istorice, nu recomandări de investiții.

## Statistici

Cloudflare Web Analytics numără vizitele, fără cookie-uri. Scriptul e în `src/layouts/Base.astro`, iar cifrele se văd în Cloudflare, la Web Analytics. Vizitele la `/contact/` și `/ro/contact/` arată câți oameni vor să scrie.

Pagina de confidențialitate (`src/components/Privacy.astro`) descrie ce face site-ul acum. Dacă adaugi un formular, cookie-uri sau alt serviciu, actualizeaz-o în ambele limbi.

## SEO

- Titlul și descrierea fiecărei pagini vin din `Home.astro` (prima pagină) sau din antetul articolului. Titlul e rândul albastru din Google, descrierea e textul de sub el.
- `Base.astro` pune pe fiecare pagină linkul canonic, `hreflang` între varianta în română și cea în engleză, Open Graph și datele structurate (JSON-LD): `WebSite` și `Person` peste tot, `ProfilePage` și `ProfessionalService` pe prima pagină, `BlogPosting` pe articole.
- Verificare după schimbări: [Rich Results Test](https://search.google.com/test/rich-results). Starea indexării se vede în Google Search Console, proprietatea de tip domeniu `vladgriguta.com`.
