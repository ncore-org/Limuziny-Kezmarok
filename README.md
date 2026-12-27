# Limuzíny Kežmarok

Profesionálna responzívna webová prezentácia pre **Limuzíny Kežmarok (Rudolf Nemec — Limuzína Kežmarok)** so štruktúrou podadresárov, autentickými fotografiami vozového parku z Kežmarku a jednotným cenovým režimom **Cena dohodou**.

## Vozový park a služby

- **Lincoln Town Car Stretch 120" (biela svadobná limuzína, až 8 osôb)** — svadby, stužkové, plesy, jubileá a večerné jazdy pod Tatrami
- **Lexus LS Executive (čierna VIP & svadobná limuzína, až 4 osoby)** — svadobný sprievod, ženích, reprezentatívne jazdy
- **Fiat Ducato Panorama Bus 3.0 D (7+1 osôb)** — letiskové transfery (Krakov, Katovice, Košice, Poprad-Tatry, Budapešť, Bratislava, Viedeň) a rozvoz svadobných hostí
- **Cenník:** všetky jazdy sú nacenené individuálne (**Cena dohodou**)

## Štruktúra projektu (podadresáre)

```text
Limuziny-Kezmarok/
├── index.html                      # Hlavná stránka (/)
├── vozovy-park/
│   └── index.html                  # /vozovy-park/ — Vozový park a porovnanie
├── sluzby/
│   └── index.html                  # /sluzby/ — Svadby, letiskové transfery, oslavy, rozvoz hostí
├── galeria/
│   └── index.html                  # /galeria/ — Autentická fotogaléria s Lightbox náhľadom
├── cennik/
│   └── index.html                  # /cennik/ — Programy a konfigurátor dopytu (Cena dohodou)
├── kontakt/
│   └── index.html                  # /kontakt/ — Kontakty Kežmarok a nezáväzná rezervácia
├── assets/
│   ├── css/
│   │   └── styles.css              # Responzívny dizajnový systém v čistom CSS
│   ├── js/
│   │   └── main.js                 # Mobilné menu, filtre, prepínač fotiek, modal, lightbox, konfigurátor
│   └── img/
│       ├── hero/                   # Hero a interiérové vizuály
│       ├── limuziny/               # Fotografie Lincoln Town Car Stretch & Lexus LS
│       ├── transfery/              # Fotografie 7+1 Panorama Bus (exteriér a interiér)
│       └── galeria/                # Fotografie realizácií a svadobných výzdob
├── favicon.svg
├── vercel.json
├── robots.txt
└── sitemap.xml
```

## Nasadenie

- **GitHub Pages:** automaticky publikované z vetvy `main`
- **Vercel Free:** stačí importovať repozitár `ncore-org/Limuziny-Kezmarok` na [vercel.com/new](https://vercel.com/new) (konfigurácia `vercel.json` je pripravená)
