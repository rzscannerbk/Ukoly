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
