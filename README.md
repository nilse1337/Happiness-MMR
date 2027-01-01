# Happiness MMR

Statische site (GitHub Pages) om je gevoel te verkennen. Nederlands eerst, Engels als tweede taal.

- `index.html`: kalibreren en de spiraal met inklapbare ranks.
- `dagboek.html`: het losse emotiewiel met logboek en het zelfwaarde-dagboek.
- Beide pagina's delen `site.css` (stijl) en `app.js` (test, spiraal, rank-pop-ups, taalkeuze), plus `nl.js`, `en.js`, `wheel*.js` en `hub.js`. De laatste testvraag op de startpagina gebruikt het wiel uit `wheel.js`.
- `spiraal.js`: tekent de spiraal (één ronde = één plek, zes vlakken per ronde) en bevat de acht plekken, thema's, stappen en wat ze opleveren voor de uitslag. Vraagnummers per vlak staan bovenin.
- `emotiekaart.html` + `kaart.js`: netwerk van emoties en hun verbanden.
- `lichaamskaart.html` + `lichaam.js`: 3D-lichaam met klikbare lichaamsdelen (three.js staat in `vendor/`).
- `kaart-data.js`: alle emoties, verbindingen, lichaamsdelen en bronnen voor beide kaarten. Teksten zijn in eigen woorden samengevat; elke verbinding linkt naar haar bron.
- `shell.css` / `shell.js`: gedeelde topbalk en stijl voor de losse pagina's.
- `update.js`: staat op elke pagina en haalt na een publicatie vanzelf de nieuwe versie op, ook op mobiel. Zet het script ook op nieuwe pagina's; een versienummer ophogen is niet nodig.
