# andreaborgianni.github.io

Sito personale di **Andrea Borgianni**, studente di Ingegneria Aeronautica all’Università di Pisa.

La home è direttamente il sito personale; il gioco è nella barra in alto:

1. **Sito personale** (`index.html`, la pagina iniziale): percorso, progetti, servizi e contatti. Il gioco si apre dal link «Gioco» nella barra in alto.
2. **Conoscimi attraverso un gioco** (`game/`): un’avventura punta e clicca a bordo di un Boeing 787. Il visitatore esplora la cabina, porta la barra **Conoscenza** al 100% raccogliendo oggetti, timbri, racconti e risposte del quiz; a quel punto si apre la porta del cockpit. Ci si alza dal 23A, si percorre il corridoio, si apre la tendina e si prendono i comandi: turbolenza, temporali e atterraggio sulla pista TUO, poi i contatti. Per chi ha fretta la porta si apre anche con un codice (gate + fila della carta d’imbarco: `0123`).

Tutto è HTML, CSS e JavaScript senza librerie e senza passaggi di build.

## Struttura

```
/
├── index.html               Sito personale (pagina iniziale)
├── professionale.html       Rimanda a index.html (per i vecchi link)
├── portfolio.html           Portfolio di ingegneria
├── oltre-ingegneria.html    Video e altri lavori
├── cv-andrea-borgianni.pdf
├── img/                     Foto e icone condivise da sito e gioco
├── game/
│   ├── index.html           Il gioco
│   ├── css/cabin.css        Cabina, finestrino, luci, pannelli
│   ├── css/ui-game.css      HUD, passaporto, dialoghi, IFE, cockpit
│   └── js/
│       ├── pilot.js         Volo pilotato: fisica, radar, eventi, atterraggio
│       ├── aisle.js         Corridoio in prima persona, tendina, galley
│       ├── paper.js         Mini-gioco “Aereo di carta”
│       ├── story-data.js    Testi, timbri, dialoghi, quiz, oggetti
│       ├── audio.js         Audio procedurale (Web Audio API)
│       ├── sky-engine.js    Vista dal finestrino su Canvas 2D: ala, nuvole, meteo, giorno/notte
│       └── main.js          Game loop, fasi del volo, salvataggio, finale in cockpit
└── README.md
```

## Pubblicazione su GitHub Pages

1. Fai il push sul branch `main` del repository `andreaborgianni/andreaborgianni.github.io`.
2. Su GitHub apri **Settings → Pages** e controlla che la sorgente sia **Deploy from a branch**, branch `main`, cartella `/ (root)`.
3. Dopo uno o due minuti il sito è online su `https://borgianni.com/` (e su `https://andreaborgianni.github.io/`).

Tutti i percorsi sono relativi (`./game/index.html`, `../img/...`), quindi il sito funziona anche in una sottocartella, su Vercel o aprendo i file in locale.

### Dominio personalizzato (borgianni.com)

1. In **Settings → Pages → Custom domain** scrivi `borgianni.com` e salva: GitHub crea il file `CNAME`.
2. Nel pannello del dominio togli eventuali inoltri e imposta:
   - 4 record **A** per `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 record **CNAME** per `www` → `andreaborgianni.github.io`
3. Quando il certificato è pronto, attiva **Enforce HTTPS**.

### Pubblicazione su Vercel

Importa il repository, scegli il preset **Other**, lascia vuoti build command e output directory.

## Personalizzare

| Cosa | Dove |
| --- | --- |
| Timbri, dialoghi, quiz, oggetti, pagine della rivista | `game/js/story-data.js` |
| Rotta, quote e durata delle fasi del volo | costanti in cima a `game/js/main.js` |
| Colori del cielo per ora del giorno | tabella `PALETTES` in `game/js/sky-engine.js` |
| Volume e timbro dei suoni del gioco | `game/js/audio.js` |

Le foto vengono lette da `img/` nella radice, così sito e gioco usano gli stessi file.

## Segnaposto da compilare

In `game/js/story-data.js` alcuni testi contengono `[INSERISCI QUI ...]`. Finché restano così, il gioco non li mostra: usa un testo di riserva oppure salta la riga. Basta sostituirli con il testo vero e fare il push.

## Salvataggio dei progressi

Il gioco salva in automatico nel `localStorage` del browser con la chiave `ab2026-save`: timbri, oggetti, dialoghi visti, risposte del quiz, impostazioni e sblocco del cockpit. Dal menu del gioco, **Reset progressi** (da confermare con un secondo clic) cancella il salvataggio.

## Accessibilità

- Tutti i punti interattivi sono pulsanti veri, raggiungibili con Tab e attivabili con Invio.
- Il pulsante "Mostra punti interattivi" evidenzia ciò che si può cliccare.
- Con *riduci movimento* attivo nel sistema, parallasse, vibrazioni e animazioni continue si fermano.
- Audio e voce partono solo dopo un clic e si spengono dal menu.

## Lingue (italiano, inglese, spagnolo, francese)

Il pulsante con il globo (in alto nelle pagine, nel menu su telefono e al gate del gioco) cambia lingua; la scelta resta salvata nel browser. Al primo accesso il sito usa la lingua del browser, e l’inglese se non è una delle quattro.

- I testi restano scritti in italiano nelle pagine. Le traduzioni stanno in due dizionari: `i18n/site.js` (sito) e `game/i18n/game.js` (gioco). Ogni voce è `"frase italiana": ["inglese", "spagnolo", "francese"]`.
- Se cambi una frase italiana, cambia anche la sua chiave nel dizionario, altrimenti nelle altre lingue resta in italiano.
- Quando sostituisci un `[INSERISCI QUI …]` in `game/js/story-data.js`, aggiungi la tua frase al dizionario del gioco con le tre traduzioni.

## Contatore delle visite

`js/visits.js` conta una visita per sessione con il servizio gratuito CountAPI (countapi.mileshilliard.com, chiave `andreaborgianni-github-io-visite`) e mostra il totale in fondo alle pagine. Se il servizio non risponde, il numero resta nascosto.

## Portfolio interattivo (`portfolio-interattivo.html`)

Cinque scene interattive: attacco cinture (prova di trazione), pedaliera (schema), ogiva e razzo, AeroPod, tesi (trave FEM). `js/progetti3d.js` è il file già pronto: si scarica solo quando ci si avvicina alla prima scena e funziona anche aprendo la pagina dal Desktop.

Sorgenti in `js/src/`:

- `kit.js` – parte comune (camera, luci, etichette, una scena attiva alla volta)
- `cinture.js` – la curva forza-spostamento è letta dal grafico della prova reale
- `ogiva.js` – temperatura adiabatica di parete T = 288,15·(1 + 0,89·0,2·M²)
- `tesi.js` – elementi di Hermite con i dati della tesi; riproduce le tabelle 8.1 e 8.2
- `pedaliera.js` – solo schema di principio, non il progetto reale
- `aeropod3d.js`, `aeropod-mesh.json` – sensore dal modello CAD, bici disegnata

Usa Three.js (licenza MIT), incluso nel file. Per ricompilare:

```
npm i three esbuild
npx esbuild js/src/progetti3d.js --bundle --minify --format=iife --global-name=Progetti3D --target=es2020 --legal-comments=eof --outfile=js/progetti3d.js
```

Dopo una modifica aumentare il numero in `progetti3d.js?v=` dentro `portfolio-interattivo.html`.
