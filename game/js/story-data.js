/* =====================================================================
   VOLO AB2026 · story-data.js
   Tutti i contenuti del gioco in un unico posto: testi, tappe della
   rotta, timbri, oggetti, dialoghi, quiz, menu di bordo, annunci,
   messaggi segreti notturni.

   COME PERSONALIZZARE
   - Modifica solo i testi tra virgolette. Non toccare le chiavi (id, at, ...).
   - Dove trovi [INSERISCI QUI ...] scrivi il tuo testo al posto del segnaposto,
     parentesi quadre comprese.
   - Finché un testo contiene ancora "[INSERISCI QUI", il gioco NON lo mostra
     ai visitatori (lo salta oppure usa il testo di riserva "fallback").
     Così il sito resta presentabile anche con qualche campo ancora vuoto.
   - Le immagini sono lette da ../img/ (la cartella img del sito).
   - I punti Conoscenza sommano a 100: se aggiungi o togli qualcosa,
     ricontrolla la tabella KNOWLEDGE in fondo a questo file.
   ===================================================================== */
(function () {
  'use strict';

  var PH = '[INSERISCI QUI';

  var STORY = {

    /* -----------------------------------------------------------------
       DATI DEL VOLO E DEL PASSEGGERO
       ----------------------------------------------------------------- */
    meta: {
      flight: 'AB2026',
      aircraft: 'Boeing 787-9',
      seat: '23A',
      gate: '01',
      passenger: 'BORGIANNI / ANDREA',
      firstName: 'Andrea',
      role: 'Studente magistrale di Ingegneria Aeronautica',
      base: 'Pisa, Italia',
      email: 'borgianni2003@gmail.com',
      linkedin: 'https://www.linkedin.com/in/andrea-borgianni',
      cv: '../cv-andrea-borgianni.pdf',
      site: '../professionale.html',
      portfolio: '../portfolio.html',
      saveKey: 'ab2026-save',
      saveVersion: 1
    },

    /* -----------------------------------------------------------------
       ROTTA
       La mappa dell'IFE disegna un arco da "from" a "to".
       La destinazione è simbolica: il progetto del visitatore.
       cruiseAlt in piedi, cruiseMach, distanza in km.
       ----------------------------------------------------------------- */
    route: {
      from: { code: 'PSA', name: 'Pisa', lat: 43.6839, lon: 10.3927 },
      to: { code: 'TUO', name: 'Il tuo progetto', lat: 50.1, lon: 14.26 },
      distanceKm: 1240,
      cruiseAltFt: 37000,
      cruiseMach: 0.85
    },

    /* -----------------------------------------------------------------
       TAPPE DELLA VITA E DELLA CARRIERA (waypoint sulla mappa di volo)
       at:      posizione lungo la rotta, da 0 (decollo) a 1 (arrivo)
       wp:      nome del waypoint, 5 lettere come quelli veri
       stamp:   id del timbro che la tappa assegna (vedi "stamps")
       unlock:  cosa la sblocca: 'item:<id>' oppure 'crew:<id>' oppure 'map'
       img:     foto mostrata nella scheda della tappa
       ----------------------------------------------------------------- */
    legs: [
      {
        id: 'triennale',
        wp: 'UNIPI',
        at: 0.12,
        year: '[INSERISCI QUI anno della laurea triennale]',
        yearFallback: 'Laurea triennale',
        title: 'Laurea in Ingegneria Aerospaziale',
        place: 'Università di Pisa',
        img: '../img/laurea-pisa.jpg',
        text: [
          'La prima tappa è Pisa: laurea triennale in Ingegneria Aerospaziale all’Università di Pisa.',
          'La tesi riguarda il metodo degli elementi finiti applicato a strutture aeronautiche monodimensionali, con l’implementazione in MATLAB.',
          '[INSERISCI QUI una frase su cosa ti è rimasto di quegli anni o perché hai scelto aerospaziale]'
        ],
        stamp: 'unipi',
        unlock: 'crew:studi'
      },
      {
        id: 'cswp',
        wp: 'CSWPP',
        at: 0.27,
        year: '[INSERISCI QUI anno della certificazione CSWP]',
        yearFallback: 'Certificazione',
        title: 'CSWP · Certified SOLIDWORKS Design Professional',
        place: 'Dassault Systèmes',
        img: '../img/ogiva-cad.png',
        text: [
          'Certificazione professionale di SOLIDWORKS rilasciata da Dassault Systèmes, preceduta dalla CSWA.',
          'È lo strumento con cui modello tutti i componenti per i team: parti, assiemi e tavole.',
          '[INSERISCI QUI un dettaglio sull’esame o su come ti sei preparato]'
        ],
        stamp: 'cswp',
        unlock: 'item:backpack'
      },
      {
        id: 'eteam',
        wp: 'ETEAM',
        at: 0.44,
        year: '2025',
        title: 'E-Team Squadra Corse · Formula Student',
        place: 'Università di Pisa',
        img: '../img/eteam-vettura.jpg',
        text: [
          'Dal 2025 faccio parte di E-Team Squadra Corse, il team Formula Student dell’Università di Pisa: driver interface e sistemi pneumatici ASB/EBS.',
          'Ho riprogettato con l’ingegnere Gabriele Melosi gli attacchi di cinture e antisub: l’attacco cinture ora è un unico pezzo in 42NiCr, l’antisub usa un solo foro nel monoscocca.',
          'Tutti gli attacchi hanno superato la prova di trazione prevista dal regolamento Formula SAE, con 1,1 kg in meno rispetto all’anno prima, circa il 44%.'
        ],
        stamp: 'eteam',
        unlock: 'item:magazine'
      },
      {
        id: 'starpi',
        wp: 'STRPI',
        at: 0.6,
        year: '2025',
        title: 'StarPi University Rocketry Team · EuRoC',
        place: 'Divisione strutture e compositi',
        img: '../img/ogiva-render.jpg',
        text: [
          'Con StarPi progetto l’ogiva del razzo per la European Rocketry Challenge: profilo tangente, struttura in prepreg di carbonio e punta in Onyx stampata in 3D.',
          'L’ho verificata in ANSYS con le accelerazioni di lancio e con il drop test, e ho fatto la verifica termica della punta a Mach 0,9: circa 330 K di temperatura adiabatica di parete.',
          'In officina ho partecipato alla produzione in carbonio di ogiva e cilindro, dagli stampi alla laminazione.'
        ],
        stamp: 'starpi',
        unlock: 'item:magazine'
      },
      {
        id: 'magistrale',
        wp: 'MAGIS',
        at: 0.76,
        year: '2026',
        title: 'Laurea magistrale in Ingegneria Aeronautica',
        place: 'Università di Pisa · in corso',
        img: '../img/cockpit-simulatore.jpeg',
        text: [
          'Oggi frequento la laurea magistrale in Ingegneria Aeronautica all’Università di Pisa.',
          '[INSERISCI QUI su cosa ti stai concentrando nella magistrale: corsi, indirizzo, interessi]',
          '[INSERISCI QUI che tipo di tirocinio, tesi o collaborazione stai cercando]'
        ],
        stamp: 'magistrale',
        unlock: 'item:boarding'
      },
      {
        id: 'triathlon',
        wp: 'TRIAT',
        at: 0.9,
        year: 'Dal 2023',
        title: 'Triathlon e montaggio video',
        place: 'Fuori dallo studio',
        img: '../img/gara-foto.jpeg',
        text: [
          'Fuori dallo studio faccio triathlon: pianificare per mesi, misurare i dati e arrivare pronto al giorno che conta è lo stesso metodo che porto nei progetti.',
          'Da dicembre 2023 monto i video del canale YouTube Triathlon Italia.',
          '[INSERISCI QUI la gara di cui vai più fiero o un tuo obiettivo sportivo]'
        ],
        stamp: 'triathlon',
        unlock: 'item:headphones'
      }
    ],

    /* -----------------------------------------------------------------
       TIMBRI DEL PASSAPORTO (6)
       shape: 'rect' | 'round' | 'tri'     ink: colore dell'inchiostro
       r: rotazione in gradi
       ----------------------------------------------------------------- */
    stamps: [
      { id: 'unipi', code: 'PSA', label: 'Università di Pisa', small: 'Laurea triennale', shape: 'round', ink: '#1d5fa8', r: -9 },
      { id: 'cswp', code: 'CSWP', label: 'SOLIDWORKS', small: 'Certified Professional', shape: 'rect', ink: '#b3261e', r: 6 },
      { id: 'eteam', code: 'FSAE', label: 'E-Team Squadra Corse', small: 'Formula Student', shape: 'rect', ink: '#1f7a43', r: -4 },
      { id: 'starpi', code: 'EUROC', label: 'StarPi Rocketry', small: 'Strutture e compositi', shape: 'tri', ink: '#6b2fa3', r: 3 },
      { id: 'magistrale', code: 'LM', label: 'Ingegneria Aeronautica', small: 'Magistrale in corso', shape: 'round', ink: '#0f6e7a', r: 11 },
      { id: 'triathlon', code: 'TRI', label: 'Triathlon Italia', small: 'Swim · Bike · Run', shape: 'rect', ink: '#c2570c', r: -12 }
    ],

    /* -----------------------------------------------------------------
       OGGETTI INTERATTIVI IN CABINA (5)
       hotspot: punto della cabina dove si trovano
       pages:   schede che si sfogliano nell'ispezione
       ----------------------------------------------------------------- */
    items: [
      {
        id: 'boarding',
        hotspot: 'boarding',
        icon: '🎫',
        name: 'Carta d’imbarco',
        kicker: 'Sul tavolino · posto 23A',
        found: 'Hai preso la carta d’imbarco. C’è scritto molto più del posto.',
        pages: [
          {
            title: 'BORGIANNI / ANDREA',
            img: '../img/profilo-andrea.jpg',
            text: [
              'Volo AB2026 da Pisa verso il tuo progetto. Classe: Ingegneria.',
              'Sono Andrea, studente magistrale di Ingegneria Aeronautica all’Università di Pisa. Nei team universitari di Formula Student e razzi da competizione progetto componenti in SOLIDWORKS e li verifico agli elementi finiti in ANSYS.'
            ]
          },
          {
            title: 'Note sul passeggero',
            img: '../img/eteam-officina.jpg',
            text: [
              'Bagaglio a mano: SOLIDWORKS, ANSYS Mechanical e Fluent, MATLAB e Simulink.',
              '[INSERISCI QUI tre parole che ti descrivono, per esempio: preciso, testardo, curioso]',
              'Richieste speciali: un progetto che finisca su un veicolo vero.'
            ]
          }
        ]
      },
      {
        id: 'magazine',
        hotspot: 'pocket',
        icon: '📖',
        name: 'Rivista di bordo «In volo»',
        kicker: 'Tasca del sedile · numero 26',
        found: 'Nella tasca c’è la rivista di bordo. In copertina, un razzo e una monoposto.',
        pages: [
          {
            title: 'Attacco cinture e antisub',
            kicker: 'E-Team Squadra Corse · Formula Student',
            img: '../img/spallaccio-confronto.jpg',
            tags: ['SOLIDWORKS', 'ANSYS', 'Riduzione peso'],
            text: [
              'Attacco cinture riprogettato in un unico pezzo in 42NiCr lavorato alla macchina utensile, con due bulloni. Antisub con un solo foro nel monoscocca.',
              'Prove di trazione superate secondo il regolamento Formula SAE. Peso: 1,1 kg in meno, circa il 44%.'
            ],
            link: '../portfolio.html#p-cinture'
          },
          {
            title: 'Ogiva in composito',
            kicker: 'StarPi University Rocketry Team · EuRoC',
            img: '../img/ogiva-laminazione.jpg',
            tags: ['Carbonio', 'ANSYS', 'Drop test'],
            text: [
              'Profilo tangente, prepreg di carbonio e punta in Onyx stampata in 3D.',
              'Verifiche in ANSYS con le accelerazioni di lancio, il drop test e il carico termico a Mach 0,9.'
            ],
            link: '../portfolio.html#p-ogiva'
          },
          {
            title: 'Pedaliera e frenata d’emergenza',
            kicker: 'E-Team Squadra Corse · progetto in corso',
            img: '../img/eteam-driver-interface.jpg',
            tags: ['SOLIDWORKS', 'MATLAB', 'Pneumatica'],
            text: [
              'Pedaliera e sistemi pneumatici ASB/EBS della vettura, con il dimensionamento in MATLAB.',
              '[INSERISCI QUI il risultato principale quando il progetto è concluso]'
            ],
            link: '../portfolio.html#p-pedaliera'
          },
          {
            title: 'Altri pezzi della stagione',
            kicker: 'E-Team Squadra Corse',
            img: '../img/firewall-assieme.jpg',
            tags: ['Firewall', 'Supporto inverter', 'Poggiatesta'],
            text: [
              'Firewall in due componenti invece di tre, con un’apertura più ampia per lavorare dentro il monoscocca.',
              'Supporto inverter riprogettato: da 8 a 6 viti e pacco più facile da smontare. Poggiatesta spostato indietro su richiesta dei piloti.'
            ],
            link: '../portfolio.html'
          },
          {
            title: 'Elementi finiti per strutture 1D',
            kicker: 'Università di Pisa · tesi triennale',
            img: '../img/fem-attacco.jpg',
            tags: ['MATLAB', 'FEM'],
            text: [
              'Metodo degli elementi finiti applicato a strutture aeronautiche monodimensionali, implementato in MATLAB.',
              '[INSERISCI QUI il risultato o la conclusione principale della tesi]'
            ],
            link: '../portfolio.html#p-tesi'
          }
        ]
      },
      {
        id: 'backpack',
        hotspot: 'bin',
        icon: '🎒',
        name: 'Zaino in cappelliera',
        kicker: 'Cappelliera sopra la fila 23',
        found: 'Nella cappelliera c’è uno zaino pieno di attrezzi da ingegnere.',
        pages: [
          {
            title: 'Il portatile',
            img: '../img/cilindro-ansys.jpg',
            text: [
              'Sul portatile ci sono SOLIDWORKS, ANSYS Mechanical e Fluent, MATLAB e Simulink.',
              'Il flusso è sempre lo stesso: modello in CAD, verifica agli elementi finiti, poi la prova vera.'
            ]
          },
          {
            title: 'Il certificato',
            img: '../img/ogiva-cad.png',
            text: [
              'In una tasca c’è il certificato CSWP, Certified SOLIDWORKS Design Professional, e quello CSWA.',
              '[INSERISCI QUI un oggetto che porti davvero sempre nello zaino e perché]'
            ]
          },
          {
            title: 'Il quaderno delle prove',
            img: '../img/prova-trazione.jpg',
            text: [
              'Appunti delle prove di trazione: ogni attacco caricato fino al valore del regolamento, nessuno ha ceduto.',
              'Un calcolo vale quando la prova lo conferma.'
            ]
          }
        ]
      },
      {
        id: 'headphones',
        hotspot: 'ife',
        icon: '🎧',
        name: 'Cuffie di bordo',
        kicker: 'Agganciate allo schermo',
        found: 'Hai preso le cuffie. Nella playlist c’è un canale di triathlon.',
        pages: [
          {
            title: 'Playlist «Swim · Bike · Run»',
            img: '../img/gara-foto.jpeg',
            text: [
              'Da dicembre 2023 monto i video del canale YouTube Triathlon Italia.',
              'Il triathlon mi ha insegnato a preparare un obiettivo per mesi e a misurare tutto: lo stesso metodo che uso nei progetti.',
              '[INSERISCI QUI il video del canale di cui sei più soddisfatto]'
            ],
            link: '../oltre-ingegneria.html'
          }
        ]
      },
      {
        id: 'wings',
        hotspot: 'galley',
        icon: '🪽',
        name: 'Spilla con le ali',
        kicker: 'Regalo dell’equipaggio',
        found: 'L’assistente di volo ti appunta una spilla con le ali: «Te la sei guadagnata».',
        requires: 'quiz',
        pages: [
          {
            title: 'Ali da junior pilot',
            img: '../img/cockpit-simulatore.jpeg',
            text: [
              'La spilla che sulle compagnie aeree si regala ai passeggeri più curiosi.',
              'Hai risposto alle domande del quiz di bordo: adesso conosci Andrea meglio di molti passeggeri.'
            ]
          }
        ]
      }
    ],

    /* -----------------------------------------------------------------
       ASSISTENTE DI VOLO
       Personaggio di fantasia che racconta Andrea ai passeggeri.
       ----------------------------------------------------------------- */
    crew: {
      name: '',
      role: 'Assistente di volo',
      greeting: [
        'Buongiorno e benvenuto a bordo del volo AB2026! Sono l’assistente di volo di questa cabina.',
        'Il comandante oggi è un passeggero speciale: per conoscerlo esplora la cabina. Ogni scoperta vale un timbro sul passaporto.'
      ],
      greetingAgain: 'Bentornato in galley! Cosa ti racconto?',
      hints: {
        start: 'Prova ad aprire il tavolino: la carta d’imbarco dice già molto.',
        noMagazine: 'Hai dato un’occhiata alla rivista nella tasca del sedile? Parla dei suoi progetti.',
        noBackpack: 'Qualcuno ha lasciato uno zaino in cappelliera… prova ad aprirla.',
        noHeadphones: 'Lo schermo davanti a te ha anche le cuffie. E una mappa con le tappe del volo.',
        noQuiz: 'Quando ti senti pronto, fai il quiz di bordo sullo schermo. Chi risponde bene riceve un regalo.',
        noNight: 'Di notte, dal finestrino, si vedono cose che di giorno non ci sono. Prova a cambiare l’ora dal menu.',
        almost: 'Ci sei quasi. Controlla il passaporto: quale timbro ti manca?',
        done: 'Conoscenza al 100%! La porta del cockpit ora si apre per te.'
      },
      /* argomenti di conversazione: ognuno vale punti Conoscenza e
         può sbloccare una tappa (unlockLeg) */
      topics: [
        {
          id: 'studi',
          ask: 'Dove ha studiato il comandante?',
          lines: [
            'All’Università di Pisa: prima la triennale in Ingegneria Aerospaziale, ora la magistrale in Aeronautica.',
            'Mi ha raccontato che la sua tesi era sugli elementi finiti per le travi. Io ho capito «travi», il resto me lo spieghi tu.'
          ],
          unlockLeg: 'triennale'
        },
        {
          id: 'aneddoto1',
          ask: 'Raccontami qualcosa che non c’è sul curriculum',
          lines: [
            'Quando hanno fatto le prove di trazione degli attacchi delle cinture, tutti in officina aspettavano il crack. Non è arrivato: tutti gli attacchi hanno tenuto.',
            '[INSERISCI QUI un aneddoto vero dal box, dall’officina o da una gara]'
          ],
          fallbackLines: [
            'Quando hanno fatto le prove di trazione degli attacchi delle cinture, tutti in officina aspettavano il crack. Non è arrivato: tutti gli attacchi hanno tenuto.'
          ]
        },
        {
          id: 'aneddoto2',
          ask: 'Cosa fa quando non progetta?',
          lines: [
            'Si allena per il triathlon. Dice che preparare una gara per mesi è come preparare un progetto: piano, dati, e il giorno in cui conta.',
            '[INSERISCI QUI un aneddoto da una gara o da un allenamento]'
          ],
          fallbackLines: [
            'Si allena per il triathlon. Dice che preparare una gara per mesi è come preparare un progetto: piano, dati, e il giorno in cui conta.'
          ]
        },
        {
          id: 'aneddoto3',
          ask: 'Com’è lavorare con lui?',
          lines: [
            '[INSERISCI QUI come ti descriverebbe un compagno di team, una frase breve]',
            '[INSERISCI QUI un secondo dettaglio sul tuo modo di lavorare]'
          ],
          fallbackLines: [
            'Nei team lavora con regolamenti, scadenze e pezzi che finiscono su un veicolo vero. Qui a bordo diremmo: puntuale come un decollo.'
          ]
        },
        {
          id: 'notte',
          ask: 'C’è qualcosa di segreto su questo volo?',
          lines: [
            'Shh… di notte guarda bene le stelle dal finestrino. Il comandante ha lasciato dei messaggi.',
            'Puoi cambiare l’ora del volo dal menu in alto a destra.'
          ]
        }
      ],
      /* risposte quando si preme il pulsante di chiamata sul PSU */
      callReplies: [
        'Arrivo! Hai chiamato? Ti aspetto in galley, in fondo al corridoio.',
        'Eccomi. Se hai sete, puoi ordinare dallo schermo nella sezione Servizio.',
        'Tutto bene al 23A? Se la turbolenza ti preoccupa: le ali di questo aereo flettono di diversi metri, sono progettate per farlo.'
      ],
      quizReward: 'Bravissimo! Hai risposto a tutto. Questa spilla con le ali è tua.',
      quizRetry: 'Quasi! Riprova il quiz: chi lo completa riceve un regalo dall’equipaggio.'
    },

    /* -----------------------------------------------------------------
       QUIZ DI BORDO (4 domande su Andrea)
       answer: indice della risposta giusta (0 = prima)
       ----------------------------------------------------------------- */
    quiz: [
      {
        q: 'In quale università studia Andrea?',
        options: ['Politecnico di Milano', 'Università di Pisa', 'Politecnico di Torino', 'Università di Bologna'],
        answer: 1,
        explain: 'Università di Pisa: triennale in Ingegneria Aerospaziale e ora magistrale in Ingegneria Aeronautica.'
      },
      {
        q: 'Quale parte del razzo di StarPi ha progettato?',
        options: ['Il motore', 'Il paracadute', 'L’ogiva', 'Le alette'],
        answer: 2,
        explain: 'L’ogiva: profilo tangente, carbonio prepreg e punta in Onyx stampata in 3D.'
      },
      {
        q: 'Di quanto si sono alleggeriti gli attacchi di cinture e antisub della monoposto?',
        options: ['Circa il 5%', 'Circa il 15%', 'Circa il 44%', 'Circa l’80%'],
        answer: 2,
        explain: '1,1 kg in meno rispetto all’anno prima, circa il 44%, e tutte le prove di trazione superate.'
      },
      {
        q: 'Che certificazione SOLIDWORKS ha ottenuto?',
        options: ['CSWP', 'PMP', 'ECDL', 'TOEFL'],
        answer: 0,
        explain: 'CSWP, Certified SOLIDWORKS Design Professional, dopo la CSWA.'
      }
    ],

    /* -----------------------------------------------------------------
       MESSAGGI SEGRETI DAL FINESTRINO DI NOTTE
       Compaiono tra le stelle quando l'ora è "Notte" e il visitatore
       clicca il finestrino. Il primo visto vale punti Conoscenza.
       ----------------------------------------------------------------- */
    nightMessages: [
      'Ad astra per aspera',
      'AB2026 · Pisa → il tuo progetto',
      'Un calcolo vale quando la prova lo conferma',
      'Swim · Bike · Run · Design',
      '[INSERISCI QUI un messaggio segreto tuo, massimo 40 caratteri]',
      '[INSERISCI QUI un secondo messaggio segreto]'
    ],

    /* -----------------------------------------------------------------
       SCHERMO IFE: PROGETTI, SERVIZIO, TELECAMERE
       ----------------------------------------------------------------- */
    films: [
      { title: 'Attacco cinture e antisub', team: 'E-Team · Formula Student', img: '../img/antisub-confronto.jpg', link: '../portfolio.html#p-cinture' },
      { title: 'Ogiva in composito', team: 'StarPi · EuRoC', img: '../img/ogiva-render.jpg', link: '../portfolio.html#p-ogiva' },
      { title: 'Lancio alla EuRoC', team: 'StarPi · video', img: '../img/starpi-officina.jpg', video: '../img/lancio-euroc.mp4', link: '../portfolio.html#p-ogiva' },
      { title: 'Pedaliera e frenata d’emergenza', team: 'E-Team · Formula Student', img: '../img/eteam-driver-interface.jpg', link: '../portfolio.html#p-pedaliera', wip: true },
      { title: 'AeroPod, resistenza su strada', team: 'Progetto personale', img: '../img/punta-termica.jpg', link: '../portfolio.html#p-aeropod', wip: true },
      { title: 'Elementi finiti 1D', team: 'Tesi triennale', img: '../img/fem-attacco.jpg', link: '../portfolio.html#p-tesi' },
      { title: 'Video per Triathlon Italia', team: 'Oltre l’ingegneria', img: '../img/gara-foto.jpeg', link: '../oltre-ingegneria.html' }
    ],

    service: [
      { id: 'coffee', icon: '☕', name: 'Espresso', desc: 'Il carburante delle notti prima delle scadenze.', drink: '#3b2414', level: '48%', hot: true },
      { id: 'water', icon: '💧', name: 'Acqua naturale', desc: 'Idratazione da triatleta.', drink: '#cfe8ff', level: '78%', hot: false },
      { id: 'juice', icon: '🍊', name: 'Succo d’arancia', desc: 'Lo stesso arancione del sito.', drink: '#f58a1f', level: '70%', hot: false },
      { id: 'tea', icon: '🍵', name: 'Tè verde', desc: 'Per le analisi FEM che girano tutta la notte.', drink: '#a9b84a', level: '64%', hot: true },
      { id: 'snack', icon: '🥨', name: 'Snack salato', desc: 'Arriva in un sacchetto pressurizzato come la cabina.', drink: null }
    ],
    serviceReply: 'Il carrello sta arrivando al posto 23A…',
    serviceServed: 'Servito! Lo trovi sul tavolino.',
    serviceNeedTray: 'Apri il tavolino, così te lo appoggio.',

    cams: {
      tail: 'TAIL CAM',
      belly: 'BELLY CAM',
      nose: 'NOSE CAM'
    },

    /* -----------------------------------------------------------------
       ANNUNCI DI BORDO PER FASE (letti dalla voce se attiva)
       ----------------------------------------------------------------- */
    announcements: {
      boarding: 'Signore e signori, benvenuti a bordo del volo AB2026 da Pisa verso il vostro prossimo progetto. Vi preghiamo di prendere posto e allacciare le cinture.',
      takeoff: 'Equipaggio, prepararsi al decollo.',
      climb: 'Il comandante ha spento il segnale delle cinture. Potete muovervi in cabina ed esplorare.',
      cruise: 'Abbiamo raggiunto la quota di crociera di trentasettemila piedi. Il servizio è disponibile dallo schermo davanti a voi.',
      turbulence: 'Stiamo attraversando una zona di turbolenza. Vi preghiamo di tornare al vostro posto e allacciare le cinture.',
      descent: 'Abbiamo iniziato la discesa. Riportate lo schienale in posizione verticale e chiudete il tavolino.',
      landing: 'Benvenuti a destinazione. Restate seduti fino al completo spegnimento del segnale delle cinture.',
      cockpitOpen: 'Avviso per il passeggero del posto 23A: la porta della cabina di pilotaggio è stata sbloccata.'
    },

    /* -----------------------------------------------------------------
       OBIETTIVI MOSTRATI NELL'HUD (in ordine di priorità)
       ----------------------------------------------------------------- */
    objectives: {
      start: 'Obiettivo: apri il tavolino e guarda la carta d’imbarco',
      magazine: 'Obiettivo: sfoglia la rivista nella tasca del sedile',
      backpack: 'Obiettivo: controlla la cappelliera',
      headphones: 'Obiettivo: accendi lo schermo e prendi le cuffie',
      crew: 'Obiettivo: parla con l’assistente di volo in galley',
      map: 'Obiettivo: apri le tappe sulla mappa del volo',
      quiz: 'Obiettivo: completa il quiz di bordo sullo schermo',
      night: 'Obiettivo: guarda le stelle dal finestrino, di notte',
      cockpit: 'Obiettivo: la porta del cockpit è aperta!',
      done: 'Conoscenza completa. Grazie per aver volato con AB2026'
    },

    /* -----------------------------------------------------------------
       PORTA DEL COCKPIT E FINALE
       ----------------------------------------------------------------- */
    cockpit: {
      locked: 'Porta blindata. Il display dice: «Conoscenza richiesta 100%».',
      lockedShort: 'Accesso negato',
      title: 'Benvenuto in cockpit, comandante.',
      text: 'Hai raccolto tutti i timbri e ora conosci il pilota di questo volo. Il prossimo progetto può essere il tuo: scrivimi e parliamone.',
      personal: '[INSERISCI QUI un messaggio personale per chi arriva fino in fondo]',
      stats: [
        { key: 'stamps', label: 'Timbri' },
        { key: 'items', label: 'Oggetti' },
        { key: 'time', label: 'Minuti di volo' }
      ]
    },

    /* -----------------------------------------------------------------
       TABELLA CONOSCENZA (totale 100)
       ----------------------------------------------------------------- */
    KNOWLEDGE: {
      item: 8,        // 5 oggetti        = 40
      leg: 6,         // 6 tappe/timbri   = 36
      quizAnswer: 3,  // 4 risposte giuste = 12
      crewTopic: 2,   // 3 aneddoti (aneddoto1-3) = 6
      night: 6        // primo messaggio notturno = 6
    }
  };

  /* ---------- funzioni di servizio ---------- */

  /* true se il testo è stato compilato (non contiene più il segnaposto) */
  STORY.isFilled = function (s) {
    return typeof s === 'string' && s.trim() !== '' && s.indexOf(PH) === -1;
  };

  /* restituisce solo le righe compilate, oppure le righe di riserva */
  STORY.filled = function (lines, fallback) {
    var out = (lines || []).filter(STORY.isFilled);
    if (!out.length && fallback) out = fallback.filter(STORY.isFilled);
    return out;
  };

  /* un valore singolo con riserva: STORY.pick(leg.year, leg.yearFallback) */
  STORY.pick = function (value, fallback) {
    return STORY.isFilled(value) ? value : (fallback || '');
  };

  STORY.byId = function (list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  };

  /* punteggio massimo calcolato dai dati, per verificare che faccia 100 */
  STORY.maxKnowledge = function () {
    var K = STORY.KNOWLEDGE;
    var crew = STORY.crew.topics.filter(function (t) { return /^aneddoto/.test(t.id); }).length;
    return STORY.items.length * K.item + STORY.legs.length * K.leg + STORY.quiz.length * K.quizAnswer + crew * K.crewTopic + K.night;
  };

  window.STORY = STORY;
})();
