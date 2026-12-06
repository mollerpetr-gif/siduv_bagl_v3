# Dračí Hlídka: Sidův Bágl

Modulární verze aplikace připravená pro GitHub Pages.

## Nasazení
1. Nahrajte celý obsah této složky do kořene GitHub repozitáře.
2. V repozitáři otevřete **Settings → Pages**.
3. Jako zdroj zvolte **Deploy from a branch**, větev `main` a složku `/ (root)`.
4. Uložte. Aplikace bude dostupná na adrese GitHub Pages daného repozitáře.

## Struktura
- `index.html` – struktura aplikace
- `css/style.css` – původní vzhled a styly
- `js/main.js` – aplikační logika a inicializace
- `js/inventory-sortable.js` – samostatný modul přesouvání inventáře
- `data/item-weights.js` – původní databáze hmotností (pořadí pravidel zachováno)
- `data/item-icons.js` – původní SVG ilustrace a jejich varianty

## Kompatibilita dat
Zachován je původní klíč localStorage `draci_hlidka_siduv_bagl_v1`, struktura stavu i JSON import/export. Stávající uložené postavy se proto načítají ze stejného úložiště bez změny formátu.

## Přesouvání inventáře
Přesouvání obstarává SortableJS (CDN), s podržením při dotyku a bez zásahu do klikání na ovládací tlačítka. Řazení je aktivní pouze při filtru „Vše“ a prázdném vyhledávání, stejně jako v původní aplikaci.

Poznámka: Tailwind CSS, Google Fonts a SortableJS se načítají z CDN, takže při prvním načtení vyžaduje aplikace internetové připojení.
