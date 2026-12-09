# andreaborgianni.github.io

Sito personale di **Andrea Borgianni**, studente di Ingegneria Aeronautica all’Università di Pisa.

La home è un hub con due percorsi:

1. **Sito professionale** (`professionale.html`): percorso, progetti, servizi e contatti.
2. **Conoscimi attraverso un gioco** (`game/`): un’avventura punta e clicca a bordo di un Boeing 787. Il visitatore esplora la cabina, porta la barra **Conoscenza** al 100% raccogliendo oggetti, timbri, racconti e risposte del quiz; a quel punto l’aereo atterra e si apre la cabina di pilotaggio con i contatti.

Tutto è HTML, CSS e JavaScript senza librerie e senza passaggi di build.

## Struttura

```
/
├── index.html               Hub: "Ecco il mio sito personale" + 2 scelte
├── css/hub.css              Stile dell'hub (dark, glassmorphism)
├── js/hub.js                Cielo animato, parallasse, transizioni, lettura dei progressi del gioco
├── professionale.html       Sito professionale (ex index.html)
├── portfolio.html           Portfolio di ingegneria
├── oltre-ingegneria.html    Video e altri lavori
├── cv-andrea-borgianni.pdf
├── img/                     Foto e icone condivise da sito e gioco
├── suoni/                   Suoni usati dal sito professionale
├── game/
│   ├── index.html           Il gioco
│   ├── css/cabin.css        Cabina, finestrino, luci, pannelli
│   ├── css/ui-game.css      HUD, passaporto, dialoghi, IFE, cockpit
│   └── js/
│       ├── story-data.js    Testi, timbri, dialoghi, quiz, oggetti
│       ├── audio.js         Audio procedurale (Web Audio API)
│       ├── sky-engine.js    Vista dal finestrino su Canvas 2D: ala, nuvole, meteo, giorno/notte
│       └── main.js          Game loop, fasi del volo, salvataggio, finale in cockpit
└── README.md
```

## Pubblicazione su GitHub Pages

1. Fai il push sul branch `main` del repository `andreaborgianni/andreaborgianni.github.io`.
2. Su GitHub apri **Settings → Pages** e controlla che la sorgente sia **Deploy from a branch**, branch `main`, cartella `/ (root)`.
3. Dopo uno o due minuti il sito è online su `https://andreaborgianni.github.io/`.

Tutti i percorsi sono relativi (`./css/hub.css`, `./game/index.html`, `../img/...`), quindi il sito funziona anche in una sottocartella, su Vercel o aprendo i file in locale.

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
| Testi e foto dell’hub | `index.html` |
| Colori dell’hub | variabili in cima a `css/hub.css` |
| Timbri, dialoghi, quiz, oggetti, pagine della rivista | `game/js/story-data.js` |
| Rotta, quote e durata delle fasi del volo | costanti in cima a `game/js/main.js` |
| Colori del cielo per ora del giorno | tabella `PALETTES` in `game/js/sky-engine.js` |
| Volume e timbro dei suoni | `game/js/audio.js` |

Le foto vengono lette da `img/` nella radice, così sito e gioco usano gli stessi file.

## Segnaposto da compilare

In `game/js/story-data.js` alcuni testi contengono `[INSERISCI QUI ...]`. Finché restano così, il gioco non li mostra: usa un testo di riserva oppure salta la riga. Basta sostituirli con il testo vero e fare il push.

## Salvataggio dei progressi

Il gioco salva in automatico nel `localStorage` del browser con la chiave `ab2026-save`: timbri, oggetti, dialoghi visti, risposte del quiz, impostazioni e sblocco del cockpit. L’hub legge la stessa chiave per mostrare "Riprendi il volo". Dal menu del gioco, **Reset progressi** (da confermare con un secondo clic) cancella il salvataggio.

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
