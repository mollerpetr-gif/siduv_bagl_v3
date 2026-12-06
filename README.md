# Sidův Bágl – GitHub Pages

Toto je opravená modulární verze aplikace. JavaScript je rozdělen do samostatných souborů,
ale načítá se jako klasické skripty v pevném pořadí. Díky tomu zůstávají kompatibilní
původní inline `onclick` handlery v HTML.

## Nasazení

1. Rozbalte celý ZIP.
2. Nahrajte **obsah složky `777-fixed-final`** (nikoli samotnou složku) do kořene GitHub repozitáře.
3. V `Settings → Pages` vyberte `Deploy from a branch`, větev `main` a složku `/ (root)`.
4. Otevřete publikovanou stránku a proveďte tvrdé obnovení (`Ctrl+F5`).

## Soubory

- `index.html` – původní rozhraní a struktura
- `css/style.css` – vlastní styly
- `js/main.js` – aplikační logika
- `js/inventory-sortable.js` – dotykové/myší řazení inventáře
- `data/item-weights.js` – pravidla hmotností
- `data/item-icons.js` – SVG ilustrace a varianty

## Zachování dat

Aplikace používá původní klíč localStorage `draci_hlidka_siduv_bagl_v1`.
JSON import/export a původní datový formát zůstaly v aplikačním kódu.

## Externí knihovny

- Tailwind CSS CDN
- SortableJS 1.15.6 CDN
- Google Fonts (Cinzel, Inter)

Pro plné načtení vzhledu a přesouvání položek je potřeba internetové připojení.
