# TypeWords – magyar változat

Angol szótanulás gépeléssel, **magyar felülettel** és **angol–magyar szótárakkal**.

Élő oldal: https://danielorosz01-collab.github.io/TypeWords/

Ez a [zyronon/TypeWords](https://github.com/zyronon/TypeWords) nyílt forráskódú projekt forkja. A módosítások:

- Magyar felület (alapnyelv), csak magyar és angol nyelvválasztóval
- Angol–magyar szótárak magyar jelentéssel, példamondattal és kifejezésekkel:
  - Alapszókincs A1–A2
  - Középszint B1
- Hétköznapi szövegek mondatonkénti magyar fordítással
- Magyar tanulóknak hasznos forrásoldal

## Futtatás helyben

```bash
pnpm install
pnpm run dev
```

Majd nyisd meg: http://localhost:5567

## Telepítés

A `master` ágra történő minden push után a GitHub Actions automatikusan buildeli és kiteszi az oldalt a GitHub Pages-re (`.github/workflows/pages.yml`).
