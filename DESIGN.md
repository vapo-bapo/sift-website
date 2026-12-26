# La mappa quieta

Dietro alla home c’è l’Europa, fatta di trattini fermi. Ogni tanto un punto si accende piano: un’azienda che conta fra migliaia. Un solo ambiente WebGL vive dietro a tutte le pagine e cambia forma con lo scorrimento (mappa, righe, classifica, orbita, reticolo). Niente viaggia dietro ai testi e il marchio SIFT si usa solo piatto, nella testata e nel piè di pagina. Nessun bordo tra le sezioni: il fondo cambia colore in continuità.

Colori (campionati dai riferimenti): abete #085141, salvia #368E75, menta #6FEBBD, carta #F7FCFA, fondo #173C32. Lynx porta il suo avorio #F6F5EE, Argus la sua carta verde #EFF6F3.
Carattere: Mona Sans variabile (peso e larghezza). Titoli larghi 112%, testo 100%. Nelle demo: Urbanist per Argus, Geist per Lynx, come nei prodotti.
Movimento: un solo racconto, lo scorrimento. Al massimo una scena fissata per pagina. Movimento ridotto: tutto fermo nello stato finale.
Vietato: occhielli sopra i titoli, maiuscoletti, frecce decorative, parole colorate a caso, griglie di card uguali, bagliori, vetro.
Telefono: gli sfondi non passano mai sotto ai testi (`malpha` in ambient.js). Nella demo c’è un solo scorrimento, quello della pagina: guida in alto, comandi con il nome in basso, zone da toccare di almeno 44 px. Il tasto indietro torna di un passo dentro la demo prima di uscire.
Fluidità: le animazioni legate allo scorrimento usano solo opacità e trasformazioni; `data-progress="passi"` avvisa la pagina senza toccare gli stili a ogni fotogramma. Lo scorrimento passa sempre da `src/scripts/scorri.js` (`vai`), mai da `scrollTo` o `scrollIntoView` diretti.
Dive in su computer: una schermata sola, demo intera e centrata a pagina ferma. La rotella resta dentro alla demo finché c’è da scorrere; se la pagina si ferma poco fuori posto torna da sola.
- Palette: solo verdi SIFT, bianco e avorio caldo. Niente arancione, niente giallo neon. Nel sito Argus e Lynx devono somigliare ai prodotti veri.
- Il Dive in non si cambia senza richiesta. Lì la striscia dei cookie non compare.
- Ogni sezione centrale della home sta in una schermata (provare 1440x900, 1280x720, 390x844). Niente spazi vuoti lunghi.
- Inglese: `inglese/testi.mjs` e `inglese/demo/`. Se cambi un testo in `src`, aggiorna la coppia: la build si ferma se non la trova.
- Build: `npm run build` (italiano + inglese in `dist`). `da-conservare/` contiene i file del vecchio sito da tenere agli stessi indirizzi.
- Google Analytics parte solo dopo il consenso (`src/scripts/consenso.js`).
