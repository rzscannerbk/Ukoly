# Úkoly

PWA na úkoly, povinnosti a nápady – styl „Klidný minimal“.

- **Dnes** – dnešní a zpožděné úkoly, blížící se povinnosti, poslední nápady, ukazatel hotovo
- **Týden** – co je naplánováno na příštích 7 dní, po termínu, bez termínu
- **Nápady** – štítky, poznámky, převod nápadu na úkol
- **Povinnosti** – opakování (denně … každé 2 roky); po odškrtnutí se sama naplánuje další
- **Hotovo** – graf týdne a historie
- **Více** – seznamy, tmavý režim, záloha/obnova (JSON)

Bez build nástrojů: `index.html`, `style.css`, `app.js`, `sw.js`.
Data se zatím ukládají jen v zařízení (`localStorage`).

Po změně souborů zvyš `VERZE` v `sw.js`, aby se nová verze načetla i v nainstalované aplikaci.

## Zdroje dat a knihovny
- `obce.json` – seznam obcí a jejich částí s okresem, převzato z [topas/pgsql_cz_psc_obce_okresy_kraje](https://github.com/topas/pgsql_cz_psc_obce_okresy_kraje).
- `lib/jsQR.js` – čtení QR kódů ([cozmo/jsQR](https://github.com/cozmo/jsQR), Apache 2.0).
- `lib/qrcode.js` – vykreslení QR kódu ([kazuhikoarase/qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT).
- `lib/ocr/` – rozpoznání textu z plakátu přímo v telefonu ([tesseract.js-core](https://github.com/naptha/tesseract.js-core), Apache 2.0) s češtinou z [tessdata_fast](https://github.com/tesseract-ocr/tessdata_fast) (Apache 2.0). Stahuje se jen při prvním použití (~6,7 MB).
