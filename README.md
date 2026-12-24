# Ladička na Ř

<img src="ikona.png" width="128" alt="Háček přistává na písmenu R">

Hravá webová apka na trénink českého Ř, hlavně pro Slováky. R už umí, chybí jim jen háček. Ten se ztratil ve vesmíru a na R přistane, jen když řekneš správné Ř.

**Spustit: <https://martinvacek79-picasso.github.io/ladicka/>**

Funguje v prohlížeči na mobilu i počítači, bez instalace a bez účtu. Potřebuje mikrofon.

## Co v ní je

- samotné Ř se živou ladičkou, která ukazuje, jestli jsi blíž k R, nebo k Ž
- 25 slabik, 530 slov v devíti tématech, 100 vět a jazykolam
- mapka Česka s místy, která mají v názvu Ř
- vesmírná jídelna
- atlas všech deseti českých souhvězdí s Ř (a hvězdokupy Kuřátka)

## Jak pozná Ř

Ř je šum jako u Ž a kmitání jazyka jako u R ve stejné chvíli. Apka obojí měří ze zvuku a porovnává to s hranicemi, které si na začátku nastaví podle tvého dlouhého R a Ž.

Co je dobré vědět:

- Rozpoznávání je zatím ověřené jen na umělých zvucích, na skutečných hlasech se může plést.
- Ř je potřeba trochu natáhnout, velmi krátké apka nezachytí.
- Kontroluje jen Ř, ne jestli jsi řekl správné slovo.
- Rady k výslovnosti nenahrazují logopeda.

## Soukromí

Zvuk se zpracovává jen v prohlížeči, nikam se neposílá ani neukládá. Pokrok zůstává v prohlížeči na tvém zařízení. Písma se načítají z Google Fonts. „Poslechnout vzor“ používá český hlas zařízení nebo prohlížeče a některé prohlížeče na to posílají text slova své online službě. Když český hlas chybí, apka to napíše. Ve Windows ho má třeba Microsoft Edge, Raspberry Pi a jiný Linux ho většinou nemají.

## Úpravy

Zdroj je ve složce `src/`, `index.html` se z něj skládá a ručně se neupravuje.

| Soubor | Co v něm je |
| --- | --- |
| `src/slova.js` | slova podle témat |
| `src/vety.js` | věty podle témat |
| `src/app.js` | obrazovky, místa, jídlo, slabiky |
| `src/ear.js` | rozpoznávání Ř |
| `src/shell.html` | vzhled a kostra stránky |

```sh
python3 build.py             # složí index.html
node test/ear.test.js        # vyzkouší rozpoznávání na umělých zvucích
python3 -m http.server 8000  # spustí apku na http://localhost:8000
```

Použitá data a jejich licence jsou v [THIRD-PARTY.md](THIRD-PARTY.md).
