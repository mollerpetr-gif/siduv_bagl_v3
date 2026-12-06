import { ITEM_WEIGHT_DICTIONARY } from '../data/item-weights.js';
import { RANDOM_CONTAINER_VARIANTS, getItemIconSVG } from '../data/item-icons.js';
import { createInventorySortable } from './inventory-sortable.js';

    const STORAGE_KEY = 'draci_hlidka_siduv_bagl_v1';

    const ATTRIBUTE_DEFS = [
      { key: 'SIL', label: 'Síla' },
      { key: 'OBR', label: 'Obratnost' },
      { key: 'ODO', label: 'Odolnost' },
      { key: 'INT', label: 'Inteligence' },
      { key: 'CHAR', label: 'Charisma' }
    ];


    const HERB_BUNDLE_VARIANTS = [
      'herbs_bundle_1', 'herbs_bundle_2', 'herbs_bundle_3', 'herbs_bundle_4', 'herbs_bundle_5',
      'herbs_bundle_6', 'herbs_bundle_7', 'herbs_bundle_8', 'herbs_bundle_9', 'herbs_bundle_10'
    ];

    function getRandomHerbBundleIconKey() {
      const idx = Math.floor(Math.random() * HERB_BUNDLE_VARIANTS.length);
      return HERB_BUNDLE_VARIANTS[idx];
    }

    const CREATURE_PARTS_KEYWORDS = [
      'bazilisci hrbetni supina', 'hrbetni supina', 'bazilisci jed', 'bazilisci oci', 'bazilisci zaludecni stavy',
      'samorost z dryady', 'ektoplazma', 'ghuli kuze', 'golemuv klic a ovladac', 'golemuv klic',
      'gryfi pero', 'hadochodi pero', 'telo hadochoda', 'hlasivky harpyje', 'hastrmani sliz', 'hastrmani zabry',
      'spory houbovce', 'chrestysi jed', 'hydri krev', 'jantarovy pozirac', 'krusta',
      'roh jednorozce', 'koboldi rohy', 'kobri jed', 'morek z kostlivce', 'bezoar posvatne kozy', 'bezoar',
      'ocas obri krysy', 'krysodlaci sliny', 'krystalicka bolest', 'mlha z legiorase', 'popel z lehu',
      'kamen ze lzivce', 'hlava meduzy', 'minotauri rohy', 'prach z mumie', 'hnis z mumie',
      'netopyri kridla', 'obri netopyri kridla', 'srdce ohnivce', 'kamen ozivle sochy',
      'snovaci zlaza pavouka snovace', 'snovaci zlaza', 'sliny pekelneho psa', 'permonikovo srdce',
      'popel z raracha', 'inkoust sepie duhove', 'jedova zlaza skaladara', 'krovky skarabea vecneho',
      'kyselinotvorna zlaza slimaka jiloveho', 'kyselina ze slizu zeleneho', 'zlazy smrdutce',
      'kyselinotvorne zlazy stonohy obri', 'vlasy strigy', 'zaludecni stavy savlojeda', 'zaludecni stavy savlo jeda',
      'jedove zlazy skorpiona', 'spinava mana', 'troli krev', 'upiri spicaky', 'vili kridla',
      'zmiji jed', 'strep zrcadloveho dasa'
    ];

    const ICON_OPTIONS = [
            { value: 'auto', label: 'Auto ikona' },
      { value: 'herbs_bundle', label: 'Bylinky (náhodný druh z 10)' },
      { value: 'herbs_bundle_1', label: 'Bylinky – 1. Heřmánek a třezalka' },
      { value: 'herbs_bundle_2', label: 'Bylinky – 2. Levandule a šalvěj' },
      { value: 'herbs_bundle_3', label: 'Bylinky – 3. Máta a meduňka' },
      { value: 'herbs_bundle_4', label: 'Bylinky – 4. Mandragora a kořen' },
      { value: 'herbs_bundle_5', label: 'Bylinky – 5. Dračí jazyk a ohnivý květ' },
      { value: 'herbs_bundle_6', label: 'Bylinky – 6. Modré jmelí a oměj' },
      { value: 'herbs_bundle_7', label: 'Bylinky – 7. Rulík a vraní oko' },
      { value: 'herbs_bundle_8', label: 'Bylinky – 8. Zlaté kapradí a čtyřlístek' },
      { value: 'herbs_bundle_9', label: 'Bylinky – 9. Bělostný lotos a světlík' },
      { value: 'herbs_bundle_10', label: 'Bylinky – 10. Koka, pelyněk a divizna' },
      { value: 'creature_part', label: 'Části tvorů, netvorů a nadpřirozených bytostí' },
      { value: 'alch_phosphorus', label: 'Fosfor' },
      { value: 'alch_saltpeter', label: 'Ledek' },
      { value: 'alch_cinnabar', label: 'Rumělka' },
      { value: 'alch_sulfur', label: 'Síra' },
      { value: 'alch_resin', label: 'Pryskyřice' },
      { value: 'liver', label: 'Játra' },
      { value: 'lungs', label: 'Plíce' },
      { value: 'tendons', label: 'Šlachy' },
      { value: 'beast_blood', label: 'Krev šelmy' },
      { value: 'eye_night', label: 'Oko nočního tvora' },
      { value: 'mush_hneda_hrz', label: 'Hřib hnědák' },
      { value: 'mush_zavojenka', label: 'Závojenka' },
      { value: 'mush_halusky', label: 'Houbičky halušky' },
      { value: 'mush_moglar', label: 'Moglar (houbový tvor / plodnice)' },
      { value: 'mush_prasivka', label: 'Prašivka jeskynní' },
      ...RANDOM_CONTAINER_VARIANTS.map(v => ({ value: v.key, label: v.label })),
      { value: 'pouch_bag', label: 'Taška' },
      { value: 'satchel', label: 'Brašna' },
      { value: 'backpack', label: 'Batoh' },
      { value: 'sack', label: 'Pytel' },
      { value: 'crate', label: 'Bedna' },
      { value: 'parcel', label: 'Balíček (svázaný)' },
      { value: 'chest', label: 'Truhla' },
      { value: 'vase', label: 'Váza' },
      { value: 'statue', label: 'Socha' },
      { value: 'painting', label: 'Obraz' },
      { value: 'key', label: 'Klíč' },
      { value: 'key_ring', label: 'Klíčový kroužek' },
      { value: 'padlock', label: 'Visací zámek' },
      { value: 'lockpick', label: 'Paklíč' },
      { value: 'crowbar', label: 'Páčidlo' },
      { value: 'metal_rod', label: 'Kovová tyč' },
      { value: 'metal_ball', label: 'Kovová vykovaná koule' },
      { value: 'gear_wheel', label: 'Ozubené kolo' },
      { value: 'chain', label: 'Řetěz / Kus řetězu' },
      { value: 'wire', label: 'Drát / Cívka drátu' },
      { value: 'nails', label: 'Hřebíky' },
      { value: 'hammer', label: 'Kladivo' },
      { value: 'saw', label: 'Pilka' },
      { value: 'pliers', label: 'Kleště' },
      { value: 'screwdriver', label: 'Šroubovák' },
      { value: 'file', label: 'Pilník' },
      { value: 'pulley', label: 'Kladka' },
      { value: 'scissors', label: 'Nůžky' },
      { value: 'whetstone', label: 'Brousek' },
      { value: 'glue', label: 'Lepidlo' },
      { value: 'rubber_ball', label: 'Gumový míček' },
      { value: 'trap', label: 'Past' },
      { value: 'grappling_hook', label: 'Lano s hákem' },
      { value: 'harpoon', label: 'Harpuna' },
      { value: 'device', label: 'Přístroj (obecný)' },
      { value: 'chimney_pipe', label: 'Komínková trubka' },
      { value: 'metal_tube', label: 'Kovová trubička' },
      { value: 'glass_flask', label: 'Skleněná baňka' },
      { value: 'empty_bottle', label: 'Prázdná lahev / ampule' },
      { value: 'urine_bottle', label: 'Lahev s močí' },
      { value: 'powder_red', label: 'Prášek – červený' },
      { value: 'powder_green', label: 'Prášek – zelený' },
      { value: 'powder_blue', label: 'Prášek – modrý' },
      { value: 'powder_gold', label: 'Prášek – žlutý / zlatý' },
      { value: 'powder_ash', label: 'Pytlík popela' },
      { value: 'flammable_oil', label: 'Hořlavina (petrolej / ropa)' },
      { value: 'gunpowder_pouch', label: 'Sáček střelného prachu' },
      { value: 'gunpowder_barrel', label: 'Barel střelného prachu' },
      { value: 'stealth_clothes', label: 'Nenápadné oblečení' },
      { value: 'wand_generic', label: 'Kouzelná hůl / hůlka (obecná)' },
      { value: 'wand_fire', label: 'Kouzelná hůl – oheň' },
      { value: 'wand_water', label: 'Kouzelná hůl – voda / led' },
      { value: 'wand_earth', label: 'Kouzelná hůl – země' },
      { value: 'wand_air', label: 'Kouzelná hůl – vzduch / blesk' },
      { value: 'sacred_symbol', label: 'Svatý symbol' },
      { value: 'old_coins', label: 'Staré / neplatné mince' },
      { value: 'cigar', label: 'Doutník / Cigareta' },
      { value: 'smoking_pipe', label: 'Dýmka' },
      { value: 'swamp_weed', label: 'Tráva z bažin / bylina' },
      { value: 'stone_tablet', label: 'Kamenná tabulka s textem' },
      { value: 'leather_scroll', label: 'Kus kůže s písmem' },
      { value: 'bell', label: 'Zvonek' },
      { value: 'quill', label: 'Brk' },
      { value: 'inkwell', label: 'Kalamář' },
      { value: 'ink_flakon', label: 'Flakon od inkoustu' },
      { value: 'potion_flakon_empty', label: 'Flakon (prázdný)' },
      { value: 'fletching', label: 'Letky / Peří' },
      { value: 'cage_empty', label: 'Klec na malé zvíře' },
      { value: 'cage_bird', label: 'Ptáček v kleci' },
      { value: 'cage_rodent', label: 'Hlodavec v kleci' },
      { value: 'cage_hare', label: 'Zajíc v kleci' },
      { value: 'bundle_bird', label: 'Pták v pytli / dece' },
      { value: 'bundle_rodent', label: 'Hlodavec v pytli / dece' },
      { value: 'bundle_hare', label: 'Zajíc v pytli / dece' },
      { value: 'egg_generic', label: 'Vejce (obecné)' },
      { value: 'egg_dragon', label: 'Dračí vejce' },
      { value: 'egg_wyvern', label: 'Vejce wyverny' },
      { value: 'egg_harpy', label: 'Vejce harpie' },
      { value: 'pantry_oil', label: 'Kuchyňský / kluzký olej' },
      { value: 'pantry_flour', label: 'Mouka / Krupice' },
      { value: 'pantry_salt', label: 'Sůl' },
      { value: 'pantry_pepper', label: 'Pepř' },
      { value: 'pantry_butter', label: 'Máslo / Sádlo' },
      { value: 'pantry_sugar', label: 'Cukr' },
      { value: 'pantry_honey', label: 'Med' },
      { value: 'pantry_water', label: 'Voda' },
      { value: 'pantry_milk', label: 'Mléko / Smetana' },
      { value: 'pantry_vinegar', label: 'Ocet' },
      { value: 'pantry_yeast', label: 'Droždí' },
      { value: 'pantry_rice', label: 'Rýže / Luštěniny' },
      { value: 'potato', label: 'Brambory' },
      { value: 'onion', label: 'Cibule / Pórek' },
      { value: 'garlic', label: 'Česnek' },
      { value: 'fruit_apple', label: 'Jablka / Kdoule' },
      { value: 'fruit_pear', label: 'Hrušky' },
      { value: 'fruit_plum', label: 'Švestky' },
      { value: 'fruit_cherry', label: 'Třešně / Višně' },
      { value: 'fruit_peach', label: 'Meruňky / Broskve' },
      { value: 'fruit_grapes', label: 'Hrozny' },
      { value: 'fruit_citrus', label: 'Citrony / Pomeranče' },
      { value: 'fruit_melon', label: 'Melouny' },
      { value: 'fruit_exotic', label: 'Fíky / Datle / Granátové jablko' },
      { value: 'fruit_olives', label: 'Olivy' },
      { value: 'berry_blackberry', label: 'Ostružiny / Brusinky' },
      { value: 'berry_currant', label: 'Rybíz / Angrešt' },
      { value: 'veg_carrot', label: 'Mrkev / Pastinák / Petržel' },
      { value: 'veg_beetroot', label: 'Řepa / Tuřín / Ředkvičky' },
      { value: 'veg_cabbage', label: 'Zelí / Kapusta / Růžičková' },
      { value: 'veg_brassica', label: 'Květák / Brokolice' },
      { value: 'veg_leafy', label: 'Špenát / Mangold / Salát / Čekanka' },
      { value: 'veg_tomato', label: 'Rajčata' },
      { value: 'veg_cucumber', label: 'Okurky / Cuketa' },
      { value: 'veg_pepper', label: 'Papriky / Lilek' },
      { value: 'veg_pumpkin', label: 'Dýně' },
      { value: 'veg_stalk', label: 'Chřest / Celer / Křen' },
      { value: 'veg_artichoke', label: 'Artyčoky' },
      { value: 'nut_chestnut', label: 'Kaštany' },
      { value: 'nut_walnut', label: 'Ořechy / Lískáče / Mandle' },
      { value: 'mushroom_bolete', label: 'Hřiby / Křemenáče / Kozáky / Klouzky' },
      { value: 'mushroom_chanterelle', label: 'Lišky' },
      { value: 'mushroom_parasol', label: 'Bedly / Václavky / Ryzce' },
      { value: 'mushroom_button', label: 'Žampiony / Hlíva / Pýchavky' },
      { value: 'mushroom_morel', label: 'Smrže / Lanýže' },
      { value: 'mushroom_fly_agaric', label: 'Muchomůrky' },
      { value: 'rune_fire', label: 'Runa – oheň' },
      { value: 'rune_water', label: 'Runa – voda / led' },
      { value: 'rune_earth', label: 'Runa – země' },
      { value: 'rune_air', label: 'Runa – vzduch' },
      { value: 'rune_life', label: 'Runa – život / světlo' },
      { value: 'rune_death', label: 'Runa – smrt / stín' },
      { value: 'rune_lightning', label: 'Runa – blesk' },
      { value: 'rune_generic', label: 'Runa – obecná' },
      { value: 'armor_leather', label: 'Zbroj – kožená' },
      { value: 'armor_iron', label: 'Zbroj – železná / plátová' },
      { value: 'armor_magic', label: 'Zbroj – magická' },
      { value: 'armor', label: 'Zbroj (obecná)' },
      { value: 'robe_fire', label: 'Roucho – oheň' },
      { value: 'robe_water', label: 'Roucho – voda / led' },
      { value: 'robe_earth', label: 'Roucho – země' },
      { value: 'robe_air', label: 'Roucho – vzduch' },
      { value: 'robe_shadow', label: 'Roucho – temné / stín' },
      { value: 'robe_magic', label: 'Roucho – magické' },
      { value: 'sword_fire', label: 'Meč – ohnivý' },
      { value: 'sword_ice', label: 'Meč – ledový' },
      { value: 'sword_poison', label: 'Meč – jedovatý' },
      { value: 'sword_epic', label: 'Meč – epický' },
      { value: 'sword', label: 'Meč (obecný)' },
      { value: 'dagger_fire', label: 'Dýka – ohnivá' },
      { value: 'dagger_ice', label: 'Dýka – ledová' },
      { value: 'dagger_poison', label: 'Dýka – jedovatá' },
      { value: 'dagger_epic', label: 'Dýka – epická' },
      { value: 'dagger', label: 'Dýka (obecná)' },
      { value: 'knife', label: 'Nůž' },
      { value: 'torch', label: 'Pochodeň' },
      { value: 'candle', label: 'Svíčka' },
      { value: 'flint', label: 'Křesadlo' },
      { value: 'arrows', label: 'Šípy (obyčejné)' },
      { value: 'arrow_fire', label: 'Šípy – ohnivé' },
      { value: 'arrow_ice', label: 'Šípy – ledové' },
      { value: 'arrow_poison', label: 'Šípy – jedovaté' },
      { value: 'arrow_magic', label: 'Šípy – magické' },
      { value: 'arrow_explosive', label: 'Šípy – výbušné' },
      { value: 'bandage', label: 'Obvazy / Obvaz' },
      { value: 'blanket', label: 'Deka' },
      { value: 'spider_ichor', label: 'Pavoučí ichor / šťáva' },
      { value: 'dried_meat', label: 'Sušené maso' },
      { value: 'money_pouch', label: 'Váček s penězi' },
      { value: 'treasure', label: 'Poklad' },
      { value: 'travel_clothes', label: 'Cestovní šaty' },
      { value: 'clothes_generic', label: 'Oblečení / Šaty (obecné)' },
      { value: 'coal', label: 'Uhlí' },
      { value: 'knapsack', label: 'Torna' },
      { value: 'material_bundle', label: 'Surovina (bylinka, dřevo, látka)' },
      { value: 'wood', label: 'Dřevo' },
      { value: 'kindling', label: 'Dřevo na podpal' },
      { value: 'tent', label: 'Stan' },
      { value: 'tarp', label: 'Plachta' },
      { value: 'waterskin', label: 'Měch na vodu' },
      { value: 'rope', label: 'Provaz' },
      { value: 'chalk', label: 'Křída' },
      { value: 'needle_thread', label: 'Jehla a nit' },
      { value: 'claws', label: 'Drápy' },
      { value: 'wolf_tooth', label: 'Vlčí zub' },
      { value: 'boar_tusk', label: 'Kančí kel' },
      { value: 'mammoth_tusk', label: 'Mamutí kel' },
      { value: 'spider_fangs', label: 'Pavoučí zuby' },
      { value: 'cobweb', label: 'Pavučina' },
      { value: 'bat_wings', label: 'Netopýří křídla' },
      { value: 'antlers', label: 'Paroží' },
      { value: 'skin_wolf', label: 'Kůže – vlk' },
      { value: 'skin_bear', label: 'Kůže – medvěd' },
      { value: 'skin_deer', label: 'Kůže – jelen' },
      { value: 'skin_boar', label: 'Kůže – divočák' },
      { value: 'skin_generic', label: 'Kůže – ostatní' },
      { value: 'flute', label: 'Hudební nástroj – flétna' },
      { value: 'lute', label: 'Hudební nástroj – loutna' },
      { value: 'drum', label: 'Hudební nástroj – buben' },
      { value: 'bomb', label: 'Bomba' },
      { value: 'grenade', label: 'Granát' },
      { value: 'herb', label: 'Léčivá bylinka' },
      { value: 'raspberries', label: 'Maliny' },
      { value: 'blueberries', label: 'Borůvky' },
      { value: 'strawberries', label: 'Jahody' },
      { value: 'food', label: 'Jídlo (obecné)' },
      { value: 'food_grilled', label: 'Jídlo – grilované' },
      { value: 'food_boiled', label: 'Jídlo – vařené (miska)' },
      { value: 'boiled_veggies', label: 'Vařená zelenina' },
      { value: 'pot', label: 'Hrnec' },
      { value: 'pot_water', label: 'Hrnec plný vody' },
      { value: 'pot_food', label: 'Hrnec plný jídla' },
      { value: 'pan', label: 'Pánev' },
      { value: 'cauldron', label: 'Kotlík' },
      { value: 'cauldron_water', label: 'Kotlík plný vody' },
      { value: 'cauldron_food', label: 'Kotlík plný jídla' },
      { value: 'cauldron_potion', label: 'Kotlík plný lektvaru / směsi' },
      { value: 'food_exquisite', label: 'Jídlo – výborné / vynikající' },
      { value: 'hardtack', label: 'Ubohý suchar / železná zásoba' },
      { value: 'meat_raw_chicken', label: 'Syrové kuřecí maso' },
      { value: 'meat_raw_wolf', label: 'Syrové vlčí maso' },
      { value: 'meat_raw_bear', label: 'Syrové medvědí maso' },
      { value: 'meat_raw_other', label: 'Ostatní syrové maso' },
      { value: 'fish_pike', label: 'Ryba – štika' },
      { value: 'fish_carp', label: 'Ryba – kapr' },
      { value: 'fish_catfish', label: 'Ryba – sumec' },
      { value: 'fish_tuna', label: 'Ryba – tuňák' },
      { value: 'fish_generic', label: 'Ryba – ostatní' },
      { value: 'potion_green', label: 'Lektvar – zelený (kyselina / jed)' },
      { value: 'potion_blue', label: 'Lektvar – modrý (speciální)' },
      { value: 'potion_purple', label: 'Lektvar – fialový (speciální)' },
      { value: 'potion_red', label: 'Lektvar – červený (zdraví / ranhojič)' },
      { value: 'potion', label: 'Lektvar (obecný)' },
      { value: 'ring', label: 'Šperk – prsten' },
      { value: 'necklace', label: 'Šperk – náhrdelník' },
      { value: 'gem', label: 'Šperk / Drahokam (obecný)' },
      { value: 'crystal_generic', label: 'Krystal – čirý / bílý' },
      { value: 'crystal_red', label: 'Krystal – červený' },
      { value: 'crystal_blue', label: 'Krystal – modrý' },
      { value: 'crystal_green', label: 'Krystal – zelený' },
      { value: 'crystal_yellow', label: 'Krystal – žlutý' },
      { value: 'crystal_purple', label: 'Krystal – fialový' },
      { value: 'crystal_black', label: 'Krystal – černý' },
      { value: 'stone_generic', label: 'Kámen – šedý / obecný' },
      { value: 'stone_red', label: 'Kámen – červený' },
      { value: 'stone_blue', label: 'Kámen – modrý' },
      { value: 'stone_green', label: 'Kámen – zelený' },
      { value: 'stone_yellow', label: 'Kámen – žlutý' },
      { value: 'stone_purple', label: 'Kámen – fialový' },
      { value: 'stone_white', label: 'Kámen – bílý' },
      { value: 'stone_black', label: 'Kámen – černý' },
      { value: 'gem_sapphire', label: 'Drahokam – Safír' },
      { value: 'gem_diamond', label: 'Drahokam – Diamant' },
      { value: 'gem_ruby', label: 'Drahokam – Rubín' },
      { value: 'gem_emerald', label: 'Drahokam – Smaragd' },
      { value: 'gem_opal', label: 'Drahokam – Opál' },
      { value: 'gem_aquamarine', label: 'Drahokam – Akvamarín' },
      { value: 'gem_topaz', label: 'Drahokam – Topaz' },
      { value: 'gem_amethyst', label: 'Drahokam – Ametyst' },
      { value: 'entrails', label: 'Vnitřnosti' },
      { value: 'eye', label: 'Oči' },
      { value: 'ear', label: 'Uši' },
      { value: 'hand', label: 'Ruka' },
      { value: 'leg', label: 'Noha' },
      { value: 'brain', label: 'Mozek' },
      { value: 'heart', label: 'Srdce' },
      { value: 'skull_head', label: 'Hlava' },
      { value: 'bow', label: 'Luk / Kuše' },
      { value: 'shield', label: 'Štít' },
      { value: 'head', label: 'Kápě / Přilba' },
      { value: 'gloves', label: 'Rukavice' },
      { value: 'pants', label: 'Kalhoty' },
      { value: 'boots', label: 'Boty' },
      { value: 'cloak', label: 'Plášť' },
      { value: 'wine', label: 'Víno / Láhev' },
      { value: 'lantern', label: 'Lucerna / Olej' },
      { value: 'book', label: 'Kniha / Svitek' },
      { value: 'bag', label: 'Měšec – základní' }
    ];

    function populateIconSelects() {
      const html = ICON_OPTIONS.map(o => `<option value="${o.value}">${escapeHTML(o.label)}</option>`).join('');
      document.querySelectorAll('.item-icon-select').forEach(sel => {
        const prev = sel.value;
        sel.innerHTML = html;
        if (prev) sel.value = prev;
      });
    }

    function uid() {
      return 'id_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    }

    function createEmptyState() {
      return {
        activeTab: 'overview',
        character: {
          name: '',
          race: '',
          profession: '',
          level: '',
          xp: '',
          size: '',
          encumbrance: '',
          maxLoad: '',
          fatigue: '',
          movement: '',
          hpMax: '',
          hpCurrent: '',
          deathThreshold: '',
          manaMax: '',
          manaCurrent: '',
          armorName: '',
          armorQuality: '',
          shieldName: '',
          shieldQuality: '',
          skillPoints: '',
          gold: '',
          silver: '',
          copper: ''
        },
        attributes: {
          SIL: { value: '', mod: '' },
          OBR: { value: '', mod: '' },
          ODO: { value: '', mod: '' },
          INT: { value: '', mod: '' },
          CHAR: { value: '', mod: '' }
        },
        weapons: [
          { id: uid(), name: '', attr: 'SIL', attack: '', damage: '', defense: '', uc: '', oc: '' },
          { id: uid(), name: '', attr: 'OBR', attack: '', damage: '', defense: '', uc: '', oc: '' }
        ],
        skills: Array.from({ length: 10 }, () => ({
          id: uid(),
          name: '',
          rank: '',
          attr: 'SIL'
        })),
        inventory: [],
        spells: [],
        abilities: [],
        notes: [],
        reputation: []
      };
    }

    function sanitizeCharacterData(rawChar, baseChar) {
      const merged = { ...baseChar, ...(rawChar || {}) };
      delete merged.initiative;
      delete merged.meleeNote;
      delete merged.rangedNote;
      delete merged.armorZo;
      delete merged.shieldZo;
      if (!merged.maxLoad && merged.encumbrance) {
        const parsedMax = parseFloat(String(merged.encumbrance).replace(',', '.'));
        if (Number.isFinite(parsedMax) && parsedMax > 0) {
          merged.maxLoad = String(parsedMax);
        }
      }
      return merged;
    }

    let state = loadState();
    let newItemWeightManuallyEdited = false;
    let inventoryFilter = 'all';
    let inventorySearch = '';
    let activeModalItemIndex = null;
    let pendingEquipItemIndex = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return createEmptyState();
        const parsed = JSON.parse(raw);
        const base = createEmptyState();
        return {
          ...base,
          ...parsed,
          character: sanitizeCharacterData(parsed.character, base.character),
          attributes: { ...base.attributes, ...(parsed.attributes || {}) },
          weapons: Array.isArray(parsed.weapons) ? parsed.weapons : base.weapons,
          skills: Array.isArray(parsed.skills) ? parsed.skills : base.skills,
          inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
          spells: Array.isArray(parsed.spells) ? parsed.spells : [],
          abilities: Array.isArray(parsed.abilities) ? parsed.abilities : [],
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
          reputation: Array.isArray(parsed.reputation) ? parsed.reputation : []
        };
      } catch (e) {
        console.error('Chyba při načítání dat:', e);
        return createEmptyState();
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        const indicator = document.getElementById('save-indicator');
        if (indicator) {
          indicator.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400"></span> Uloženo';
        }
      } catch (e) {
        console.error('Chyba při ukládání:', e);
      }
    }

    function calcAttributeModFromValue(rawVal) {
      const cleaned = String(rawVal ?? '').trim().replace(',', '.');
      if (!cleaned) return null;
      const num = Number(cleaned);
      if (!Number.isFinite(num)) return null;
      return Math.floor((num - 10) / 2);
    }

    function getAttributeModNumeric(attrKey) {
      const entry = state.attributes[attrKey];
      if (!entry) return 0;
      const fromVal = calcAttributeModFromValue(entry.value);
      if (fromVal !== null) return fromVal;
      const fromMod = parseSignedNumber(entry.mod);
      return fromMod !== null ? fromMod : 0;
    }

    function computeTotalZO() {
      const armorQual = parseSignedNumber(state.character.armorQuality) ?? 0;
      const shieldQual = parseSignedNumber(state.character.shieldQuality) ?? 0;
      const obrMod = getAttributeModNumeric('OBR');
      return armorQual + shieldQual + obrMod;
    }

    function syncZoDisplay() {
      const zo = computeTotalZO();
      const el = document.getElementById('total-zo-display');
      if (el) el.textContent = String(zo);
    }

    function handleArmorShieldStatChange(field, val) {
      state.character[field] = val;
      syncZoDisplay();
      syncWeaponUcOcInputs();
      saveState();
    }

    function applyDerivedFromAttributes(changedKey) {
      if (changedKey === 'ODO') {
        const odoMod = calcAttributeModFromValue(state.attributes.ODO?.value);
        if (odoMod !== null) {
          const maxHp = 10 + odoMod;
          const deathTh = -maxHp;
          state.character.hpMax = String(maxHp);
          state.character.deathThreshold = String(deathTh);
          if (!String(state.character.hpCurrent ?? '').trim()) {
            state.character.hpCurrent = String(maxHp);
          }
          const hpMaxEl = document.querySelector('[data-char="hpMax"]');
          const hpCurEl = document.querySelector('[data-char="hpCurrent"]');
          const deathEl = document.querySelector('[data-char="deathThreshold"]');
          if (hpMaxEl && document.activeElement !== hpMaxEl) hpMaxEl.value = state.character.hpMax;
          if (hpCurEl && document.activeElement !== hpCurEl) hpCurEl.value = state.character.hpCurrent;
          if (deathEl && document.activeElement !== deathEl) deathEl.value = state.character.deathThreshold;
        }
      }
      if (changedKey === 'OBR') {
        syncZoDisplay();
      }
      recalculateAllWeaponsUcOc();
    }

    function recalculateAllWeaponsUcOc() {
      const zo = computeTotalZO();
      state.weapons.forEach((w) => {
        const attrMod = getAttributeModNumeric(w.attr || 'SIL');
        const atk = parseSignedNumber(w.attack);
        const def = parseSignedNumber(w.defense);

        if (atk !== null) {
          w.uc = String(attrMod + atk);
        } else if (String(w.attack ?? '').trim() === '') {
          w.uc = '';
        }

        if (def !== null) {
          w.oc = String(zo + def);
        } else if (String(w.defense ?? '').trim() === '') {
          w.oc = '';
        }
      });
    }

    function syncWeaponUcOcInputs() {
      recalculateAllWeaponsUcOc();
      state.weapons.forEach((w, idx) => {
        const ucDesktop = document.getElementById(`weapon-uc-${idx}`);
        const ocDesktop = document.getElementById(`weapon-oc-${idx}`);
        const ucMobile = document.getElementById(`weapon-uc-m-${idx}`);
        const ocMobile = document.getElementById(`weapon-oc-m-${idx}`);
        if (ucDesktop && document.activeElement !== ucDesktop) ucDesktop.value = w.uc ?? '';
        if (ocDesktop && document.activeElement !== ocDesktop) ocDesktop.value = w.oc ?? '';
        if (ucMobile && document.activeElement !== ucMobile) ucMobile.value = w.uc ?? '';
        if (ocMobile && document.activeElement !== ocMobile) ocMobile.value = w.oc ?? '';
      });
    }

    function syncSkillTotalInputs() {
      state.skills.forEach((sk, idx) => {
        const el = document.getElementById(`skill-total-${idx}`);
        if (el) el.textContent = computeSkillTotal(sk).display;
      });
    }

    function initMobileViewportLock() {
      document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
      document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });

      let lastTouchEnd = 0;
      document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
          e.preventDefault();
        }
        lastTouchEnd = now;
      }, { passive: false });

      document.addEventListener('focusout', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
          setTimeout(() => {
            window.scrollTo(window.scrollX, window.scrollY);
            lockBottomNavPosition();
          }, 60);
        }
      });

      window.addEventListener('scroll', lockBottomNavPosition, { passive: true });
      window.addEventListener('resize', lockBottomNavPosition, { passive: true });
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', lockBottomNavPosition, { passive: true });
        window.visualViewport.addEventListener('scroll', lockBottomNavPosition, { passive: true });
      }
      lockBottomNavPosition();
    }

    function lockBottomNavPosition() {
      const nav = document.getElementById('mobile-bottom-nav');
      if (!nav) return;
      if (window.innerWidth >= 768) {
        nav.style.transform = '';
        return;
      }
      const vv = window.visualViewport;
      if (vv) {
        const offsetBottom = Math.max(0, (window.innerHeight - (vv.height + vv.offsetTop)));
        nav.style.transform = `translate3d(0, ${-offsetBottom}px, 0)`;
      } else {
        nav.style.transform = 'translate3d(0, 0, 0)';
      }
    }



    function parseExplicitVolumeOrWeightFromName(rawName) {
      const normalized = (rawName || '').toLowerCase().replace(',', '.');
      const literMatch = normalized.match(/(?:^|[\s(])(\d+(?:\.\d+)?)\s*(?:l|litr|litry|litru)\b/i);
      if (literMatch) {
        const liters = parseFloat(literMatch[1]);
        if (Number.isFinite(liters) && liters > 0) {
          const isHeavyVessel = /\b(sud|barelu|barel|kanystr|demizon|džbán|dzban|kotlik|kotlík|hrnec)\b/i.test(normalized);
          const kg = liters + (isHeavyVessel ? Math.min(2.5, liters * 0.15) : 0.15);
          return { weight: Math.round(kg * 100) / 100, reason: `objem ${liters} l` };
        }
      }
      const mlMatch = normalized.match(/(?:^|[\s(])(\d+(?:\.\d+)?)\s*ml\b/i);
      if (mlMatch) {
        const ml = parseFloat(mlMatch[1]);
        if (Number.isFinite(ml) && ml > 0) {
          return { weight: Math.round((ml / 1000 + 0.1) * 100) / 100, reason: `objem ${ml} ml` };
        }
      }
      const kgMatch = normalized.match(/(?:^|[\s(])(\d+(?:\.\d+)?)\s*kg\b/i);
      if (kgMatch) {
        const kg = parseFloat(kgMatch[1]);
        if (Number.isFinite(kg) && kg >= 0) {
          return { weight: Math.round(kg * 100) / 100, reason: `v názvu ${kg} kg` };
        }
      }
      const dkgMatch = normalized.match(/(?:^|[\s(])(\d+(?:\.\d+)?)\s*dkg\b/i);
      if (dkgMatch) {
        const dkg = parseFloat(dkgMatch[1]);
        if (Number.isFinite(dkg) && dkg >= 0) {
          return { weight: Math.round((dkg / 100) * 100) / 100, reason: `v názvu ${dkg} dkg` };
        }
      }
      const gMatch = normalized.match(/(?:^|[\s(])(\d+(?:\.\d+)?)\s*g\b/i);
      if (gMatch) {
        const g = parseFloat(gMatch[1]);
        if (Number.isFinite(g) && g >= 0) {
          return { weight: Math.round((g / 1000) * 1000) / 1000, reason: `v názvu ${g} g` };
        }
      }
      return null;
    }

    function estimateItemWeightKg(name) {
      const trimmed = (name || '').trim();
      if (!trimmed) return { weight: null, reason: '' };
      const explicit = parseExplicitVolumeOrWeightFromName(trimmed);
      if (explicit) return explicit;
      const clean = normalizeText(trimmed);
      const words = clean.split(/[^a-z0-9]+/).filter(Boolean);
      if (words.includes('med') && !words.some(w => w.startsWith('medved') || w.startsWith('medunk'))) {
        return { weight: 0.9, reason: 'med' };
      }
      for (const entry of ITEM_WEIGHT_DICTIONARY) {
        if (matchesKeywordFuzzy(clean, entry.keywords)) {
          return { weight: entry.weight, reason: entry.label };
        }
      }
      return { weight: 0.5, reason: 'obecný odhad' };
    }

    function handleNewItemNameInput(val) {
      const weightInput = document.getElementById('new-item-weight');
      const hintEl = document.getElementById('new-item-weight-hint');
      const est = estimateItemWeightKg(val);
      if (!val.trim()) {
        if (hintEl) hintEl.textContent = '';
        if (weightInput && !newItemWeightManuallyEdited) weightInput.value = '';
        return;
      }
      if (hintEl && est.weight !== null) {
        hintEl.textContent = `~${formatWeightNumber(est.weight)} kg (${est.reason})`;
      }
      if (weightInput && !newItemWeightManuallyEdited && est.weight !== null) {
        weightInput.value = String(est.weight);
      }
    }

    function handleNewItemWeightManualInput() {
      const weightInput = document.getElementById('new-item-weight');
      newItemWeightManuallyEdited = Boolean(weightInput && weightInput.value.trim() !== '');
    }

    function reestimateNewItemWeight() {
      const nameInput = document.getElementById('new-item-name');
      const weightInput = document.getElementById('new-item-weight');
      const hintEl = document.getElementById('new-item-weight-hint');
      if (!nameInput || !weightInput) return;
      const est = estimateItemWeightKg(nameInput.value);
      if (est.weight !== null) {
        newItemWeightManuallyEdited = false;
        weightInput.value = String(est.weight);
        if (hintEl) hintEl.textContent = `~${formatWeightNumber(est.weight)} kg (${est.reason})`;
        showToast(`Odhadnuto: ${formatWeightNumber(est.weight)} kg (${est.reason})`);
      }
    }

    function parseItemQuantityMultiplier(qtyStr) {
      if (!qtyStr) return 1;
      const str = String(qtyStr).trim().replace(',', '.');
      const pcsMatch = str.match(/(?:^|\s)(\d+(?:\.\d+)?)\s*(?:ks|x|×|kus[ůy]?)\b/i);
      if (pcsMatch) return Math.max(0, parseFloat(pcsMatch[1]) || 1);
      const prefixMult = str.match(/^(\d+(?:\.\d+)?)\s*[x×]/i);
      if (prefixMult) return Math.max(0, parseFloat(prefixMult[1]) || 1);
      if (/^\d+(?:\.\d+)?$/.test(str)) return Math.max(0, parseFloat(str) || 1);
      return 1;
    }

    function parseLegacyWeightFromQty(qtyStr) {
      if (!qtyStr) return 0;
      const str = String(qtyStr).trim().replace(',', '.');
      const kgMatch = str.match(/(\d+(?:\.\d+)?)\s*kg\b/i);
      if (kgMatch) return parseFloat(kgMatch[1]) || 0;
      const gMatch = str.match(/(\d+(?:\.\d+)?)\s*g\b/i);
      if (gMatch) return (parseFloat(gMatch[1]) || 0) / 1000;
      return 0;
    }

    function computeItemTotalWeight(item) {
      const explicitWeightRaw = item.weight !== undefined && item.weight !== null && String(item.weight).trim() !== ''
        ? parseFloat(String(item.weight).replace(',', '.'))
        : null;
      if (explicitWeightRaw !== null && Number.isFinite(explicitWeightRaw) && explicitWeightRaw >= 0) {
        return explicitWeightRaw * parseItemQuantityMultiplier(item.qty);
      }
      return parseLegacyWeightFromQty(item.qty);
    }

    function calculateTotalInventoryWeight() {
      let total = 0;
      for (const item of state.inventory) total += computeItemTotalWeight(item);
      return Math.round(total * 100) / 100;
    }

    function formatWeightNumber(num) {
      if (!Number.isFinite(num) || num === 0) return '0';
      return Number(num.toFixed(2)).toString().replace('.', ',');
    }

    function updateMaxLoad(val) {
      state.character.maxLoad = val;
      syncEncumbranceUI();
      saveState();
    }

    function syncEncumbranceUI() {
      const currentWeight = calculateTotalInventoryWeight();
      const maxLoadRaw = parseFloat(String(state.character.maxLoad ?? '').replace(',', '.'));
      const hasMax = Number.isFinite(maxLoadRaw) && maxLoadRaw > 0;

      const ovMaxInput = document.getElementById('overview-max-load');
      const invMaxInput = document.getElementById('inv-max-load');
      if (ovMaxInput && ovMaxInput.value !== (state.character.maxLoad ?? '')) ovMaxInput.value = state.character.maxLoad ?? '';
      if (invMaxInput && invMaxInput.value !== (state.character.maxLoad ?? '')) invMaxInput.value = state.character.maxLoad ?? '';

      const formattedCurrent = formatWeightNumber(currentWeight);
      const ovCurEl = document.getElementById('overview-current-weight');
      const invCurEl = document.getElementById('inv-current-weight');
      if (ovCurEl) ovCurEl.textContent = formattedCurrent;
      if (invCurEl) invCurEl.textContent = formattedCurrent;

      let statusText = 'Bez zátěže';
      let badgeClasses = 'bg-obsidian border-borderWarm text-inkMuted';
      let barClasses = 'bg-emerald-500';
      let pct = 0;

      if (hasMax) {
        const ratio = currentWeight / maxLoadRaw;
        pct = Math.min(100, Math.round(ratio * 100));
        if (currentWeight > maxLoadRaw) {
          statusText = 'Přetížen!';
          badgeClasses = 'bg-red-950/90 border-red-600/70 text-red-200';
          barClasses = 'bg-red-500';
        } else if (ratio >= 0.75) {
          statusText = 'Těžké';
          badgeClasses = 'bg-amber-950/90 border-amber-600/70 text-amber-200';
          barClasses = 'bg-amber-500';
        } else if (ratio >= 0.4) {
          statusText = 'Střední';
          badgeClasses = 'bg-yellow-950/80 border-yellow-600/60 text-yellow-200';
          barClasses = 'bg-yellow-400';
        } else {
          statusText = 'Lehké';
          badgeClasses = 'bg-emerald-950/80 border-emerald-600/60 text-emerald-200';
          barClasses = 'bg-emerald-500';
        }
      } else if (currentWeight > 0) {
        statusText = `${formattedCurrent} kg`;
        badgeClasses = 'bg-obsidian border-borderWarm text-inkLight';
      }

      const ovBadge = document.getElementById('overview-enc-status');
      const invBadge = document.getElementById('inv-enc-status');
      const ovBar = document.getElementById('overview-enc-bar');
      if (ovBadge) {
        ovBadge.textContent = statusText;
        ovBadge.className = `text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badgeClasses}`;
      }
      if (invBadge) {
        invBadge.textContent = statusText;
        invBadge.className = `text-[11px] font-semibold px-2 py-0.5 rounded-full border ${badgeClasses}`;
      }
      if (ovBar) {
        ovBar.style.width = `${pct}%`;
        ovBar.className = `h-full transition-all duration-300 ${barClasses}`;
      }

      state.character.encumbrance = hasMax
        ? `${formattedCurrent} / ${formatWeightNumber(maxLoadRaw)} kg (${statusText})`
        : `${formattedCurrent} kg`;
    }

    function normalizeText(str) {
      return (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    }

    function levenshtein(a, b) {
      if (a.length === 0) return b.length;
      if (b.length === 0) return a.length;
      const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
      for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
      for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
          const cost = b.charAt(i - 1) === a.charAt(j - 1) ? 0 : 1;
          matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + cost);
        }
      }
      return matrix[b.length][a.length];
    }

    function matchesKeywordFuzzy(text, keywords) {
      const clean = normalizeText(text);
      if (!clean) return false;
      const words = clean.split(/[^a-z0-9]+/).filter(Boolean);
      for (const kw of keywords) {
        const kwNorm = normalizeText(kw);
        if (clean.includes(kwNorm)) return true;
        if (kwNorm.length >= 6) {
          for (const w of words) {
            if (Math.abs(w.length - kwNorm.length) <= 1 && levenshtein(w, kwNorm) <= 1) return true;
          }
        }
      }
      return false;
    }

    function detectItemMeta(name, chosenIcon, fallbackIcon = null) {
      const n = normalizeText(name);
      const hasExplicitIcon = chosenIcon && chosenIcon !== 'auto';
      let icon = hasExplicitIcon
        ? (chosenIcon === 'herbs_bundle' ? getRandomHerbBundleIconKey() : chosenIcon)
        : (fallbackIcon && fallbackIcon !== 'bag' ? fallbackIcon : getRandomContainerIconKey());

      if (!hasExplicitIcon) {
        if (matchesKeywordFuzzy(n, CREATURE_PARTS_KEYWORDS)) icon = 'creature_part';
        else if (matchesKeywordFuzzy(n, ['draci vejce', 'vejce draka', 'drak vejce'])) icon = 'egg_dragon';
        else if (matchesKeywordFuzzy(n, ['wyvern', 'vivern'])) icon = 'egg_wyvern';
        else if (matchesKeywordFuzzy(n, ['harpi', 'harpie'])) icon = 'egg_harpy';
        else if (matchesKeywordFuzzy(n, ['vejce z priser', 'vejce', 'vajicko', 'vajicka'])) icon = 'egg_generic';

        else if (matchesKeywordFuzzy(n, ['ptacek v kleci', 'ptak v kleci'])) icon = 'cage_bird';
        else if (matchesKeywordFuzzy(n, ['hlodavec v kleci', 'mys v kleci', 'potkan v kleci', 'krecek v kleci'])) icon = 'cage_rodent';
        else if (matchesKeywordFuzzy(n, ['zajic v kleci', 'kralik v kleci'])) icon = 'cage_hare';
        else if (matchesKeywordFuzzy(n, ['klec na male zvire', 'klec'])) icon = 'cage_empty';
        else if (matchesKeywordFuzzy(n, ['ptak v pytli', 'ptak v dece', 'ptacek v pytli', 'ptacek v dece'])) icon = 'bundle_bird';
        else if (matchesKeywordFuzzy(n, ['hlodavec v pytli', 'hlodavec v dece', 'mys v pytli', 'potkan v pytli'])) icon = 'bundle_rodent';
        else if (matchesKeywordFuzzy(n, ['zajic v pytli', 'zajic v dece', 'kralik v pytli', 'kralik v dece'])) icon = 'bundle_hare';

        else if (matchesKeywordFuzzy(n, ['barel strelneho prachu', 'barel prachu'])) icon = 'gunpowder_barrel';
        else if (matchesKeywordFuzzy(n, ['sacek strelneho prachu', 'strelny prach'])) icon = 'gunpowder_pouch';
        else if (matchesKeywordFuzzy(n, ['petrolej', 'ropa', 'horlavina', 'horlaviny'])) icon = 'flammable_oil';
        else if (matchesKeywordFuzzy(n, ['pytlik popela', 'popel'])) icon = 'powder_ash';
        else if (matchesKeywordFuzzy(n, ['prasek', 'prasky'])) {
          if (matchesKeywordFuzzy(n, ['cerven', 'rud'])) icon = 'powder_red';
          else if (matchesKeywordFuzzy(n, ['zelen'])) icon = 'powder_green';
          else if (matchesKeywordFuzzy(n, ['modr'])) icon = 'powder_blue';
          else icon = 'powder_gold';
        }

        else if (matchesKeywordFuzzy(n, ['past', 'pasti'])) icon = 'trap';
        else if (matchesKeywordFuzzy(n, ['lano s hakem'])) icon = 'grappling_hook';
        else if (matchesKeywordFuzzy(n, ['harpuna'])) icon = 'harpoon';
        else if (matchesKeywordFuzzy(n, ['kladivo', 'kladivka'])) icon = 'hammer';
        else if (matchesKeywordFuzzy(n, ['pilka', 'pilky'])) icon = 'saw';
        else if (matchesKeywordFuzzy(n, ['kleste'])) icon = 'pliers';
        else if (matchesKeywordFuzzy(n, ['sroubovak'])) icon = 'screwdriver';
        else if (matchesKeywordFuzzy(n, ['pilnik'])) icon = 'file';
        else if (matchesKeywordFuzzy(n, ['kladka'])) icon = 'pulley';
        else if (matchesKeywordFuzzy(n, ['nuzky'])) icon = 'scissors';
        else if (matchesKeywordFuzzy(n, ['brousek'])) icon = 'whetstone';
        else if (matchesKeywordFuzzy(n, ['paklic', 'paklice'])) icon = 'lockpick';
        else if (matchesKeywordFuzzy(n, ['pacidlo'])) icon = 'crowbar';
        else if (matchesKeywordFuzzy(n, ['kovova tyc'])) icon = 'metal_rod';
        else if (matchesKeywordFuzzy(n, ['ozubene kolo'])) icon = 'gear_wheel';
        else if (matchesKeywordFuzzy(n, ['kovova vykovana koule', 'koule z kovu', 'kovova koule'])) icon = 'metal_ball';
        else if (matchesKeywordFuzzy(n, ['retez', 'kus retezu'])) icon = 'chain';
        else if (matchesKeywordFuzzy(n, ['drat', 'civka dratu'])) icon = 'wire';
        else if (matchesKeywordFuzzy(n, ['hrebiky', 'hrebik'])) icon = 'nails';
        else if (matchesKeywordFuzzy(n, ['visaci zamek'])) icon = 'padlock';
        else if (matchesKeywordFuzzy(n, ['klicovy krouzek'])) icon = 'key_ring';
        else if (matchesKeywordFuzzy(n, ['klic', 'klice'])) icon = 'key';
        else if (matchesKeywordFuzzy(n, ['lepidlo'])) icon = 'glue';
        else if (matchesKeywordFuzzy(n, ['gumovy micek'])) icon = 'rubber_ball';
        else if (matchesKeywordFuzzy(n, ['kominova trubka'])) icon = 'chimney_pipe';
        else if (matchesKeywordFuzzy(n, ['kovova trubicka'])) icon = 'metal_tube';
        else if (matchesKeywordFuzzy(n, ['sklenena banka'])) icon = 'glass_flask';
        else if (matchesKeywordFuzzy(n, ['lahev s moci'])) icon = 'urine_bottle';
        else if (matchesKeywordFuzzy(n, ['prazdna ampule', 'prazdna lahvicka', 'prazdna lahev', 'ampule', 'lahvicka'])) icon = 'empty_bottle';
        else if (matchesKeywordFuzzy(n, ['pristroj'])) icon = 'device';
        else if (matchesKeywordFuzzy(n, ['hroty sipu', 'hrot sipu'])) icon = 'arrow_explosive';
        else if (matchesKeywordFuzzy(n, ['letky', 'peri'])) icon = 'fletching';

        else if (matchesKeywordFuzzy(n, ['doutnik', 'cigareta'])) icon = 'cigar';
        else if (matchesKeywordFuzzy(n, ['dymka'])) icon = 'smoking_pipe';
        else if (matchesKeywordFuzzy(n, ['marihuana', 'trava z bazin'])) icon = 'swamp_weed';
        else if (matchesKeywordFuzzy(n, ['kamenna tabulka s textem', 'kamenna tabulka'])) icon = 'stone_tablet';
        else if (matchesKeywordFuzzy(n, ['kus kuze s pismem'])) icon = 'leather_scroll';
        else if (matchesKeywordFuzzy(n, ['zvonek'])) icon = 'bell';
        else if (matchesKeywordFuzzy(n, ['brk'])) icon = 'quill';
        else if (matchesKeywordFuzzy(n, ['kalamar'])) icon = 'inkwell';
        else if (matchesKeywordFuzzy(n, ['flakon od inkoustu', 'flakon inkoustu', 'inkoust'])) icon = 'ink_flakon';
        else if (matchesKeywordFuzzy(n, ['flakon od lektvaru', 'prazdny flakon', 'flakon'])) icon = 'potion_flakon_empty';
        else if (matchesKeywordFuzzy(n, ['ranhojic', 'lektvar zdravi', 'lecivy lektvar', 'lektvar leceni'])) icon = 'potion_red';
        else if (matchesKeywordFuzzy(n, ['svate symboly', 'svaty symbol'])) icon = 'sacred_symbol';
        else if (matchesKeywordFuzzy(n, ['stare mince'])) icon = 'old_coins';
        else if (matchesKeywordFuzzy(n, ['nenapadne obleceni'])) icon = 'stealth_clothes';
        else if (matchesKeywordFuzzy(n, ['kouzelne hole', 'kouzelna hul', 'hulka', 'hul'])) {
          if (matchesKeywordFuzzy(n, ['ohn', 'ogen', 'plamen'])) icon = 'wand_fire';
          else if (matchesKeywordFuzzy(n, ['vod', 'led', 'mraz'])) icon = 'wand_water';
          else if (matchesKeywordFuzzy(n, ['zem', 'kamen'])) icon = 'wand_earth';
          else if (matchesKeywordFuzzy(n, ['vzduch', 'vitr', 'blesk'])) icon = 'wand_air';
          else icon = 'wand_generic';
        }

        else if (matchesKeywordFuzzy(n, ['kluzky olej', 'kuchynsky olej'])) icon = 'pantry_oil';
        else if (matchesKeywordFuzzy(n, ['mouka', 'krupice'])) icon = 'pantry_flour';
        else if (matchesKeywordFuzzy(n, ['sul'])) icon = 'pantry_salt';
        else if (matchesKeywordFuzzy(n, ['pepr'])) icon = 'pantry_pepper';
        else if (matchesKeywordFuzzy(n, ['maslo', 'sadlo'])) icon = 'pantry_butter';
        else if (matchesKeywordFuzzy(n, ['cukr'])) icon = 'pantry_sugar';
        else if (n.split(/[^a-z0-9]+/).filter(Boolean).includes('med') && !matchesKeywordFuzzy(n, ['medved', 'medunka'])) icon = 'pantry_honey';
        else if (matchesKeywordFuzzy(n, ['mleko', 'smetana'])) icon = 'pantry_milk';
        else if (matchesKeywordFuzzy(n, ['ocet'])) icon = 'pantry_vinegar';
        else if (matchesKeywordFuzzy(n, ['drozdi'])) icon = 'pantry_yeast';
        else if (matchesKeywordFuzzy(n, ['ryze', 'hrach', 'cocka', 'fazole', 'cizrna', 'bob'])) icon = 'pantry_rice';
        else if (matchesKeywordFuzzy(n, ['brambory', 'brambora'])) icon = 'potato';
        else if (matchesKeywordFuzzy(n, ['cibule', 'porek'])) icon = 'onion';
        else if (matchesKeywordFuzzy(n, ['cesnek'])) icon = 'garlic';
        else if (matchesKeywordFuzzy(n, ['voda'])) icon = 'pantry_water';

        else if (matchesKeywordFuzzy(n, ['jablka', 'jablko', 'kdoule'])) icon = 'fruit_apple';
        else if (matchesKeywordFuzzy(n, ['hrusky', 'hruska'])) icon = 'fruit_pear';
        else if (matchesKeywordFuzzy(n, ['svestky', 'svestka'])) icon = 'fruit_plum';
        else if (matchesKeywordFuzzy(n, ['tresne', 'tresen', 'visne', 'visen'])) icon = 'fruit_cherry';
        else if (matchesKeywordFuzzy(n, ['merunky', 'merunka', 'broskve', 'broskev'])) icon = 'fruit_peach';
        else if (matchesKeywordFuzzy(n, ['hrozny', 'hrozen'])) icon = 'fruit_grapes';
        else if (matchesKeywordFuzzy(n, ['citrony', 'citron', 'pomerance', 'pomeranc'])) icon = 'fruit_citrus';
        else if (matchesKeywordFuzzy(n, ['melouny', 'meloun'])) icon = 'fruit_melon';
        else if (matchesKeywordFuzzy(n, ['fiky', 'fik', 'datle', 'granatova jablka', 'granatove jablko'])) icon = 'fruit_exotic';
        else if (matchesKeywordFuzzy(n, ['olivy', 'oliva'])) icon = 'fruit_olives';
        else if (matchesKeywordFuzzy(n, ['ostruziny', 'ostruzina', 'brusinky', 'brusinka'])) icon = 'berry_blackberry';
        else if (matchesKeywordFuzzy(n, ['rybiz', 'angrest'])) icon = 'berry_currant';
        else if (matchesKeywordFuzzy(n, ['mrkev', 'pastinak', 'petrzel'])) icon = 'veg_carrot';
        else if (matchesKeywordFuzzy(n, ['repa', 'turin', 'redkvicky', 'redkvicka'])) icon = 'veg_beetroot';
        else if (matchesKeywordFuzzy(n, ['ruzickova kapusta', 'zeli', 'kapusta'])) icon = 'veg_cabbage';
        else if (matchesKeywordFuzzy(n, ['kvetak', 'brokolice'])) icon = 'veg_brassica';
        else if (matchesKeywordFuzzy(n, ['spenat', 'mangold', 'salat', 'cekanka'])) icon = 'veg_leafy';
        else if (matchesKeywordFuzzy(n, ['rajcata', 'rajce'])) icon = 'veg_tomato';
        else if (matchesKeywordFuzzy(n, ['okurky', 'okurka', 'cuketa'])) icon = 'veg_cucumber';
        else if (matchesKeywordFuzzy(n, ['papriky', 'paprika', 'lilek'])) icon = 'veg_pepper';
        else if (matchesKeywordFuzzy(n, ['dyne'])) icon = 'veg_pumpkin';
        else if (matchesKeywordFuzzy(n, ['chrest', 'celer', 'kren'])) icon = 'veg_stalk';
        else if (matchesKeywordFuzzy(n, ['artycoky', 'artycok'])) icon = 'veg_artichoke';
        else if (matchesKeywordFuzzy(n, ['kastany', 'kastan'])) icon = 'nut_chestnut';
        else if (matchesKeywordFuzzy(n, ['orechy', 'orech', 'liskace', 'liskac', 'mandle'])) icon = 'nut_walnut';
        else if (matchesKeywordFuzzy(n, ['muchomurky', 'muchomurka'])) icon = 'mushroom_fly_agaric';
        else if (matchesKeywordFuzzy(n, ['lisky', 'liska'])) icon = 'mushroom_chanterelle';
        else if (matchesKeywordFuzzy(n, ['bedly', 'bedla', 'vaclavky', 'vaclavka', 'ryzce', 'ryzec'])) icon = 'mushroom_parasol';
        else if (matchesKeywordFuzzy(n, ['zampiony', 'zampion', 'hliva', 'pychavky', 'pychavka'])) icon = 'mushroom_button';
        else if (matchesKeywordFuzzy(n, ['smrze', 'smrz', 'lanyze', 'lanyz'])) icon = 'mushroom_morel';
        else if (matchesKeywordFuzzy(n, ['hriby', 'hrib', 'kremenace', 'kremenac', 'kozaky', 'kozak', 'klouzky', 'klouzek', 'houby', 'houba'])) icon = 'mushroom_bolete';

        else if (matchesKeywordFuzzy(n, ['runa', 'runy'])) {
          if (matchesKeywordFuzzy(n, ['ohn', 'ogen', 'plamen'])) icon = 'rune_fire';
          else if (matchesKeywordFuzzy(n, ['vod', 'led', 'mraz'])) icon = 'rune_water';
          else if (matchesKeywordFuzzy(n, ['zem', 'kamen', 'skal', 'hlin'])) icon = 'rune_earth';
          else if (matchesKeywordFuzzy(n, ['vzduch', 'vitr', 'vetr', 'bur'])) icon = 'rune_air';
          else if (matchesKeywordFuzzy(n, ['zivot', 'svetl', 'leciv', 'slunc'])) icon = 'rune_life';
          else if (matchesKeywordFuzzy(n, ['smrt', 'stin', 'temn', 'nekro', 'kletb'])) icon = 'rune_death';
          else if (matchesKeywordFuzzy(n, ['blesk', 'hrom', 'elektrik'])) icon = 'rune_lightning';
          else icon = 'rune_generic';
        }
        else if (matchesKeywordFuzzy(n, ['roucho', 'habitu', 'habit'])) {
          if (matchesKeywordFuzzy(n, ['ohn', 'ogen', 'plamen'])) icon = 'robe_fire';
          else if (matchesKeywordFuzzy(n, ['vod', 'led', 'mraz'])) icon = 'robe_water';
          else if (matchesKeywordFuzzy(n, ['zem', 'kamen', 'hlin'])) icon = 'robe_earth';
          else if (matchesKeywordFuzzy(n, ['vzduch', 'vitr', 'vetr'])) icon = 'robe_air';
          else if (matchesKeywordFuzzy(n, ['temn', 'stin', 'cern', 'nekro', 'smrt'])) icon = 'robe_shadow';
          else icon = 'robe_magic';
        }
        else if (matchesKeywordFuzzy(n, ['zbroj', 'kyrys', 'krouzkova', 'platova', 'brneni'])) {
          if (matchesKeywordFuzzy(n, ['magic', 'kouzel', 'mystic', 'acar', 'runov', 'epick'])) icon = 'armor_magic';
          else if (matchesKeywordFuzzy(n, ['kozen', 'kuze', 'prosit'])) icon = 'armor_leather';
          else if (matchesKeywordFuzzy(n, ['zelez', 'ocel', 'platov', 'krouzkov', 'kovov'])) icon = 'armor_iron';
          else icon = 'armor_iron';
        }
        else if (matchesKeywordFuzzy(n, ['dyka', 'dyky', 'stilet'])) {
          if (matchesKeywordFuzzy(n, ['ohniv', 'ogen', 'plamen'])) icon = 'dagger_fire';
          else if (matchesKeywordFuzzy(n, ['ledov', 'mraz', 'led'])) icon = 'dagger_ice';
          else if (matchesKeywordFuzzy(n, ['jedovat', 'jed', 'otrav'])) icon = 'dagger_poison';
          else if (matchesKeywordFuzzy(n, ['epick', 'legend', 'mytick', 'unikat'])) icon = 'dagger_epic';
          else icon = 'dagger';
        }
        else if (matchesKeywordFuzzy(n, ['nuz', 'noze', 'nozik'])) icon = 'knife';
        else if (matchesKeywordFuzzy(n, ['mec', 'mece', 'savle', 'tesak', 'kord', 'rapir'])) {
          if (matchesKeywordFuzzy(n, ['ohniv', 'ogen', 'plamen'])) icon = 'sword_fire';
          else if (matchesKeywordFuzzy(n, ['ledov', 'mraz', 'led'])) icon = 'sword_ice';
          else if (matchesKeywordFuzzy(n, ['jedovat', 'jed', 'otrav'])) icon = 'sword_poison';
          else if (matchesKeywordFuzzy(n, ['epick', 'legend', 'mytick', 'unikat'])) icon = 'sword_epic';
          else icon = 'sword';
        }
        else if (matchesKeywordFuzzy(n, ['vlci zub', 'zub vlka'])) icon = 'wolf_tooth';
        else if (matchesKeywordFuzzy(n, ['kanci kel', 'kel kance', 'divocaci kel'])) icon = 'boar_tusk';
        else if (matchesKeywordFuzzy(n, ['mamuti kel', 'kel mamuta'])) icon = 'mammoth_tusk';
        else if (matchesKeywordFuzzy(n, ['pavouci zuby', 'pavouci zub', 'kusadla'])) icon = 'spider_fangs';
        else if (matchesKeywordFuzzy(n, ['pavucina', 'pavuciny'])) icon = 'cobweb';
        else if (matchesKeywordFuzzy(n, ['netopyri kridla', 'netopyri kridlo', 'kridla netopyra'])) icon = 'bat_wings';
        else if (matchesKeywordFuzzy(n, ['parozi', 'parohy', 'paroh'])) icon = 'antlers';
        else if (matchesKeywordFuzzy(n, ['kotlik plny lektvaru', 'kotlik lektvaru', 'alchymisticka smes', 'kotlik smesi'])) icon = 'cauldron_potion';
        else if (matchesKeywordFuzzy(n, ['kotlik plny vody', 'kotlik s vodou', 'kotlik vody'])) icon = 'cauldron_water';
        else if (matchesKeywordFuzzy(n, ['kotlik plny jidla', 'kotlik s jidlem', 'kotlik jidla'])) icon = 'cauldron_food';
        else if (matchesKeywordFuzzy(n, ['kotlik'])) icon = 'cauldron';
        else if (matchesKeywordFuzzy(n, ['hrnec plny vody', 'hrnec s vodou', 'hrnec vody'])) icon = 'pot_water';
        else if (matchesKeywordFuzzy(n, ['hrnec plny jidla', 'hrnec s jidlem', 'hrnec jidla'])) icon = 'pot_food';
        else if (matchesKeywordFuzzy(n, ['hrnec'])) icon = 'pot';
        else if (matchesKeywordFuzzy(n, ['panev', 'panvicka', 'panvicku'])) icon = 'pan';
        else if (matchesKeywordFuzzy(n, ['batoh', 'ruksak'])) icon = 'backpack';
        else if (matchesKeywordFuzzy(n, ['brasna', 'brasny', 'kabelka'])) icon = 'satchel';
        else if (matchesKeywordFuzzy(n, ['taska', 'tasky'])) icon = 'pouch_bag';
        else if (matchesKeywordFuzzy(n, ['balicek', 'balicky'])) icon = 'parcel';
        else if (matchesKeywordFuzzy(n, ['pytel', 'pytlik', 'vrec'])) icon = 'sack';
        else if (matchesKeywordFuzzy(n, ['truhla', 'truhlicka', 'kufr'])) icon = 'chest';
        else if (matchesKeywordFuzzy(n, ['bedna', 'bedny', 'skrinka'])) icon = 'crate';
        else if (matchesKeywordFuzzy(n, ['vaza', 'vazy', 'amfora', 'dzban'])) icon = 'vase';
        else if (matchesKeywordFuzzy(n, ['socha', 'sochy', 'sochou', 'bust'])) icon = 'statue';
        else if (matchesKeywordFuzzy(n, ['obraz', 'obrazy', 'malba', 'platno'])) icon = 'painting';
        else if (matchesKeywordFuzzy(n, ['sip', 'sipy', 'sipka', 'sipky', 'strelivo'])) {
          if (matchesKeywordFuzzy(n, ['ohniv', 'ogen', 'plamen'])) icon = 'arrow_fire';
          else if (matchesKeywordFuzzy(n, ['ledov', 'mraz', 'led'])) icon = 'arrow_ice';
          else if (matchesKeywordFuzzy(n, ['jedovat', 'jed', 'otrav'])) icon = 'arrow_poison';
          else if (matchesKeywordFuzzy(n, ['magic', 'kouzel', 'mystic', 'runov'])) icon = 'arrow_magic';
          else if (matchesKeywordFuzzy(n, ['vybusn', 'trhav', 'exploz'])) icon = 'arrow_explosive';
          else icon = 'arrows';
        }
        else if (matchesKeywordFuzzy(n, ['pochoden', 'louc'])) icon = 'torch';
        else if (matchesKeywordFuzzy(n, ['svicka', 'svicky'])) icon = 'candle';
        else if (matchesKeywordFuzzy(n, ['kresadlo', 'ocilka'])) icon = 'flint';
        else if (matchesKeywordFuzzy(n, ['obvaz', 'obvazy', 'bandaz'])) icon = 'bandage';
        else if (matchesKeywordFuzzy(n, ['pavouci ichor', 'pavouci stava', 'ichor'])) icon = 'spider_ichor';
        else if (matchesKeywordFuzzy(n, ['susene maso'])) icon = 'dried_meat';
        else if (matchesKeywordFuzzy(n, ['vacek s penezi', 'vacek'])) icon = 'money_pouch';
        else if (matchesKeywordFuzzy(n, ['poklad'])) icon = 'treasure';
        else if (matchesKeywordFuzzy(n, ['cestovni saty'])) icon = 'travel_clothes';
        else if (matchesKeywordFuzzy(n, ['obleceni', 'saty', 'tunika', 'kosile', 'odev'])) icon = 'clothes_generic';
        else if (matchesKeywordFuzzy(n, ['uhli', 'drevene uhli'])) icon = 'coal';
        else if (matchesKeywordFuzzy(n, ['torna'])) icon = 'knapsack';
        else if (matchesKeywordFuzzy(n, ['surovina', 'suroviny'])) icon = 'material_bundle';
        else if (matchesKeywordFuzzy(n, ['drevo na podpal', 'podpal', 'triesky'])) icon = 'kindling';
        else if (matchesKeywordFuzzy(n, ['drevo', 'poleno', 'kulatina'])) icon = 'wood';
        else if (matchesKeywordFuzzy(n, ['stan'])) icon = 'tent';
        else if (matchesKeywordFuzzy(n, ['plachta', 'celta'])) icon = 'tarp';
        else if (matchesKeywordFuzzy(n, ['deka', 'prikryvka'])) icon = 'blanket';
        else if (matchesKeywordFuzzy(n, ['mech na vodu', 'mech'])) icon = 'waterskin';
        else if (matchesKeywordFuzzy(n, ['jehla a nit', 'jehla', 'nit'])) icon = 'needle_thread';
        else if (matchesKeywordFuzzy(n, ['provaz', 'lano'])) icon = 'rope';
        else if (matchesKeywordFuzzy(n, ['krida'])) icon = 'chalk';
        else if (matchesKeywordFuzzy(n, ['drapy', 'drap'])) icon = 'claws';
        else if (matchesKeywordFuzzy(n, ['fosfor'])) icon = 'alch_phosphorus';
        else if (matchesKeywordFuzzy(n, ['ledek'])) icon = 'alch_saltpeter';
        else if (matchesKeywordFuzzy(n, ['rumelka'])) icon = 'alch_cinnabar';
        else if (matchesKeywordFuzzy(n, ['sira'])) icon = 'alch_sulfur';
        else if (matchesKeywordFuzzy(n, ['pryskyrice', 'smula'])) icon = 'alch_resin';
        else if (matchesKeywordFuzzy(n, ['jatra'])) icon = 'liver';
        else if (matchesKeywordFuzzy(n, ['plice'])) icon = 'lungs';
        else if (matchesKeywordFuzzy(n, ['slachy', 'slacha'])) icon = 'tendons';
        else if (matchesKeywordFuzzy(n, ['krev selmy', 'krev'])) icon = 'beast_blood';
        else if (matchesKeywordFuzzy(n, ['oko nocniho tvora'])) icon = 'eye_night';
        else if (matchesKeywordFuzzy(n, ['hrib hnedak', 'hnedak'])) icon = 'mush_hneda_hrz';
        else if (matchesKeywordFuzzy(n, ['zavojenka'])) icon = 'mush_zavojenka';
        else if (matchesKeywordFuzzy(n, ['houbicky halusky', 'halusky'])) icon = 'mush_halusky';
        else if (matchesKeywordFuzzy(n, ['moglar'])) icon = 'mush_moglar';
        else if (matchesKeywordFuzzy(n, ['prasivka jeskynni', 'prasivka'])) icon = 'mush_prasivka';
        else if (matchesKeywordFuzzy(n, [
          'betel', 'divizna', 'hermank', 'hermanek', 'koka', 'kopriva', 'kostival', 'kozlik',
          'levandule', 'libecek', 'mata', 'materidouska', 'medunka', 'medvedi cesnek',
          'pampeliska', 'pelynek', 'rozmaryn', 'svetlik', 'salvej babske ucho', 'salvej',
          'trezalka', 'blin', 'bolehlav', 'durman', 'koniklec', 'konvalinka', 'naprstnik',
          'rulik', 'tis', 'vrani oko', 'vratic', 'babizna', 'babelsky narcis', 'bulbina',
          'carobyli', 'ctyrlistek', 'dabelsky listek', 'draci jazyk', 'dwirmor nor', 'cerna briza',
          'chmel', 'jmeli modre', 'jmeli', 'kosatec draci', 'kosatec', 'kostipoj',
          'lotos belostny', 'lotos cerny', 'lotos', 'makovice', 'mandragora',
          'medvedi kozisek', 'motyli kridlo', 'oko pisku', 'omej vlci mor', 'omej',
          'ortus', 'zivy kvet', 'paliva smrst', 'paprika demonicka', 'posvatny dub', 'zaludy',
          'skreti uhli', 'vili dotyk', 'vlkodav', 'zlate kapradi', 'kapradi', 'bylina', 'bylinky', 'bylinka'
        ])) icon = (fallbackIcon && HERB_BUNDLE_VARIANTS.includes(fallbackIcon)) ? fallbackIcon : getRandomHerbBundleIconKey();
        else if (matchesKeywordFuzzy(n, ['kuze', 'kozesina'])) {
          if (matchesKeywordFuzzy(n, ['vlk', 'vlci'])) icon = 'skin_wolf';
          else if (matchesKeywordFuzzy(n, ['medved', 'medvedi'])) icon = 'skin_bear';
          else if (matchesKeywordFuzzy(n, ['jelen', 'jeleni', 'srnci'])) icon = 'skin_deer';
          else if (matchesKeywordFuzzy(n, ['divocak', 'kance', 'kanec'])) icon = 'skin_boar';
          else icon = 'skin_generic';
        }
        else if (matchesKeywordFuzzy(n, ['fletna', 'pistala'])) icon = 'flute';
        else if (matchesKeywordFuzzy(n, ['loutna', 'kytara', 'harfa'])) icon = 'lute';
        else if (matchesKeywordFuzzy(n, ['buben', 'bubinek'])) icon = 'drum';
        else if (matchesKeywordFuzzy(n, ['granat'])) icon = 'grenade';
        else if (matchesKeywordFuzzy(n, ['bomba', 'vybusnina', 'trhavina'])) icon = 'bomb';
        else if (matchesKeywordFuzzy(n, ['bylinka', 'bylinky', 'leciva'])) icon = 'herb';
        else if (matchesKeywordFuzzy(n, ['maliny', 'malina'])) icon = 'raspberries';
        else if (matchesKeywordFuzzy(n, ['boruvky', 'boruvka'])) icon = 'blueberries';
        else if (matchesKeywordFuzzy(n, ['jahody', 'jahoda'])) icon = 'strawberries';
        else if (matchesKeywordFuzzy(n, ['lektvar', 'elixir', 'odvar', 'jed', 'protijed', 'kyselina'])) {
          if (matchesKeywordFuzzy(n, ['kyselina', 'jed', 'otrav', 'zelen'])) icon = 'potion_green';
          else if (matchesKeywordFuzzy(n, ['zdrav', 'leciv', 'ranhoj', 'cerven', 'krev'])) icon = 'potion_red';
          else if (matchesKeywordFuzzy(n, ['fialov', 'temn', 'stinov'])) icon = 'potion_purple';
          else if (matchesKeywordFuzzy(n, ['modr', 'mana', 'dusev', 'special'])) icon = 'potion_blue';
          else icon = 'potion_blue';
        }
        else if (matchesKeywordFuzzy(n, ['prsten', 'prstynek'])) icon = 'ring';
        else if (matchesKeywordFuzzy(n, ['nahrdelnik', 'retezek', 'amulet', 'medailon'])) icon = 'necklace';
        else if (matchesKeywordFuzzy(n, ['vnitrnosti', 'streva', 'organy'])) icon = 'entrails';
        else if (matchesKeywordFuzzy(n, ['oci', 'oko'])) icon = 'eye';
        else if (matchesKeywordFuzzy(n, ['usi', 'ucho'])) icon = 'ear';
        else if (matchesKeywordFuzzy(n, ['ruka', 'ruku', 'tlapa', 'tlapu'])) icon = 'hand';
        else if (matchesKeywordFuzzy(n, ['noha', 'nohu'])) icon = 'leg';
        else if (matchesKeywordFuzzy(n, ['mozek'])) icon = 'brain';
        else if (matchesKeywordFuzzy(n, ['srdce'])) icon = 'heart';
        else if (matchesKeywordFuzzy(n, ['hlava', 'lebka'])) icon = 'skull_head';
        else if (matchesKeywordFuzzy(n, ['zelezna zasoba', 'zasoba jidla', 'suchar'])) icon = 'hardtack';
        else if (matchesKeywordFuzzy(n, ['vyborne', 'vyborny', 'vyborna', 'vynikajic', 'delikates', 'lahudka', 'hostina'])) icon = 'food_exquisite';
        else if (matchesKeywordFuzzy(n, ['grilovan', 'opekan', 'pecen'])) icon = 'food_grilled';
        else if (matchesKeywordFuzzy(n, ['varena zelenina', 'varene zelenina', 'zelenina'])) icon = 'boiled_veggies';
        else if (matchesKeywordFuzzy(n, ['varen', 'polevk', 'gulas', 'kase', 'miska'])) icon = 'food_boiled';
        else if (matchesKeywordFuzzy(n, ['stika', 'stiku'])) icon = 'fish_pike';
        else if (matchesKeywordFuzzy(n, ['kapr', 'kapra'])) icon = 'fish_carp';
        else if (matchesKeywordFuzzy(n, ['sumec', 'sumce'])) icon = 'fish_catfish';
        else if (matchesKeywordFuzzy(n, ['tunak', 'tunaka'])) icon = 'fish_tuna';
        else if (matchesKeywordFuzzy(n, ['ryba', 'ryby', 'rybi', 'losos', 'pstruh', 'candat'])) icon = 'fish_generic';
        else if (matchesKeywordFuzzy(n, ['syrove', 'syrovy', 'syrova'])) {
          if (matchesKeywordFuzzy(n, ['kure', 'kureci'])) icon = 'meat_raw_chicken';
          else if (matchesKeywordFuzzy(n, ['vlk', 'vlci'])) icon = 'meat_raw_wolf';
          else if (matchesKeywordFuzzy(n, ['medved', 'medvedi'])) icon = 'meat_raw_bear';
          else icon = 'meat_raw_other';
        }
        else if (matchesKeywordFuzzy(n, ['kure', 'kureci'])) icon = 'meat_raw_chicken';
        else if (matchesKeywordFuzzy(n, ['vlci maso', 'maso z vlka'])) icon = 'meat_raw_wolf';
        else if (matchesKeywordFuzzy(n, ['medvedi maso', 'maso z medveda'])) icon = 'meat_raw_bear';
        else if (matchesKeywordFuzzy(n, ['maso'])) icon = 'hardtack';
        else if (matchesKeywordFuzzy(n, ['mech na vodu', 'mech'])) icon = 'waterskin';
        else if (matchesKeywordFuzzy(n, ['sedmicka', 'vino', 'vina', 'lahev', 'flaska', 'korbel', 'pivo', 'rum', 'palenka', 'sud'])) icon = 'wine';
        else if (matchesKeywordFuzzy(n, ['lucerna', 'lampa'])) icon = 'lantern';
        else if (matchesKeywordFuzzy(n, ['toulec'])) icon = 'arrows';
        else if (matchesKeywordFuzzy(n, ['luk', 'kuse', 'prak', 'ostep'])) icon = 'bow';
        else if (matchesKeywordFuzzy(n, ['sekera', 'palcat', 'kopi', 'halapartna', 'zbran'])) icon = 'sword';
        else if (matchesKeywordFuzzy(n, ['stit', 'pukler', 'paveza'])) icon = 'shield';
        else if (matchesKeywordFuzzy(n, ['kape', 'kapuce', 'prilba', 'helma', 'klobouk', 'cepec', 'koruna'])) icon = 'head';
        else if (matchesKeywordFuzzy(n, ['rukavice', 'pestnice', 'naramky'])) icon = 'gloves';
        else if (matchesKeywordFuzzy(n, ['kalhoty', 'nohavice', 'sukne', 'kilt'])) icon = 'pants';
        else if (matchesKeywordFuzzy(n, ['boty', 'skorne', 'sandaly', 'obuv', 'holinky'])) icon = 'boots';
        else if (matchesKeywordFuzzy(n, ['plast', 'pelerina', 'kaban'])) icon = 'cloak';
        else if (matchesKeywordFuzzy(n, ['jidlo', 'chleba', 'syr', 'proviant', 'klobasa'])) icon = 'food';
        else if (matchesKeywordFuzzy(n, ['kotvicka', 'pouta', 'spacak'])) icon = 'rope';
        else if (matchesKeywordFuzzy(n, ['kniha', 'svitek', 'mapa', 'denik', 'pergamen', 'grimoar', 'inkoust'])) icon = 'book';
        else if (matchesKeywordFuzzy(n, ['safir'])) icon = 'gem_sapphire';
        else if (matchesKeywordFuzzy(n, ['diamant'])) icon = 'gem_diamond';
        else if (matchesKeywordFuzzy(n, ['rubin'])) icon = 'gem_ruby';
        else if (matchesKeywordFuzzy(n, ['smaragd'])) icon = 'gem_emerald';
        else if (matchesKeywordFuzzy(n, ['opal'])) icon = 'gem_opal';
        else if (matchesKeywordFuzzy(n, ['akvamarin'])) icon = 'gem_aquamarine';
        else if (matchesKeywordFuzzy(n, ['topaz'])) icon = 'gem_topaz';
        else if (matchesKeywordFuzzy(n, ['ametyst'])) icon = 'gem_amethyst';
        else if (matchesKeywordFuzzy(n, ['krystal', 'krystaly'])) {
          if (matchesKeywordFuzzy(n, ['cerven', 'rud'])) icon = 'crystal_red';
          else if (matchesKeywordFuzzy(n, ['modr', 'azur'])) icon = 'crystal_blue';
          else if (matchesKeywordFuzzy(n, ['zelen'])) icon = 'crystal_green';
          else if (matchesKeywordFuzzy(n, ['zlut', 'zlat'])) icon = 'crystal_yellow';
          else if (matchesKeywordFuzzy(n, ['fialov', 'purpur'])) icon = 'crystal_purple';
          else if (matchesKeywordFuzzy(n, ['cern', 'tmav'])) icon = 'crystal_black';
          else icon = 'crystal_generic';
        }
        else if (matchesKeywordFuzzy(n, ['kamen', 'kameny', 'oblazek'])) {
          if (matchesKeywordFuzzy(n, ['cerven', 'rud'])) icon = 'stone_red';
          else if (matchesKeywordFuzzy(n, ['modr', 'azur'])) icon = 'stone_blue';
          else if (matchesKeywordFuzzy(n, ['zelen'])) icon = 'stone_green';
          else if (matchesKeywordFuzzy(n, ['zlut', 'zlat'])) icon = 'stone_yellow';
          else if (matchesKeywordFuzzy(n, ['fialov', 'purpur'])) icon = 'stone_purple';
          else if (matchesKeywordFuzzy(n, ['bil', 'svetl'])) icon = 'stone_white';
          else if (matchesKeywordFuzzy(n, ['cern', 'tmav'])) icon = 'stone_black';
          else icon = 'stone_generic';
        }
        else if (matchesKeywordFuzzy(n, ['drahokam', 'artefakt', 'relikvie', 'unikat', 'sperk'])) icon = 'gem';
      }

      const isFillable = [
        'wine', 'lantern', 'waterskin', 'pantry_oil', 'pantry_water', 'pantry_milk', 'pantry_vinegar',
        'flammable_oil', 'urine_bottle', 'spider_ichor',
        'potion', 'potion_green', 'potion_blue', 'potion_purple', 'potion_red',
        'pot_water', 'pot_food', 'cauldron_water', 'cauldron_food', 'cauldron_potion'
      ].includes(icon);

      let equipSlot = null;
      if (['sword', 'sword_fire', 'sword_ice', 'sword_poison', 'sword_epic', 'dagger', 'dagger_fire', 'dagger_ice', 'dagger_poison', 'dagger_epic', 'knife', 'wand_generic', 'wand_fire', 'wand_water', 'wand_earth', 'wand_air', 'harpoon'].includes(icon)) {
        equipSlot = 'melee';
      } else if (icon === 'bow') {
        equipSlot = 'ranged';
      } else if (['arrows', 'arrow_fire', 'arrow_ice', 'arrow_poison', 'arrow_magic', 'arrow_explosive'].includes(icon)) {
        equipSlot = 'quiver';
      } else if (icon === 'shield') {
        equipSlot = 'shield';
      } else if (['armor', 'armor_leather', 'armor_iron', 'armor_magic', 'robe_fire', 'robe_water', 'robe_earth', 'robe_air', 'robe_shadow', 'robe_magic', 'stealth_clothes', 'travel_clothes', 'clothes_generic'].includes(icon)) {
        equipSlot = 'armor';
      } else if (icon === 'head') {
        equipSlot = 'head';
      } else if (icon === 'gloves') {
        equipSlot = 'gloves';
      } else if (icon === 'pants') {
        equipSlot = 'pants';
      } else if (icon === 'boots') {
        equipSlot = 'boots';
      } else if (icon === 'cloak') {
        equipSlot = 'cloak';
      }

      let category = 'gear';
      if ([
        'sword', 'sword_fire', 'sword_ice', 'sword_poison', 'sword_epic',
        'dagger', 'dagger_fire', 'dagger_ice', 'dagger_poison', 'dagger_epic', 'knife',
        'wand_generic', 'wand_fire', 'wand_water', 'wand_earth', 'wand_air',
        'bow', 'arrows', 'arrow_fire', 'arrow_ice', 'arrow_poison', 'arrow_magic', 'arrow_explosive',
        'shield', 'armor', 'armor_leather', 'armor_iron', 'armor_magic',
        'robe_fire', 'robe_water', 'robe_earth', 'robe_air', 'robe_shadow', 'robe_magic',
        'stealth_clothes', 'travel_clothes', 'clothes_generic', 'head', 'gloves', 'pants', 'boots', 'cloak',
        'bomb', 'grenade', 'claws', 'harpoon', 'trap', 'gunpowder_pouch', 'gunpowder_barrel'
      ].includes(icon)) {
        category = 'combat';
      } else if ([
        'potion', 'potion_green', 'potion_blue', 'potion_purple', 'potion_red',
        'wine', 'waterskin', 'food', 'food_grilled', 'food_boiled', 'boiled_veggies',
        'pot_water', 'pot_food', 'cauldron_water', 'cauldron_food', 'cauldron_potion',
        'food_exquisite', 'hardtack', 'dried_meat',
        'meat_raw_chicken', 'meat_raw_wolf', 'meat_raw_bear', 'meat_raw_other',
        'fish_pike', 'fish_carp', 'fish_catfish', 'fish_tuna', 'fish_generic',
        'herb', 'raspberries', 'blueberries', 'strawberries',
        'pantry_oil', 'pantry_flour', 'pantry_salt', 'pantry_pepper', 'pantry_butter',
        'pantry_sugar', 'pantry_honey', 'pantry_water', 'pantry_milk', 'pantry_vinegar',
        'pantry_yeast', 'pantry_rice', 'potato', 'onion', 'garlic',
        'fruit_apple', 'fruit_pear', 'fruit_plum', 'fruit_cherry', 'fruit_peach',
        'fruit_grapes', 'fruit_citrus', 'fruit_melon', 'fruit_exotic', 'fruit_olives',
        'berry_blackberry', 'berry_currant', 'veg_carrot', 'veg_beetroot', 'veg_cabbage',
        'veg_brassica', 'veg_leafy', 'veg_tomato', 'veg_cucumber', 'veg_pepper',
        'veg_pumpkin', 'veg_stalk', 'veg_artichoke', 'nut_chestnut', 'nut_walnut',
        'mushroom_bolete', 'mushroom_chanterelle', 'mushroom_parasol', 'mushroom_button',
        'mushroom_morel', 'mushroom_fly_agaric', 'swamp_weed'
      ].includes(icon)) {
        category = 'consumable';
      }

      return { icon, isFillable, equipSlot, category };
    }


    function autoResizeTextarea(el) {
      if (!el) return;
      el.style.height = 'auto';
      el.style.height = Math.max(52, el.scrollHeight) + 'px';
    }

    function autoResizeAllGrimoireTextareas() {
      document.querySelectorAll('#tab-grimoire textarea.auto-expand-textarea').forEach(el => {
        autoResizeTextarea(el);
      });
    }

    function switchTab(tabId) {
      state.activeTab = tabId;
      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.toggle('hidden', p.id !== `tab-${tabId}`);
      });

      document.querySelectorAll('.tab-btn').forEach(btn => {
        const active = btn.dataset.tab === tabId;
        btn.className = active
          ? 'tab-btn px-3 py-2 rounded-xl font-semibold text-xs lg:text-sm border border-gold bg-parchmentCard text-goldBright shadow transition flex items-center justify-center gap-2 cursor-pointer'
          : 'tab-btn px-3 py-2 rounded-xl font-medium text-xs lg:text-sm border border-borderWarm bg-obsidian/70 hover:bg-parchmentDark text-inkMuted hover:text-inkLight transition flex items-center justify-center gap-2 cursor-pointer';
      });

      document.querySelectorAll('.mobile-tab-btn').forEach(btn => {
        const active = btn.dataset.tab === tabId;
        btn.className = active
          ? 'mobile-tab-btn min-h-[44px] py-1 px-1 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold border border-gold bg-parchmentCard text-goldBright transition cursor-pointer'
          : 'mobile-tab-btn min-h-[44px] py-1 px-1 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border border-transparent text-inkMuted hover:text-inkLight transition cursor-pointer';
      });

      if (tabId === 'grimoire') {
        requestAnimationFrame(() => autoResizeAllGrimoireTextareas());
      }

      saveState();
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const styles = {
        info: 'bg-parchmentCard border-gold/60 text-inkLight',
        success: 'bg-emerald-950/95 border-emerald-500/60 text-emerald-100',
        warn: 'bg-red-950/95 border-red-500/60 text-red-100'
      };
      toast.className = `pointer-events-auto px-4 py-2.5 rounded-xl border shadow-xl text-xs sm:text-sm font-medium transition-all duration-300 ${styles[type] || styles.info}`;
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    function escapeHTML(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function bindCharacterInputs() {
      document.querySelectorAll('[data-char]').forEach(el => {
        const key = el.dataset.char;
        el.value = state.character[key] ?? '';
        el.oninput = () => {
          state.character[key] = el.value;
          saveState();
        };
      });
    }

    function formatSignedNumber(num) {
      if (num > 0) return `+${num}`;
      return String(num);
    }

    function renderAttributes() {
      const grid = document.getElementById('attributes-grid');
      grid.innerHTML = ATTRIBUTE_DEFS.map(attr => {
        const data = state.attributes[attr.key] || { value: '', mod: '' };
        const autoMod = calcAttributeModFromValue(data.value);
        if (autoMod !== null) {
          data.mod = formatSignedNumber(autoMod);
        }
        return `
          <div class="bg-parchmentDark border border-borderWarm rounded-lg p-1.5 text-center flex flex-col justify-between">
            <div>
              <div class="font-serif font-bold text-xs text-goldBright leading-tight">${attr.key}</div>
              <div class="text-[9px] text-inkMuted mb-1 truncate">${attr.label}</div>
            </div>
            <div class="space-y-1">
              <div class="bg-obsidian border border-borderWarm rounded p-0.5">
                <input type="text" placeholder="Hodn." value="${escapeHTML(data.value)}"
                  oninput="updateAttribute('${attr.key}', 'value', this.value)"
                  class="w-full bg-transparent text-center text-sm font-bold text-inkLight focus:outline-none" />
              </div>
              <div class="bg-obsidian/80 border border-gold/30 rounded p-0.5">
                <span class="block text-[8px] uppercase text-inkMuted leading-none">Oprava</span>
                <input type="text" id="attr-mod-${attr.key}" placeholder="—" value="${escapeHTML(data.mod)}"
                  oninput="updateAttribute('${attr.key}', 'mod', this.value)"
                  class="w-full bg-transparent text-center text-xs font-semibold text-goldBright focus:outline-none" />
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function updateAttribute(key, field, val) {
      if (!state.attributes[key]) state.attributes[key] = { value: '', mod: '' };
      state.attributes[key][field] = val;

      if (field === 'value') {
        const autoMod = calcAttributeModFromValue(val);
        const modStr = autoMod !== null ? formatSignedNumber(autoMod) : '';
        state.attributes[key].mod = modStr;
        const modInput = document.getElementById(`attr-mod-${key}`);
        if (modInput) modInput.value = modStr;
      }

      applyDerivedFromAttributes(key);
      syncWeaponUcOcInputs();
      syncSkillTotalInputs();
      saveState();
    }

    function attrOptionsHTML(selected) {
      return ATTRIBUTE_DEFS.map(a =>
        `<option value="${a.key}" ${selected === a.key ? 'selected' : ''}>${a.key}</option>`
      ).join('');
    }

    function renderWeapons() {
      recalculateAllWeaponsUcOc();
      const tbody = document.getElementById('weapons-tbody');
      const mobileList = document.getElementById('weapons-mobile-list');

      if (!state.weapons.length) {
        tbody.innerHTML = `<tr><td colspan="8" class="py-2 text-center text-xs text-inkMuted italic">Žádné zbraně.</td></tr>`;
        mobileList.innerHTML = `<p class="text-xs text-inkMuted italic text-center py-2">Žádné zbraně.</p>`;
        return;
      }

      tbody.innerHTML = state.weapons.map((w, idx) => `
        <tr class="hover:bg-parchmentDark/60">
          <td class="py-1 px-1">
            <input type="text" placeholder="Název zbraně" value="${escapeHTML(w.name)}"
              oninput="updateWeapon(${idx}, 'name', this.value)"
              class="w-full px-1.5 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-inkLight" />
          </td>
          <td class="py-1 px-1">
            <select onchange="updateWeapon(${idx}, 'attr', this.value)"
              class="w-full px-1 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-center text-inkLight">
              ${attrOptionsHTML(w.attr)}
            </select>
          </td>
          <td class="py-1 px-1">
            <input type="text" placeholder="—" value="${escapeHTML(w.attack)}"
              oninput="updateWeapon(${idx}, 'attack', this.value)"
              class="w-12 mx-auto block px-1 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-center text-inkLight" />
          </td>
          <td class="py-1 px-1">
            <input type="text" placeholder="—" value="${escapeHTML(w.damage)}"
              oninput="updateWeapon(${idx}, 'damage', this.value)"
              class="w-12 mx-auto block px-1 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-center text-inkLight" />
          </td>
          <td class="py-1 px-1">
            <input type="text" placeholder="—" value="${escapeHTML(w.defense)}"
              oninput="updateWeapon(${idx}, 'defense', this.value)"
              class="w-12 mx-auto block px-1 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-center text-inkLight" />
          </td>
          <td class="py-1 px-1">
            <input type="text" id="weapon-uc-${idx}" placeholder="—" value="${escapeHTML(w.uc)}"
              oninput="updateWeapon(${idx}, 'uc', this.value)"
              class="w-12 mx-auto block px-1 py-1 rounded bg-obsidian border border-gold/40 focus:border-gold focus:outline-none text-xs text-center font-bold text-goldBright" />
          </td>
          <td class="py-1 px-1">
            <input type="text" id="weapon-oc-${idx}" placeholder="—" value="${escapeHTML(w.oc)}"
              oninput="updateWeapon(${idx}, 'oc', this.value)"
              class="w-12 mx-auto block px-1 py-1 rounded bg-obsidian border border-gold/40 focus:border-gold focus:outline-none text-xs text-center font-bold text-goldBright" />
          </td>
          <td class="py-1 px-0.5 text-center no-print">
            <button type="button" onclick="removeWeaponRow(${idx})" class="w-6 h-6 rounded bg-crimson/20 hover:bg-crimson/40 text-red-300 text-xs cursor-pointer">&times;</button>
          </td>
        </tr>
      `).join('');

      mobileList.innerHTML = state.weapons.map((w, idx) => `
        <div class="bg-parchmentDark border border-borderWarm rounded-lg p-2 space-y-1.5">
          <div class="flex items-center gap-1.5">
            <input type="text" placeholder="Název zbraně" value="${escapeHTML(w.name)}"
              oninput="updateWeapon(${idx}, 'name', this.value)"
              class="flex-1 px-2 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs font-medium text-inkLight" />
            <select onchange="updateWeapon(${idx}, 'attr', this.value)"
              class="px-1.5 py-1 rounded bg-obsidian border border-borderWarm text-xs text-inkLight">
              ${attrOptionsHTML(w.attr)}
            </select>
            <button type="button" onclick="removeWeaponRow(${idx})" class="w-7 h-7 rounded bg-crimson/25 text-red-300 text-sm cursor-pointer">&times;</button>
          </div>
          <div class="grid grid-cols-5 gap-1 text-center">
            <div class="bg-obsidian border border-borderWarm rounded p-0.5">
              <span class="block text-[9px] text-inkMuted">Útoč.</span>
              <input type="text" placeholder="—" value="${escapeHTML(w.attack)}" oninput="updateWeapon(${idx}, 'attack', this.value)" class="w-full bg-transparent text-center text-xs text-inkLight focus:outline-none" />
            </div>
            <div class="bg-obsidian border border-borderWarm rounded p-0.5">
              <span class="block text-[9px] text-inkMuted">Zran.</span>
              <input type="text" placeholder="—" value="${escapeHTML(w.damage)}" oninput="updateWeapon(${idx}, 'damage', this.value)" class="w-full bg-transparent text-center text-xs text-inkLight focus:outline-none" />
            </div>
            <div class="bg-obsidian border border-borderWarm rounded p-0.5">
              <span class="block text-[9px] text-inkMuted">Obr.</span>
              <input type="text" placeholder="—" value="${escapeHTML(w.defense)}" oninput="updateWeapon(${idx}, 'defense', this.value)" class="w-full bg-transparent text-center text-xs text-inkLight focus:outline-none" />
            </div>
            <div class="bg-obsidian border border-gold/40 rounded p-0.5">
              <span class="block text-[9px] text-goldBright">ÚČ</span>
              <input type="text" id="weapon-uc-m-${idx}" placeholder="—" value="${escapeHTML(w.uc)}" oninput="updateWeapon(${idx}, 'uc', this.value)" class="w-full bg-transparent text-center text-xs font-bold text-goldBright focus:outline-none" />
            </div>
            <div class="bg-obsidian border border-gold/40 rounded p-0.5">
              <span class="block text-[9px] text-goldBright">OČ</span>
              <input type="text" id="weapon-oc-m-${idx}" placeholder="—" value="${escapeHTML(w.oc)}" oninput="updateWeapon(${idx}, 'oc', this.value)" class="w-full bg-transparent text-center text-xs font-bold text-goldBright focus:outline-none" />
            </div>
          </div>
        </div>
      `).join('');
    }

    function updateWeapon(idx, field, val) {
      if (!state.weapons[idx]) return;
      state.weapons[idx][field] = val;
      if (field === 'attr' || field === 'attack' || field === 'defense') {
        syncWeaponUcOcInputs();
      }
      saveState();
    }

    function addWeaponRow() {
      state.weapons.push({ id: uid(), name: '', attr: 'SIL', attack: '', damage: '', defense: '', uc: '', oc: '' });
      renderWeapons();
      saveState();
    }

    function removeWeaponRow(idx) {
      state.weapons.splice(idx, 1);
      renderWeapons();
      saveState();
    }

    function parseSignedNumber(val) {
      const cleaned = String(val ?? '').trim().replace(',', '.').replace(/^\+/, '');
      if (!cleaned) return null;
      const num = Number(cleaned);
      return Number.isFinite(num) ? num : null;
    }

    function computeSkillTotal(skill) {
      const rankNum = parseSignedNumber(skill.rank);
      const attrObj = state.attributes[skill.attr] || { value: '', mod: '' };
      let modNum = calcAttributeModFromValue(attrObj.value);
      if (modNum === null) {
        modNum = parseSignedNumber(attrObj.mod);
      }

      if (rankNum === null && modNum === null) return { display: '—', numeric: null };
      const sum = (rankNum || 0) + (modNum || 0);
      return { display: String(sum), numeric: sum };
    }

    function renderSkills() {
      const grid = document.getElementById('skills-grid');
      grid.innerHTML = state.skills.map((sk, idx) => {
        const total = computeSkillTotal(sk);
        return `
          <div class="flex items-center gap-1 bg-parchmentDark border border-borderWarm rounded-lg px-1.5 py-1">
            <input type="text" placeholder="Dovednost ${idx + 1}" value="${escapeHTML(sk.name)}"
              oninput="updateSkill(${idx}, 'name', this.value)"
              class="flex-1 min-w-0 px-1.5 py-0.5 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-inkLight" />
            <select onchange="updateSkill(${idx}, 'attr', this.value)"
              class="px-1 py-0.5 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-[11px] text-inkLight shrink-0">
              ${attrOptionsHTML(sk.attr)}
            </select>
            <input type="text" placeholder="0" value="${escapeHTML(sk.rank)}" title="Stupeň / hodnota dovednosti"
              oninput="updateSkill(${idx}, 'rank', this.value)"
              class="w-10 px-1 py-0.5 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-center font-semibold text-inkLight shrink-0" />
            <div class="w-11 px-1 py-0.5 rounded bg-obsidian/90 border border-gold/40 text-center shrink-0" title="Celkový bonus = hodnota dovednosti + oprava atributu">
              <span id="skill-total-${idx}" class="text-xs font-bold text-goldBright">${escapeHTML(total.display)}</span>
            </div>
            <button type="button" onclick="removeSkillRow(${idx})" class="w-6 h-6 rounded bg-crimson/20 hover:bg-crimson/40 text-red-300 text-xs shrink-0 cursor-pointer no-print">&times;</button>
          </div>
        `;
      }).join('');
    }

    function updateSkill(idx, field, val) {
      if (!state.skills[idx]) return;
      state.skills[idx][field] = val;
      if (field === 'rank' || field === 'attr') {
        const totalEl = document.getElementById(`skill-total-${idx}`);
        if (totalEl) totalEl.textContent = computeSkillTotal(state.skills[idx]).display;
      }
      saveState();
    }

    function addSkillRow() {
      state.skills.push({ id: uid(), name: '', rank: '', attr: 'SIL' });
      renderSkills();
      saveState();
    }

    function removeSkillRow(idx) {
      state.skills.splice(idx, 1);
      renderSkills();
      saveState();
    }

    function toggleAddItemForm() {
      const form = document.getElementById('add-item-form');
      const label = document.getElementById('toggle-add-form-label');
      if (!form) return;
      const isHidden = form.classList.contains('hidden');
      if (isHidden) {
        form.classList.remove('hidden');
        form.classList.add('grid');
        if (label) label.textContent = 'Skrýt formulář přidání';
        document.getElementById('new-item-name')?.focus();
      } else {
        form.classList.add('hidden');
        form.classList.remove('grid');
        if (label) label.textContent = '+ Přidat nový předmět do báglu';
      }
    }

    function setInventoryFilter(filterKey) {
      inventoryFilter = filterKey;
      document.querySelectorAll('.inv-filter-btn').forEach(btn => {
        const active = btn.dataset.filter === filterKey;
        btn.className = active
          ? 'inv-filter-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-gold bg-parchmentCard text-goldBright transition shrink-0 cursor-pointer'
          : 'inv-filter-btn px-2.5 py-1 rounded-lg text-[11px] font-medium border border-borderWarm bg-obsidian/70 hover:bg-parchmentDark text-inkMuted hover:text-inkLight transition shrink-0 cursor-pointer';
      });
      renderInventory();
    }

    function setInventorySearch(val) {
      inventorySearch = val;
      const clearBtn = document.getElementById('inv-search-clear');
      if (clearBtn) clearBtn.classList.toggle('hidden', !val);
      renderInventory();
    }

    function clearInventorySearch() {
      const input = document.getElementById('inv-search-input');
      if (input) input.value = '';
      setInventorySearch('');
    }

    function handleAddItem(e) {
      e.preventDefault();
      const nameInput = document.getElementById('new-item-name');
      const qtyInput = document.getElementById('new-item-qty');
      const weightInput = document.getElementById('new-item-weight');
      const iconSelect = document.getElementById('new-item-icon');
      const hintEl = document.getElementById('new-item-weight-hint');

      const name = nameInput.value.trim();
      if (!name) return;

      const meta = detectItemMeta(name, iconSelect.value);
      let finalWeight = weightInput.value.trim();
      if (finalWeight === '') {
        const est = estimateItemWeightKg(name);
        if (est.weight !== null) finalWeight = String(est.weight);
      }

      state.inventory.push({
        id: uid(),
        name,
        qty: qtyInput.value.trim() || '1 ks',
        weight: finalWeight,
        note: '',
        icon: meta.icon,
        fill: meta.isFillable ? 100 : null,
        equipped: false
      });

      nameInput.value = '';
      qtyInput.value = '';
      weightInput.value = '';
      iconSelect.value = 'auto';
      newItemWeightManuallyEdited = false;
      if (hintEl) hintEl.textContent = '';

      renderInventory();
      renderPaperDoll();
      saveState();
      showToast(`Přidáno do báglu: ${name}`, 'success');
    }

    function updateInventoryItem(idx, field, val) {
      if (!state.inventory[idx]) return;
      state.inventory[idx][field] = val;
      if (field === 'name') {
        const meta = detectItemMeta(val, 'auto', state.inventory[idx].icon);
        state.inventory[idx].icon = meta.icon;
        if (meta.isFillable && typeof state.inventory[idx].fill !== 'number') {
          state.inventory[idx].fill = 100;
        }
      }
      renderInventory();
      renderPaperDoll();
      saveState();
    }

    function removeInventoryItem(idx) {
      if (!state.inventory[idx]) return;
      const removed = state.inventory.splice(idx, 1)[0];
      if (activeModalItemIndex === idx) closeItemModal();
      renderInventory();
      renderPaperDoll();
      saveState();
      showToast(`Vyhozeno z báglu: ${removed.name}`, 'info');
    }

    function toggleEquipItem(idx) {
      const item = state.inventory[idx];
      if (!item) return;

      if (item.equipped) {
        item.equipped = false;
        renderInventory();
        renderPaperDoll();
        if (activeModalItemIndex === idx) syncModalContent(idx);
        saveState();
        return;
      }

      const meta = detectItemMeta(item.name, item.icon);
      if (meta.equipSlot) {
        state.inventory.forEach((other, i) => {
          if (i !== idx && other.equipped) {
            const otherMeta = detectItemMeta(other.name, other.icon);
            if (otherMeta.equipSlot === meta.equipSlot) other.equipped = false;
          }
        });
      }
      item.equipped = true;

      renderInventory();
      renderPaperDoll();
      if (activeModalItemIndex === idx) syncModalContent(idx);
      saveState();

      openEquipAssignModal(idx);
    }

    function openEquipAssignModal(idx) {
      const item = state.inventory[idx];
      if (!item) return;
      pendingEquipItemIndex = idx;
      const titleEl = document.getElementById('equip-assign-title');
      if (titleEl) titleEl.textContent = item.name;
      const modal = document.getElementById('equip-assign-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeEquipAssignModal() {
      pendingEquipItemIndex = null;
      const modal = document.getElementById('equip-assign-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function applyEquippedAssignment(targetType) {
      const item = state.inventory[pendingEquipItemIndex];
      if (!item) {
        closeEquipAssignModal();
        return;
      }

      if (targetType === 'armor') {
        state.character.armorName = item.name;
        const input = document.querySelector('[data-char="armorName"]');
        if (input) input.value = item.name;
        showToast(`Nasazeno jako Zbroj: ${item.name}`, 'success');
      } else if (targetType === 'shield') {
        state.character.shieldName = item.name;
        const input = document.querySelector('[data-char="shieldName"]');
        if (input) input.value = item.name;
        showToast(`Nasazeno jako Štít: ${item.name}`, 'success');
      } else if (targetType === 'weapon') {
        const meta = detectItemMeta(item.name, item.icon);
        const attr = meta.equipSlot === 'ranged' ? 'OBR' : 'SIL';
        state.weapons.push({
          id: uid(),
          name: item.name,
          attr,
          attack: '',
          damage: '',
          defense: '',
          uc: '',
          oc: ''
        });
        renderWeapons();
        showToast(`Přidáno do Zbraní: ${item.name}`, 'success');
      }

      saveState();
      closeEquipAssignModal();
    }

    function openItemModal(idx) {
      const item = state.inventory[idx];
      if (!item) return;
      activeModalItemIndex = idx;
      syncModalContent(idx);
      const modal = document.getElementById('item-detail-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeItemModal() {
      activeModalItemIndex = null;
      const modal = document.getElementById('item-detail-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function syncModalContent(idx) {
      const item = state.inventory[idx];
      if (!item) return;
      const meta = detectItemMeta(item.name, item.icon);
      const fillVal = typeof item.fill === 'number' ? item.fill : 100;

      document.getElementById('modal-item-icon-preview').innerHTML = getItemIconSVG(meta.icon, 'w-8 h-8', meta.isFillable ? fillVal : null);
      document.getElementById('modal-item-heading').textContent = item.name || 'Bez názvu';
      document.getElementById('modal-item-name').value = item.name || '';
      document.getElementById('modal-item-qty').value = item.qty || '1 ks';
      document.getElementById('modal-item-weight').value = item.weight ?? '';
      document.getElementById('modal-item-icon').value = item.icon || 'bag';
      document.getElementById('modal-item-note').value = item.note || '';

      const totalW = computeItemTotalWeight(item);
      document.getElementById('modal-item-total-weight').textContent = `${formatWeightNumber(totalW)} kg`;

      const potionActionSection = document.getElementById('modal-potion-action-section');
      const isPotion = isPotionItem(item, meta);
      const fillSection = document.getElementById('modal-fill-section');
      if (meta.isFillable && !isPotion) {
        fillSection.classList.remove('hidden');
        document.getElementById('modal-item-fill').value = fillVal;
        document.getElementById('modal-item-fill-label').textContent = `${fillVal}%`;
      } else {
        fillSection.classList.add('hidden');
      }

      if (potionActionSection) {
        if (isPotion) {
          potionActionSection.classList.remove('hidden');
        } else {
          potionActionSection.classList.add('hidden');
        }
      }

      const equipBtn = document.getElementById('modal-equip-btn');
      if (item.equipped) {
        equipBtn.textContent = 'Sundat z postavy';
        equipBtn.className = 'min-h-[40px] px-3 py-2 rounded-xl bg-gold text-obsidian font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer';
      } else {
        equipBtn.textContent = 'Nasadit na postavu';
        equipBtn.className = 'min-h-[40px] px-3 py-2 rounded-xl bg-parchmentCard hover:bg-borderWarm/80 border border-gold/50 text-xs font-semibold text-goldBright flex items-center justify-center gap-1.5 transition cursor-pointer';
      }
    }

    function isPotionItem(item, meta) {
      const icon = item?.icon || meta?.icon || '';
      const n = normalizeText(item?.name || '');
      return (
        ['potion', 'potion_red', 'potion_blue', 'potion_green', 'potion_purple'].includes(icon) ||
        matchesKeywordFuzzy(n, ['lektvar', 'elixir', 'odvar', 'ranhojic'])
      );
    }

    function drinkPotionInModal() {
      if (activeModalItemIndex === null || !state.inventory[activeModalItemIndex]) return;
      const item = state.inventory[activeModalItemIndex];
      const currentCount = Math.max(1, Math.round(parseItemQuantityMultiplier(item.qty)));
      const currentStr = String(item.qty || '').trim();
      const unitMatch = currentStr.match(/^\d+(?:[.,]\d+)?\s*(.*)$/);
      const suffix = unitMatch && unitMatch[1] ? ` ${unitMatch[1].trim()}` : ' ks';

      const wasLastOne = currentCount <= 1;
      if (wasLastOne) {
        state.inventory.splice(activeModalItemIndex, 1);
      } else {
        item.qty = `${currentCount - 1}${suffix}`;
      }

      const existingFlakon = state.inventory.find(
        it => normalizeText(it.name) === 'flakon' || it.icon === 'potion_flakon_empty'
      );

      if (existingFlakon) {
        const flakonCount = Math.max(0, Math.round(parseItemQuantityMultiplier(existingFlakon.qty)));
        const flakonStr = String(existingFlakon.qty || '').trim();
        const flakonUnitMatch = flakonStr.match(/^\d+(?:[.,]\d+)?\s*(.*)$/);
        const flakonSuffix = flakonUnitMatch && flakonUnitMatch[1] ? ` ${flakonUnitMatch[1].trim()}` : ' ks';
        existingFlakon.qty = `${flakonCount + 1}${flakonSuffix}`;
        if (!existingFlakon.weight && existingFlakon.weight !== 0) {
          existingFlakon.weight = '0.05';
        }
      } else {
        state.inventory.push({
          id: uid(),
          name: 'Flakon',
          qty: '1 ks',
          weight: '0.05',
          note: 'Prázdný flakon od lektvaru',
          icon: 'potion_flakon_empty',
          fill: null,
          equipped: false
        });
      }

      renderInventory();
      renderPaperDoll();
      saveState();

      if (wasLastOne) {
        closeItemModal();
      } else {
        const idxToShow = state.inventory.indexOf(item);
        if (idxToShow !== -1) {
          activeModalItemIndex = idxToShow;
          syncModalContent(idxToShow);
        } else {
          closeItemModal();
        }
      }

      showToast('Lektvar vypit, do báglu přidán flakon (0,05 kg).', 'success');
    }

    function handleModalItemFieldChange(field, val) {
      if (activeModalItemIndex === null) return;
      const item = state.inventory[activeModalItemIndex];
      if (!item) return;
      item[field] = val;
      if (field === 'name') {
        document.getElementById('modal-item-heading').textContent = val || 'Bez názvu';
      }
      const totalW = computeItemTotalWeight(item);
      document.getElementById('modal-item-total-weight').textContent = `${formatWeightNumber(totalW)} kg`;
      renderInventory();
      renderPaperDoll();
      saveState();
    }

    function changeModalItemCount(delta) {
      if (activeModalItemIndex === null) return;
      const item = state.inventory[activeModalItemIndex];
      if (!item) return;
      const currentCount = Math.max(0, Math.round(parseItemQuantityMultiplier(item.qty)));
      const nextCount = Math.max(0, currentCount + delta);
      const currentStr = String(item.qty || '').trim();
      const unitMatch = currentStr.match(/^\d+(?:[.,]\d+)?\s*(.*)$/);
      const suffix = unitMatch && unitMatch[1] ? ` ${unitMatch[1].trim()}` : ' ks';
      item.qty = `${nextCount}${suffix}`;
      document.getElementById('modal-item-qty').value = item.qty;
      const totalW = computeItemTotalWeight(item);
      document.getElementById('modal-item-total-weight').textContent = `${formatWeightNumber(totalW)} kg`;
      renderInventory();
      saveState();
    }

    function applyAutoWeightInModal() {
      if (activeModalItemIndex === null) return;
      const item = state.inventory[activeModalItemIndex];
      if (!item) return;
      const est = estimateItemWeightKg(item.name);
      if (est.weight !== null) {
        item.weight = String(est.weight);
        document.getElementById('modal-item-weight').value = item.weight;
        const totalW = computeItemTotalWeight(item);
        document.getElementById('modal-item-total-weight').textContent = `${formatWeightNumber(totalW)} kg`;
        renderInventory();
        saveState();
        showToast(`Odhadnuto: ${formatWeightNumber(est.weight)} kg (${est.reason})`);
      }
    }

    function handleModalItemIconChange(iconVal) {
      if (activeModalItemIndex === null) return;
      const item = state.inventory[activeModalItemIndex];
      if (!item) return;
      const meta = detectItemMeta(item.name, iconVal);
      item.icon = meta.icon;
      if (meta.isFillable && typeof item.fill !== 'number') {
        item.fill = 100;
      }
      syncModalContent(activeModalItemIndex);
      renderInventory();
      renderPaperDoll();
      saveState();
    }

    function handleModalItemFillChange(val) {
      if (activeModalItemIndex === null) return;
      const item = state.inventory[activeModalItemIndex];
      if (!item) return;
      const num = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
      item.fill = num;
      document.getElementById('modal-item-fill-label').textContent = `${num}%`;
      const meta = detectItemMeta(item.name, item.icon);
      document.getElementById('modal-item-icon-preview').innerHTML = getItemIconSVG(meta.icon, 'w-8 h-8', num);
      renderInventory();
      saveState();
    }

    function toggleEquipInModal() {
      if (activeModalItemIndex === null) return;
      toggleEquipItem(activeModalItemIndex);
    }

    function removeItemInModal() {
      if (activeModalItemIndex === null) return;
      removeInventoryItem(activeModalItemIndex);
    }

    function reorderInventoryItems(fromIdx, toIdx) {
      if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0) return;
      if (fromIdx >= state.inventory.length || toIdx >= state.inventory.length) return;
      const [moved] = state.inventory.splice(fromIdx, 1);
      state.inventory.splice(toIdx, 0, moved);
      renderInventory();
      saveState();
    }

    function canDragReorderInventory() {
      return inventoryFilter === 'all' && !inventorySearch.trim();
    }

    let inventorySortable = null;

    function initInventorySortable() {
      const list = document.getElementById('inventory-list');
      if (!list) return;
      if (!inventorySortable) {
        inventorySortable = createInventorySortable(list, {
          canReorder: canDragReorderInventory,
          onReorder: reorderInventoryItems,
          onBlocked: renderInventory
        });
      }
      inventorySortable.option('disabled', !canDragReorderInventory());
    }

    function renderInventory() {
      const list = document.getElementById('inventory-list');
      syncEncumbranceUI();

      const countBadge = document.getElementById('inv-count-badge');
      if (countBadge) countBadge.textContent = `${state.inventory.length} ks`;

      const dragHint = document.getElementById('inv-drag-hint');
      if (dragHint) {
        dragHint.textContent = canDragReorderInventory()
          ? 'Klepnutím na kartičku upravíte položku. Podržením prstu (nebo myší) ji přesunete na jiné místo.'
          : 'Řazení přetažením je dostupné při zobrazení „Vše“ bez aktivního vyhledávání.';
      }

      const searchNorm = normalizeText(inventorySearch);
      const filteredEntries = state.inventory
        .map((item, idx) => ({ item, idx, meta: detectItemMeta(item.name, item.icon) }))
        .filter(({ item, meta }) => {
          if (inventoryFilter === 'equipped' && !item.equipped) return false;
          if (inventoryFilter === 'combat' && meta.category !== 'combat') return false;
          if (inventoryFilter === 'consumable' && meta.category !== 'consumable') return false;
          if (inventoryFilter === 'gear' && meta.category !== 'gear') return false;
          if (searchNorm) {
            const hay = normalizeText(`${item.name} ${item.note || ''}`);
            if (!hay.includes(searchNorm)) return false;
          }
          return true;
        });

      if (!state.inventory.length) {
        list.className = 'block';
        list.innerHTML = `<p class="text-xs sm:text-sm text-inkMuted italic text-center py-6 bg-obsidian/40 rounded-xl border border-dashed border-borderWarm">Bágl je prázdný. Přidej první položku výše.</p>`;
        return;
      }

      if (!filteredEntries.length) {
        list.className = 'block';
        list.innerHTML = `<p class="text-xs sm:text-sm text-inkMuted italic text-center py-6 bg-obsidian/40 rounded-xl border border-dashed border-borderWarm">Žádný předmět neodpovídá zvolenému filtru.</p>`;
        return;
      }

      list.className = 'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-1.5 sm:gap-2.5';
      list.innerHTML = filteredEntries.map(({ item, idx, meta }) => {
        const fillVal = typeof item.fill === 'number' ? item.fill : 100;
        const totalItemKg = computeItemTotalWeight(item);
        const weightLabel = totalItemKg > 0 ? `${formatWeightNumber(totalItemKg)} kg` : '';

        return `
          <div data-inv-idx="${idx}"
            class="inv-tile relative group rounded-xl border ${item.equipped ? 'border-gold bg-parchmentCard shadow-[0_0_12px_rgba(212,163,72,0.18)]' : 'border-borderWarm bg-parchmentDark hover:border-gold/50'} p-2 flex flex-col items-center text-center cursor-pointer min-h-[108px] sm:min-h-[118px] justify-between">

            <button type="button" onclick="event.stopPropagation(); toggleEquipItem(${idx})" title="${item.equipped ? 'Sundat' : 'Nasadit'}"
              class="no-print absolute top-1 left-1 w-6 h-6 rounded-lg border text-[10px] font-bold flex items-center justify-center transition cursor-pointer ${item.equipped ? 'bg-gold text-obsidian border-gold shadow-sm' : 'bg-obsidian/80 text-inkMuted hover:text-goldBright border-borderWarm/80'}">
              ${item.equipped ? '&#9733;' : '&#9734;'}
            </button>

            ${weightLabel ? `
              <span class="absolute top-1 right-1 px-1.5 py-0.5 rounded-md bg-obsidian/85 border border-borderWarm/80 text-[9px] font-semibold text-inkMuted leading-none">
                ${weightLabel}
              </span>
            ` : ''}

            <div class="mt-3 mb-1 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-obsidian/90 border border-borderWarm/80 flex items-center justify-center shrink-0">
              ${getItemIconSVG(meta.icon, 'w-8 h-8 sm:w-9 sm:h-9', meta.isFillable ? fillVal : null)}
            </div>

            <div class="w-full min-w-0">
              <div class="text-[11px] sm:text-xs font-semibold text-inkLight leading-tight line-clamp-2 break-words" title="${escapeHTML(item.name)}">
                ${escapeHTML(item.name)}
              </div>
              <div class="mt-0.5 flex items-center justify-center gap-1 text-[10px] text-inkMuted">
                <span>${escapeHTML(item.qty)}</span>
                ${meta.isFillable ? `<span class="text-sky-300 font-semibold">&bull; ${fillVal}%</span>` : ''}
              </div>
            </div>

            ${meta.isFillable ? `
              <div class="w-full h-1 bg-obsidian rounded-full overflow-hidden mt-1 border border-borderWarm/50">
                <div class="h-full bg-sky-400" style="width: ${fillVal}%"></div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      initInventorySortable();
    }

    function renderPaperDoll() {
      const slots = ['head', 'cloak', 'armor', 'gloves', 'pants', 'boots', 'shield', 'melee', 'ranged', 'quiver'];
      const activeSlots = new Set();
      const equippedNames = [];

      state.inventory.forEach(item => {
        if (!item.equipped) return;
        equippedNames.push(item.name);
        const meta = detectItemMeta(item.name, item.icon);
        if (meta.equipSlot) activeSlots.add(meta.equipSlot);
      });

      slots.forEach(slot => {
        const el = document.getElementById(`doll-${slot}`);
        if (el) el.classList.toggle('hidden', !activeSlots.has(slot));
      });

      const badges = document.getElementById('equipped-badges');
      if (!equippedNames.length) {
        badges.innerHTML = `<span class="text-inkMuted italic">Zatím nic vybaveno</span>`;
      } else {
        badges.innerHTML = equippedNames.map(n =>
          `<span class="px-1.5 py-0.5 rounded-full bg-parchmentCard border border-gold/40 text-goldBright font-medium truncate max-w-[140px]">${escapeHTML(n)}</span>`
        ).join('');
      }
    }

    function spendManaFromEntry(listKey, idx) {
      const entry = state[listKey] && state[listKey][idx];
      if (!entry) return;

      const label = listKey === 'spells' ? 'seslání kouzla' : 'použití schopnosti';
      const entryTitle = (entry.name || '').trim() || (listKey === 'spells' ? 'Kouzlo' : 'Schopnost');

      const costRaw = String(entry.cost ?? '').trim().replace(',', '.');
      if (!costRaw) {
        showToast(`Zadej cenu v DS pro ${label} (${entryTitle}).`, 'warn');
        return;
      }

      const cost = Number(costRaw);
      if (!Number.isFinite(cost) || cost <= 0) {
        showToast('Cena v DS musí být kladné číslo.', 'warn');
        return;
      }

      const currentManaRaw = String(state.character.manaCurrent ?? '').trim().replace(',', '.');
      if (!currentManaRaw) {
        showToast('Nejdříve vyplň aktuální Duševní sílu v Přehledu postavy.', 'warn');
        return;
      }

      const currentMana = Number(currentManaRaw);
      if (!Number.isFinite(currentMana)) {
        showToast('Aktuální Duševní síla nemá platnou číselnou hodnotu.', 'warn');
        return;
      }

      if (cost > currentMana) {
        showToast(`Nedostatek DS! Potřebuješ ${cost} DS, ale máš jen ${currentMana} DS.`, 'warn');
        return;
      }

      const remaining = Math.round((currentMana - cost) * 100) / 100;
      state.character.manaCurrent = String(remaining);

      const manaInput = document.querySelector('[data-char="manaCurrent"]');
      if (manaInput) manaInput.value = state.character.manaCurrent;

      saveState();
      showToast(`${entryTitle}: odečteno ${cost} DS (zbývá ${remaining} DS).`, 'success');
    }

    function renderEntries(listKey, containerId, accentClass) {
      const container = document.getElementById(containerId);
      const items = state[listKey] || [];
      const hasManaCost = listKey === 'spells';

      if (!items.length) {
        container.innerHTML = `<p class="text-xs text-inkMuted italic text-center py-4 bg-obsidian/40 rounded-lg border border-dashed border-borderWarm">Zatím prázdné.</p>`;
        return;
      }

      container.innerHTML = items.map((entry, idx) => `
        <div class="bg-parchmentDark border border-borderWarm rounded-lg p-2 space-y-1.5">
          <div class="flex flex-wrap items-center gap-1.5">
            <input type="text" placeholder="Název..." value="${escapeHTML(entry.name)}"
              oninput="updateEntry('${listKey}', ${idx}, 'name', this.value)"
              class="flex-1 min-w-[120px] px-2 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs font-semibold ${accentClass}" />
            ${hasManaCost ? `
              <div class="flex items-center gap-1 bg-obsidian border border-sky-500/40 rounded px-1.5 py-0.5 shrink-0" title="Cena v Duševní síle (DS)">
                <span class="text-[10px] font-bold text-sky-300 uppercase">DS</span>
                <input type="number" min="0" step="1" placeholder="0" value="${escapeHTML(entry.cost ?? '')}"
                  oninput="updateEntry('${listKey}', ${idx}, 'cost', this.value)"
                  class="w-11 bg-transparent text-center text-xs font-bold text-sky-200 focus:outline-none" />
              </div>
              <button type="button" onclick="spendManaFromEntry('${listKey}', ${idx})"
                title="Odečíst zadanou cenu z aktuální Duševní síly"
                class="min-h-[28px] px-2 py-1 rounded bg-sky-950/90 hover:bg-sky-800/80 border border-sky-400/50 text-[11px] font-semibold text-sky-200 transition cursor-pointer shrink-0 no-print">
                Odečíst
              </button>
            ` : ''}
            <button type="button" onclick="removeEntry('${listKey}', ${idx})" class="w-7 h-7 rounded bg-crimson/20 hover:bg-crimson/40 text-red-300 text-xs shrink-0 cursor-pointer no-print">&times;</button>
          </div>
          <textarea rows="2" placeholder="Popis / poznámky..."
            oninput="updateEntry('${listKey}', ${idx}, 'desc', this.value); autoResizeTextarea(this)"
            class="auto-expand-textarea w-full px-2 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-inkLight leading-relaxed">${escapeHTML(entry.desc)}</textarea>
        </div>
      `).join('');

      container.querySelectorAll('textarea.auto-expand-textarea').forEach(el => autoResizeTextarea(el));
    }

    function addEntry(listKey) {
      const entry = (listKey === 'spells')
        ? { id: uid(), name: '', cost: '', desc: '' }
        : { id: uid(), name: '', desc: '' };
      state[listKey].push(entry);
      renderAllEntries();
      saveState();
    }

    function updateEntry(listKey, idx, field, val) {
      if (!state[listKey][idx]) return;
      state[listKey][idx][field] = val;
      saveState();
    }

    function removeEntry(listKey, idx) {
      state[listKey].splice(idx, 1);
      renderAllEntries();
      saveState();
    }

    function renderAllEntries() {
      renderEntries('spells', 'spells-list', 'text-sky-300');
      renderEntries('abilities', 'abilities-list', 'text-goldBright');
      renderEntries('notes', 'notes-list', 'text-emerald-300');
    }

    function getReputationLabel(val) {
      const v = Number(val);
      if (v <= -60) return { text: 'Úhlavní nepřítel', color: 'text-red-400' };
      if (v <= -20) return { text: 'Nepřátelský', color: 'text-orange-400' };
      if (v < 20) return { text: 'Neutrální', color: 'text-inkMuted' };
      if (v < 60) return { text: 'Přátelský', color: 'text-emerald-400' };
      return { text: 'Oddaný spojenec', color: 'text-goldBright' };
    }

    function renderReputation() {
      const container = document.getElementById('reputation-list');
      if (!state.reputation.length) {
        container.className = 'block';
        container.innerHTML = `<p class="text-xs text-inkMuted italic text-center py-6 bg-obsidian/40 rounded-lg border border-dashed border-borderWarm">Zatím žádné vztahy ani frakce.</p>`;
        return;
      }
      container.className = 'grid grid-cols-1 md:grid-cols-2 gap-2.5';
      container.innerHTML = state.reputation.map((rep, idx) => {
        const val = typeof rep.value === 'number' ? rep.value : 0;
        const status = getReputationLabel(val);
        return `
          <div class="bg-parchmentDark border border-borderWarm rounded-lg p-2.5 space-y-2">
            <div class="flex items-center gap-1.5">
              <input type="text" placeholder="Jméno postavy / frakce / města" value="${escapeHTML(rep.name)}"
                oninput="updateReputation(${idx}, 'name', this.value)"
                class="flex-1 px-2 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs font-semibold text-inkLight" />
              <button type="button" onclick="removeReputationRow(${idx})" class="w-7 h-7 rounded bg-crimson/20 hover:bg-crimson/40 text-red-300 text-xs shrink-0 cursor-pointer no-print">&times;</button>
            </div>
            <div class="bg-obsidian border border-borderWarm rounded-lg p-2 space-y-1">
              <div class="flex items-center justify-between text-[11px]">
                <span class="font-semibold ${status.color}" id="rep-label-${idx}">${status.text}</span>
                <span class="font-bold text-inkLight" id="rep-val-${idx}">${val > 0 ? '+' + val : val}</span>
              </div>
              <input type="range" min="-100" max="100" step="5" value="${val}"
                oninput="updateReputation(${idx}, 'value', Number(this.value))"
                class="w-full fluid-slider" />
              <div class="flex justify-between text-[9px] text-inkMuted">
                <span>-100</span>
                <span>0</span>
                <span>+100</span>
              </div>
            </div>
            <input type="text" placeholder="Poznámka ke vztahu..." value="${escapeHTML(rep.note)}"
              oninput="updateReputation(${idx}, 'note', this.value)"
              class="w-full px-2 py-1 rounded bg-obsidian border border-borderWarm focus:border-gold focus:outline-none text-xs text-inkLight" />
          </div>
        `;
      }).join('');
    }

    function addReputationRow() {
      state.reputation.push({ id: uid(), name: '', value: 0, note: '' });
      renderReputation();
      saveState();
    }

    function updateReputation(idx, field, val) {
      if (!state.reputation[idx]) return;
      state.reputation[idx][field] = val;
      if (field === 'value') {
        const status = getReputationLabel(val);
        const lbl = document.getElementById(`rep-label-${idx}`);
        const num = document.getElementById(`rep-val-${idx}`);
        if (lbl) {
          lbl.textContent = status.text;
          lbl.className = `font-semibold ${status.color}`;
        }
        if (num) num.textContent = val > 0 ? `+${val}` : `${val}`;
      }
      saveState();
    }

    function removeReputationRow(idx) {
      state.reputation.splice(idx, 1);
      renderReputation();
      saveState();
    }

    function exportJSON() {
      const charName = (state.character.name || 'postava').trim().replace(/\s+/g, '_').toLowerCase();
      const filename = `draci_hlidka_${charName || 'denik'}.json`;
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(`Exportováno jako ${filename}`, 'success');
    }

    function importJSON(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          const base = createEmptyState();
          state = {
            ...base,
            ...parsed,
            character: sanitizeCharacterData(parsed.character, base.character),
            attributes: { ...base.attributes, ...(parsed.attributes || {}) },
            weapons: Array.isArray(parsed.weapons) ? parsed.weapons : base.weapons,
            skills: Array.isArray(parsed.skills) ? parsed.skills : base.skills,
            inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
            spells: Array.isArray(parsed.spells) ? parsed.spells : [],
            abilities: Array.isArray(parsed.abilities) ? parsed.abilities : [],
            notes: Array.isArray(parsed.notes) ? parsed.notes : [],
            reputation: Array.isArray(parsed.reputation) ? parsed.reputation : []
          };
          saveState();
          renderAll();
          showToast('Postava byla úspěšně nahrána!', 'success');
        } catch (err) {
          console.error(err);
          showToast('Neplatný soubor JSON.', 'warn');
        }
        event.target.value = '';
      };
      reader.readAsText(file);
    }

    function openResetModal() {
      const modal = document.getElementById('reset-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeResetModal() {
      const modal = document.getElementById('reset-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function confirmResetAll() {
      localStorage.removeItem(STORAGE_KEY);
      state = createEmptyState();
      saveState();
      renderAll();
      closeResetModal();
      showToast('Všechna data byla vymazána do prázdného stavu.', 'info');
    }

    function renderAll() {
      populateIconSelects();
      bindCharacterInputs();
      renderAttributes();
      syncZoDisplay();
      renderWeapons();
      renderSkills();
      renderInventory();
      renderPaperDoll();
      renderAllEntries();
      renderReputation();
      setInventoryFilter(inventoryFilter);
      switchTab(state.activeTab || 'overview');
      requestAnimationFrame(() => autoResizeAllGrimoireTextareas());
    }

    document.addEventListener('DOMContentLoaded', () => {
      initMobileViewportLock();
      const inventoryList = document.getElementById('inventory-list');
      if (inventoryList) {
        inventoryList.addEventListener('click', (e) => {
          if (e.target.closest('button, input, select, textarea')) return;
          const tile = e.target.closest('.inv-tile');
          if (!tile) return;
          const idx = Number.parseInt(tile.dataset.invIdx, 10);
          if (Number.isInteger(idx)) openItemModal(idx);
        });
      }
      renderAll();
    });


// Zachování kompatibility s existujícími inline handlery v HTML.
Object.assign(window, {
  getItemIconSVG,
  getRandomContainerIconKey,
  getRandomHerbBundleIconKey,
  populateIconSelects,
  uid,
  createEmptyState,
  sanitizeCharacterData,
  loadState,
  saveState,
  calcAttributeModFromValue,
  getAttributeModNumeric,
  computeTotalZO,
  syncZoDisplay,
  handleArmorShieldStatChange,
  applyDerivedFromAttributes,
  recalculateAllWeaponsUcOc,
  syncWeaponUcOcInputs,
  syncSkillTotalInputs,
  initMobileViewportLock,
  lockBottomNavPosition,
  parseExplicitVolumeOrWeightFromName,
  estimateItemWeightKg,
  handleNewItemNameInput,
  handleNewItemWeightManualInput,
  reestimateNewItemWeight,
  parseItemQuantityMultiplier,
  parseLegacyWeightFromQty,
  computeItemTotalWeight,
  calculateTotalInventoryWeight,
  formatWeightNumber,
  updateMaxLoad,
  syncEncumbranceUI,
  normalizeText,
  levenshtein,
  matchesKeywordFuzzy,
  detectItemMeta,
  autoResizeTextarea,
  autoResizeAllGrimoireTextareas,
  switchTab,
  showToast,
  escapeHTML,
  bindCharacterInputs,
  formatSignedNumber,
  renderAttributes,
  updateAttribute,
  attrOptionsHTML,
  renderWeapons,
  updateWeapon,
  addWeaponRow,
  removeWeaponRow,
  parseSignedNumber,
  computeSkillTotal,
  renderSkills,
  updateSkill,
  addSkillRow,
  removeSkillRow,
  toggleAddItemForm,
  setInventoryFilter,
  setInventorySearch,
  clearInventorySearch,
  handleAddItem,
  updateInventoryItem,
  removeInventoryItem,
  toggleEquipItem,
  openEquipAssignModal,
  closeEquipAssignModal,
  applyEquippedAssignment,
  openItemModal,
  closeItemModal,
  syncModalContent,
  isPotionItem,
  drinkPotionInModal,
  handleModalItemFieldChange,
  changeModalItemCount,
  applyAutoWeightInModal,
  handleModalItemIconChange,
  handleModalItemFillChange,
  toggleEquipInModal,
  removeItemInModal,
  reorderInventoryItems,
  canDragReorderInventory,
  initInventorySortable,
  renderInventory,
  renderPaperDoll,
  spendManaFromEntry,
  renderEntries,
  addEntry,
  updateEntry,
  removeEntry,
  renderAllEntries,
  getReputationLabel,
  renderReputation,
  addReputationRow,
  updateReputation,
  removeReputationRow,
  exportJSON,
  importJSON,
  openResetModal,
  closeResetModal,
  confirmResetAll,
  renderAll
});
