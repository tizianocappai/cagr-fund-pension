---
name: Gennaro
description: Il detective del tuo fondo pensione, che ti parla da una finestra di dialogo 8-bit.
colors:
  cielo: "#e8eff7"
  inchiostro-notte: "#101820"
  carta: "#ffffff"
  nebbia: "#d6e1ed"
  ardesia: "#45556a"
  bordo-grigio-azzurro: "#9fb2c7"
  campo-input: "#4e6077"
  azzurro: "#1d5aa6"
  rosso-errore: "#c0392b"
  finestra: "#101820"
  finestra-testo: "#f4f4f4"
  finestra-attenuato: "#a9b8ca"
  oro: "#f7c548"
typography:
  display:
    fontFamily: "Silkscreen, Atkinson Hyperlegible, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0"
  headline:
    fontFamily: "Silkscreen, Atkinson Hyperlegible, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0"
  title:
    fontFamily: "Silkscreen, Atkinson Hyperlegible, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0"
  lead:
    fontFamily: "Atkinson Hyperlegible, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "Atkinson Hyperlegible, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  stat:
    fontFamily: "Atkinson Hyperlegible, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.4
    fontFeature: "tnum"
  result:
    fontFamily: "Atkinson Hyperlegible, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.25
    fontFeature: "tnum"
  label:
    fontFamily: "Atkinson Hyperlegible, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0px"
  focus: "2px"
spacing:
  pixel: "3px"
  stack: "12px"
  gutter: "16px"
  gutter-wide: "24px"
  window-x: "20px"
  window-x-wide: "32px"
  section: "32px"
  section-sky: "64px"
components:
  dialog-window:
    backgroundColor: "{colors.finestra}"
    textColor: "{colors.finestra-testo}"
    rounded: "{rounded.none}"
    padding: "28px 32px 32px"
  portrait-panel:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro-notte}"
    rounded: "{rounded.none}"
    width: "208px"
  button-primary:
    backgroundColor: "{colors.oro}"
    textColor: "{colors.inchiostro-notte}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
    height: "36px"
  answer-item:
    textColor: "{colors.finestra-testo}"
    typography: "{typography.lead}"
    rounded: "{rounded.focus}"
    padding: "10px 12px"
  answer-item-active:
    textColor: "{colors.oro}"
  nav-link:
    textColor: "{colors.ardesia}"
    padding: "6px 0"
  nav-link-active:
    textColor: "{colors.inchiostro-notte}"
  text-link:
    textColor: "{colors.azzurro}"
  page-dialog:
    backgroundColor: "{colors.finestra}"
    textColor: "{colors.finestra-testo}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
    padding: "36px 32px 32px"
  page-dialog-aside:
    width: "320px"
  section-title:
    textColor: "{colors.inchiostro-notte}"
    typography: "{typography.headline}"
  tool-panel:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro-notte}"
    rounded: "{rounded.none}"
    padding: "20px 24px"
  input-field:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro-notte}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 8px"
    height: "44px"
  select-field:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro-notte}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 32px 0 8px"
    height: "44px"
  field-hint:
    textColor: "{colors.ardesia}"
    typography: "{typography.label}"
  output-value:
    textColor: "{colors.inchiostro-notte}"
    typography: "{typography.stat}"
    height: "44px"
  result-row:
    textColor: "{colors.ardesia}"
    typography: "{typography.label}"
    padding: "10px 0"
  result-row-loss:
    textColor: "{colors.rosso-errore}"
  result-row-title:
    textColor: "{colors.inchiostro-notte}"
  result-row-total:
    textColor: "{colors.inchiostro-notte}"
    typography: "{typography.stat}"
  result-value:
    textColor: "{colors.azzurro}"
    typography: "{typography.result}"
  result-value-negative:
    textColor: "{colors.rosso-errore}"
  result-value-neutral:
    textColor: "{colors.inchiostro-notte}"
  file-drop:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro-notte}"
    rounded: "{rounded.none}"
    padding: "40px 24px"
  guide-step-number:
    textColor: "{colors.inchiostro-notte}"
    width: "48px"
  chart-tooltip:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro-notte}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
  chart-legend:
    textColor: "{colors.inchiostro-notte}"
    typography: "{typography.label}"
  profile-option:
    textColor: "{colors.finestra-testo}"
    rounded: "{rounded.focus}"
    padding: "10px 8px"
  profile-option-active:
    textColor: "{colors.oro}"
---

# Design System: Gennaro

## Overview

**Creative North Star: "Il banco di prova"**

Gennaro è un banco di prova amichevole e morbido: un posto dove un lavoratore senza esperienza finanziaria mette alla prova il proprio fondo con i propri numeri. Il mondo costruito, "Il dialogo con Gennaro", è il modo in cui quel banco di prova parla: una finestra di dialogo da console 8-bit in cui il personaggio si presenta, dichiara come lavora e chiede "Cosa vuoi scoprire?". Le risposte selezionabili sono gli strumenti. L'estetica 8-bit è stata fissata dall'utente come pura estetica: niente meccaniche di gioco, niente punteggi, niente vite.

La morbidezza viene da tre scelte: un cielo pallido (non nero) come schermo, un solo carattere pixel usato con parsimonia per titoli, nomi e etichette, e tutto il testo da leggere in un sans ad alta leggibilità. Le finestre blu notte con cornice a pixel bianca e angoli a gradino sono l'unico materiale; non ci sono card, ombre o sfumature. La densità è bassa: una finestra, poche righe, una domanda.

Stato come segno, non come colore: il cursore ▶ marca la scelta attiva. L'oro esiste solo per il cursore, il caret che lampeggia, la risposta scelta e il tasto dell'azione principale.

Il mondo copre ogni pagina: la homepage (`/`), l'intestazione, il piè di pagina, l'avviso iniziale, il banner cookie, le pagine calcolatrici "E Tu Fumi?" (`/alternative`), "Devo rischiare?" (`/rischio-rendimento`, con il selettore ▶ dei comparti e la simulazione Monte Carlo), "Tengo il TFR in azienda o lo verso nel fondo?" (`/fp-vs-tfr`, con righe risultato, grafici a una linea e il vantaggio netto come risultato principale), "Quanto mi è costato aspettare?" (`/anni-persi`, con il capitale perso come risultato principale in lettura di perdita e il grafico a due linee), "Quanto devo versare?" (`/obiettivo`, con la rata mensile come risultato principale e la soglia orizzontale dell'obiettivo nel grafico a due linee) e "Quanto ha reso il mio fondo?" (`/rendimento-fondo`, con il selettore ▶ del fondo in una riga, la zona di caricamento del file, le barre impilate dei contributi con le spese sotto lo zero e le tabelle per anno), più le pagine di lettura "Come scarico il file da Cometa?" (`/cometa-guide`, elenco di passi) e "Che fine fanno i miei dati?" (`/privacy`, colonna di lettura). Ogni pagina apre con una finestra scura (domanda come titolo, spiegazione, menu ▶ "Cosa vuoi …?" verso le sezioni); sotto, sulle pagine strumento lo strumento vive sul cielo in pannelli chiari a pixel, con campi, grafici e tabelle nello stesso materiale. `/alternative` è il modello delle pagine calcolatrici; `/rischio-rendimento` ne riusa le forme e aggiunge select, valori calcolati e istogramma; `/fp-vs-tfr` aggiunge le righe risultato e il pannello del risultato principale; `/anni-persi` aggiunge la lettura di perdita e la legenda a campioni sopra un grafico a due linee; `/obiettivo` aggiunge la soglia orizzontale; `/rendimento-fondo` aggiunge il selettore in riga, la zona di caricamento, le barre impilate e i sottotitoli dentro una sezione. `/cometa-guide` e `/privacy` sono il modello delle pagine di lettura: finestra di apertura, poi una colonna di 65ch senza pannelli strumento.

**Key Characteristics:**
- Schermo cielo pallido, finestre blu notte con cornice a pixel bianca e angoli a gradino.
- Oro raro: solo cursore ▶, caret, risposta scelta, tasto principale.
- Pixel font per titoli, nomi ed etichette su griglia di 8px; sans leggibile per tutto il resto.
- Nessuna ombra, nessun angolo arrotondato nel mondo: la profondità è la cornice.
- Movimento minimo e una volta sola; contenuto visibile dal primo fotogramma.
- Pagine strumento: Gennaro apre in una finestra scura, lo strumento segue sul cielo in pannelli chiari a pixel.

## Colors

Un cielo freddo e pallido con finestre blu notte; un azzurro scuro per i link e un oro caldo che compare quasi solo come cursore.

### Primary
- **Azzurro** (`azzurro`): link nel testo corrente, anello di focus sul cielo, testo di enfasi, risultato principale positivo. È il colore "interattivo" su sfondo chiaro. Mai come riempimento di superfici decorative. Nei grafici è il colore principale e dei valori positivi (barre positive, scenario ottimista, quota azionaria della barra di allocazione, con testo bianco sopra quando la barra porta le etichette; barre dell'istogramma sopra l'obiettivo).

### Secondary
- **Oro cursore** (`oro`): il cursore ▶, il caret del saluto, la risposta attiva nella finestra, il riempimento del tasto principale, l'anello di focus dentro la finestra scura e la selezione del testo. Su fondo oro il testo è sempre `inchiostro-notte`.

### Neutral
- **Cielo** (`cielo`): sfondo della pagina, lo "schermo".
- **Inchiostro notte** (`inchiostro-notte`): testo principale sul cielo, contorno delle cornici a pixel, filetti di 3px di intestazione e piè di pagina; nei grafici mediana, linea dello zero, serie secondaria, soglie e il secondo segmento delle barre impilate (Azienda).
- **Finestra** (`finestra`): riempimento delle finestre di dialogo (stesso valore dell'inchiostro, ruolo diverso).
- **Testo finestra** (`finestra-testo`): testo e cornice interna bianca delle finestre.
- **Finestra attenuato** (`finestra-attenuato`): testo secondario dentro la finestra (sottotitolo del saluto, nome dello strumento accanto alla domanda).
- **Carta** (`carta`): riempimento dei pannelli chiari (ritratto, targhetta del nome, avviso iniziale).
- **Ardesia** (`ardesia`): testo secondario sul cielo (sottotitolo del marchio, voci di navigazione inattive, piè di pagina, note e basi giuridiche), etichette degli assi; nei grafici è il quarto segmento delle barre impilate (Altro su Amundi).
- **Nebbia** (`nebbia`): griglia orizzontale dei grafici e fascia sotto il puntatore nei grafici a barre.
- **Bordo grigio-azzurro** (`bordo-grigio-azzurro`): filetto di 1px tra le righe delle tabelle desktop, segmento secondario nei grafici (quota obbligazionaria della barra di allocazione, con testo `inchiostro-notte`; barre dell'istogramma sotto l'obiettivo; terzo segmento delle barre impilate, TFR), linea verticale del puntatore nei grafici a linee.
- **Campo input** (`campo-input`): pollice della barra di scorrimento; i campi del mondo non lo usano più (vedi `.px-field`).
- **Rosso errore** (`rosso-errore`): stati di errore e valori negativi. Barre negative, scenario pessimista, numeri negativi nel testo ("Peggior anno", detrazioni con il segno − nelle righe risultato, risultato principale negativo) e importi dichiarati come perdita (il capitale perso e il costo per anno su `/anni-persi`), spese e commissioni (barre sotto lo zero, celle Spese con il segno −). Mai su contenitori.

### Chart Palette
I grafici usano solo i colori del mondo: `azzurro` per la serie principale e i valori positivi, `inchiostro-notte` per la mediana e la linea dello zero (2px), `rosso-errore` per i negativi e lo scenario pessimista, `bordo-grigio-azzurro` per il segmento secondario, griglia orizzontale `nebbia` senza linee verticali, etichette degli assi in `ardesia` a 12px senza assi né tacche. Le serie secondarie sono tratteggiate (`4 2`, 2px), la principale piena a 3px; in un confronto a due linee la serie di riferimento è `azzurro` piena e quella secondaria `inchiostro-notte` tratteggiata. Barre senza raggio, larghezza massima 32px. Una soglia (l'obiettivo nell'istogramma) è una linea verticale tratteggiata `inchiostro-notte` (`4 2`, 2px) con etichetta a 12px in inchiostro sopra il grafico; le barre la leggono per colore, `azzurro` sopra e `bordo-grigio-azzurro` sotto. Una soglia su un grafico di crescita (l'obiettivo su `/obiettivo`) è una linea orizzontale con lo stesso tratto (`inchiostro-notte`, `4 2`, 2px) e l'etichetta a 12px in inchiostro con il valore (`Obiettivo 150.000 €`) appoggiata sopra la linea a sinistra; l'asse y arriva a `niceTicks(soglia × 1,15)`, così la soglia non cade mai sulla griglia più alta.

Barre impilate (contributi per anno): l'ordine dei colori è fisso, `azzurro` (Aderente), `inchiostro-notte` (Azienda), `bordo-grigio-azzurro` (TFR) e `ardesia` come quarta serie (Altro, solo quando il fondo la ha); le spese sono una perdita e stanno sotto lo zero in `rosso-errore` nella stessa barra (impilamento per segno). La fascia sotto lo zero è dimensionata sulle spese (`niceTicks(spesaMassima, 1)`), non su un passo intero della parte positiva; la linea dello zero è `inchiostro-notte` a 2px. Legenda: una riga di campioni quadrati di 12px sopra il grafico; nel tooltip campioni quadrati di 10px con il testo sempre in inchiostro (il testo `bordo-grigio-azzurro` non si leggerebbe).

### Named Rules
**The Gold Is the Cursor Rule.** L'oro marca solo ciò che è scelto o sta per esserlo: cursore ▶, caret, risposta attiva, tasto principale, selezione del testo. Mai sfondi, mai cornici decorative, mai icone di contorno.

**The Neutral Container Rule.** Contenitori senza stato (cornici, pannelli, targhette, pozzetti dietro un'immagine) usano solo `finestra`, `carta`, `cielo` o `nebbia`. Un colore di stato o di marca su un contenitore decorativo racconta uno stato che non esiste.

**The Red Means Loss Rule.** Il rosso marca solo un errore o un valore negativo, nel grafico e nel testo. Un numero in rosso è sempre un numero sotto zero o uno scenario di perdita. Un importo che il suo titolo dichiara perso ("Capitale perso per il ritardo") è rosso senza segno −: il titolo porta già il verso. Il nome di uno scenario non è un valore: nelle tabelle resta in inchiostro anche quando è il pessimista, e solo la cella sotto zero diventa rossa.

## Typography

**Display Font:** Silkscreen (con Atkinson Hyperlegible, sans-serif)
**Body Font:** Atkinson Hyperlegible (con -apple-system, Segoe UI, Arial, sans-serif)

**Character:** Un pixel font morbido e squadrato dà la voce della console; un sans progettato per la leggibilità porta tutto ciò che va davvero letto. Il pixel parla, l'Atkinson spiega.

### Hierarchy
- **Display** (Silkscreen 700, 32px, 24px sotto 640px, line-height 1.25): il saluto di Gennaro o il titolo-domanda della finestra di apertura delle pagine strumento, uno per pagina.
- **Headline** (Silkscreen 700, 24px, line-height 1): il nome "Gennaro" nell'intestazione, il titolo dell'avviso iniziale, i titoli di sezione sul cielo nelle pagine strumento (line-height 1.25, un unico componente condiviso, SectionTitle, che fa da àncora al menu ▶ con 24px di margine di scroll); la domanda del menu ("Cosa vuoi scoprire?", "Cosa vuoi vedere?") in Silkscreen 400.
- **Title** (Silkscreen 400/700, 16px): targhetta del nome, didascalia del ritratto, domanda di sezione su mobile, testo del tasto principale.
- **Lead** (Atkinson 400/700, 20px, 18px su mobile, line-height 1.375): le promesse (400) e le domande-risposta (700) nella finestra.
- **Body** (Atkinson 400, 16px, line-height 1.55, cifre tabulari): testo corrente, massimo 60ch nella finestra e 65ch sul cielo. I titoli nei pannelli chiari sono Atkinson 700 a 18–20px, non pixel; i sottotitoli dentro una sezione sul cielo (h3, su `/rendimento-fondo` e nella simulazione Monte Carlo), i sottotitoli delle pagine di lettura e i titoli dei passi della guida sono Atkinson 700 a 20px. Percentuali, tassi e durate in anni seguono la forma italiana con la virgola e il segno − tipografico (helper condiviso `fmtDec`): un decimale di norma (`7,3%`, `12,4 anni`), due per tassi di crescita e TER (`3,39%`); il segno `+` davanti quando il valore è un guadagno con segno.
- **Stat** (Atkinson 700, 20px, line-height 1.4, cifre tabulari): il valore chiave di una statistica e il valore calcolato di sola lettura tra i campi.
- **Result** (Atkinson 700, 32px, line-height 1.25, cifre tabulari): il risultato principale di uno strumento (la probabilità di successo, il vantaggio netto, il capitale perso, la rata mensile, il tasso di crescita medio annuo), uno per pannello di risultato. Un risultato con segno è `azzurro` se positivo e `rosso-errore` se negativo; un risultato senza verso (una rata, un tasso mostrato senza `+`, un TER) è `inchiostro-notte` e diventa `rosso-errore` solo sotto zero; un importo perso è `rosso-errore` senza segno; la percentuale che lo accompagna sta in una frase `ardesia` con il valore in grassetto dello stesso colore.
- **Label** (Atkinson 400, 14px): nome dello strumento accanto alla domanda, sottotitolo del marchio, piè di pagina, etichette delle statistiche, celle delle tabelle, tooltip dei grafici. Le voci di navigazione desktop sono Atkinson 700 a 15.2px. Le etichette degli assi dei grafici sono a 12px.

### Named Rules
**The Eight-Pixel Grid Rule.** Silkscreen si usa solo a 16, 24 o 32px, con `letter-spacing: 0` e senza sintesi di grassetto, così i pixel cadono interi.

**The Pixel Speaks, Atkinson Explains Rule.** Il pixel font è per nomi, titoli brevi ed etichette. Frasi, promesse, domande, avvisi legali e numeri da leggere stanno in Atkinson Hyperlegible.

**The No Monospace Rule.** Il mondo non usa caratteri monospace. Le cifre si allineano con le cifre tabulari di Atkinson, attive su tutto il corpo.

## Layout

Colonna centrata di 1024px di larghezza massima con margini di 16px (24px da 640px). Intestazione, contenuto e piè di pagina condividono la stessa colonna.

La homepage da 768px è una griglia a due colonne: ritratto di 208px a sinistra (fisso in alto durante lo scroll) e finestra di dialogo a destra, separati da 32px. Sotto i 768px il ritratto scompare e diventa una piccola targhetta del nome agganciata al bordo superiore della finestra.

Ritmo interno della finestra: padding orizzontale 20px (32px da 640px); 12px tra sottotitolo e saluto e tra le promesse; 32px prima della domanda di sezione; ogni risposta ha 10px di padding verticale. Le cornici a pixel misurano 3px per pixel, 9px in tutto.

Intestazione e piè di pagina sono delimitati da un filetto pieno di 3px in `inchiostro-notte`, lo stesso spessore di un pixel della cornice.

Le pagine strumento usano la stessa colonna di 1024px (padding superiore 40px, 56px da 768px). In cima la finestra di apertura: titolo a tutta larghezza, poi testo di Gennaro (sottotitolo e paragrafi) su un'unica misura di 60ch; il menu ▶ (`aside`) segue il testo sotto i 1024px e diventa una colonna destra di 20rem (320px) da 1024px, con 40px di distanza, così resta nel primo viewport. Le sezioni sul cielo sono separate da 64px di spazio, senza divisori: titolo pixel, una riga di introduzione a 65ch, poi a 20px i pannelli dello strumento. Le griglie di campi (2 colonne, 3 da 640px quando i campi sono sei; 16px tra le colonne, 20px tra le righe) allineano i campi in basso, così gli input restano in riga quando un'etichetta va a capo. Un'istruzione di formato che vale per tutta la sezione sta una volta sola sotto il titolo, al posto della riga di introduzione, e i campi che riguarda la richiamano con `aria-describedby`. Una sezione di dati iniziali può affiancare ai campi il pannello che li legge (su `/fp-vs-tfr` RAL e anni a sinistra, il pannello IRPEF a destra): da 1024px una griglia `1fr / 1.35fr` con 40px di distanza, sotto il pannello segue i campi. Il selettore ▶ (profili su `/alternative`, comparti su `/rischio-rendimento`) è una griglia con finestra a sinistra (15rem o 17rem, secondo la lunghezza dei nomi) e pannello di dettaglio a destra da 768px; sotto, la finestra sta sopra il pannello e le opzioni vanno su due colonne da 640px, una sotto. Quando la scelta non ha un dettaglio accanto (il fondo su `/rendimento-fondo`), il selettore è una sola finestra in riga (opzioni distribuite con `justify-between`, 24px minimi tra loro, larghezza massima 768px), in colonna sotto i 640px. Campi, zona di caricamento e selettore in riga condividono la larghezza massima di 768px (`max-w-3xl`).

Pagine di lettura (`/cometa-guide`, `/privacy`): dopo la finestra di apertura, una sola colonna di 65ch sul cielo, senza pannelli strumento. Sulla privacy le sezioni sono SectionTitle distanziate di 64px, con sottotitoli a 24px sopra (32px tra uno e l'altro) e 8px sotto. Sulla guida i passi sono una lista ordinata di larghezza massima 768px, 56px tra un passo e l'altro: una griglia `2.5rem / 1fr` (`3rem` da 640px) con il numero e il titolo allineati sulla linea di base; lo screenshot sta nella colonna del testo e sotto i 640px occupa tutta la larghezza.

Tabelle: su desktop (da 640px) un filetto di 1px `bordo-grigio-azzurro` separa le righe, per leggere le righe su più linee; celle con 12px di padding orizzontale e 10px verticale, numeri allineati a destra. Sotto i 640px le tabelle larghe diventano elenchi impilati dentro lo stesso pannello, separati solo dallo spazio (20px), senza filetti: il nome della riga in grassetto 16px, poi coppie etichetta/valore (etichetta `ardesia` 14px a sinistra, valore a destra). Il modo preferito è una sola tabella che si impila da sé (intestazione nascosta visivamente, etichetta di ogni cella da `data-label`), così i dati non si duplicano; `/alternative` usa ancora una lista di definizioni separata. Una riga di totale chiude la tabella con il nome `Totale` e tutti i valori in grassetto, con lo stesso filetto delle altre righe. Eccezione all'impilamento: una tabella anno per anno in cui alcune colonne si ricavano dalle altre (la proiezione su `/rendimento-fondo`) resta tabella anche sotto i 640px, ridotta alle tre colonne essenziali (Anno, Versato cumulato, Capitale totale), con 8px di padding orizzontale; impilarla trasformerebbe trenta righe in trenta blocchi.

## Elevation & Depth

Il sistema è piatto: nessuna `box-shadow`, nessuna sfocatura, nessun gradiente. La profondità viene solo dalla cornice a pixel: contorno inchiostro, anello bianco (sulle finestre scure) e angoli a gradino, disegnati con un'immagine di bordo SVG a nove fette su griglia 7×7 (5×5 per il tasto e per il campo a pixel). Una finestra si distingue dal cielo per contrasto di valore, non per elevazione.

### Named Rules
**The Frame Is the Depth Rule.** Una superficie si stacca dal cielo solo con la cornice a pixel. Le ombre del vecchio aspetto shadcn vanno tolte (l'avviso iniziale le annulla esplicitamente).

## Shapes

Angoli a gradino, mai arrotondati: ogni contenitore del mondo ha la silhouette 8-bit della cornice a pixel, con `shape-rendering: crispEdges`. Le icone sono disegnate come rettangoli su griglia (cursore ▶ 5×7, menu e chiusura 8×8, ✕ di rimozione del file 5×5 a 15px, freccia ▼ della select 7×4 a 14×8px) e prendono il colore dal testo. I punti elenco sono quadrati pieni di 8px nel colore del testo. Tre spessori di cornice: finestra e pannello (7×7, 9px, angolo a due gradini), tasto e campo (5×5, 6px, angolo a un gradino). Barre dei grafici e campioni di colore sono rettangoli pieni senza raggio. L'unico raggio ammesso è 2px sull'anello di focus. Il `--radius` di 8px ancora presente nei token resta solo nei primitivi shadcn che nessuna pagina del mondo usa.

## Components

### Buttons
Un tasto da console: pieno, piccolo, con angoli a gradino.
- **Shape:** cornice a pixel 5×5 con contorno inchiostro e angoli a gradino (6px), nessun raggio.
- **Primary:** riempimento `oro`, testo `inchiostro-notte` in Silkscreen, altezza 36px, padding 8px 16px. È l'unico bottone del mondo: azione principale dell'avviso, "Accetta" nel banner cookie e "Calcola Rendimento". Accanto a un campo (il valore del portafoglio su `/rendimento-fondo`) il tasto prende l'altezza del campo, 44px, e gli sta a destra a 12px.
- **Hover / Active:** leggero abbassamento di luminosità (95%); alla pressione scende di 1px.
- **Focus:** l'anello di base del sito, pieno di 3px a 2px di distanza con raggio 2px, azzurro sul cielo; il tasto non aggiunge un anello proprio.
- Le altre varianti (secondary, outline, ghost, destructive) sono ancora quelle shadcn arrotondate e non fanno parte del mondo.

### Cards / Containers
- **Finestra di dialogo:** riempimento `finestra`, testo `finestra-testo`, cornice a pixel bianca con contorno inchiostro. Contiene saluto, promesse e risposte; usata anche per il banner cookie e il menu mobile.
- **Pannello chiaro:** riempimento `carta`, contorno inchiostro, angoli a gradino. Ritratto di Gennaro con didascalia, targhetta del nome, avviso iniziale. Sulle pagine strumento è il contenitore dello strumento sul cielo: schede dei prodotti, dettaglio del profilo, grafici, tabelle (padding 16px, 24px × 20px da 640px; 8–16px attorno ai grafici).
- **Cornice per immagini:** uno screenshot (i passi della guida) sta in un pannello chiaro con 4px di padding; la cornice è il pannello, l'immagine conserva i suoi pixel.
- **Shadow Strategy:** nessuna (vedi Elevation & Depth).

### File Drop Zone
Il caricamento del file è un pannello chiaro, non un riquadro tratteggiato.
- **Struttura:** pannello chiaro a pixel, contenuto centrato, padding 40px × 24px (24px verticali quando il file è caricato); tutto il pannello è un `role="button"` che apre il selettore con clic, Invio o Spazio; l'input file nativo è nascosto.
- **Vuoto:** "Trascina qui il file o clicca per sfogliare" in Atkinson 700 18px, sotto due righe label `ardesia` (come aprire il selettore, estensioni accettate collegate con `aria-describedby`).
- **Trascinamento:** contorno tratteggiato `inchiostro-notte` di 2px a 4px di distanza; nessun cambio di riempimento.
- **Caricato:** nome del file in grassetto 18px, dimensione e "Premi Invio o clicca per sostituire" in label `ardesia`; la ✕ a pixel in `inchiostro-notte` in un'area di 40px nell'angolo in alto a destra rimuove il file.
- **Focus:** anello di base di 3px `azzurro` a 2px di distanza.

### Page Dialog (apertura delle pagine strumento)
Gennaro apre ogni pagina calcolatrice come in homepage, in una finestra scura.
- **Struttura:** finestra `finestra` con cornice a pixel; padding 36px sopra, 20px ai lati (32px da 640px), 24px sotto (32px da 640px).
- **Targhetta:** pannello chiaro con logo di 24px e "Gennaro" in Silkscreen 700 16px, agganciato al bordo superiore (20px sopra, 16px da sinistra, 28px da 640px) a tutte le larghezze.
- **Titolo:** la domanda della pagina in display (Silkscreen 700, 24px, 32px da 640px), a tutta larghezza.
- **Testo:** sottotitolo in `finestra-attenuato`, paragrafi in lead 18px, avviso finale attenuato con la frase chiave in `finestra-testo` grassetto; tutto su un'unica misura di 60ch.
- **Aside:** la domanda "Cosa vuoi …?" ("vedere", "fare", "sapere"; Silkscreen 400 24px) e il menu ▶ in variante impilata, verso le sezioni della pagina o la pagina collegata (la guida, il calcolatore). Segue il testo sotto i 1024px; colonna destra di 20rem da 1024px.

### Inputs / Fields
Un campo da console: bianco, piccolo, con un solo gradino all'angolo.
- **Style:** campo a pixel 5×5 (6px di cornice), riempimento `carta`, contorno `inchiostro-notte`, angoli a un gradino; altezza 44px, padding orizzontale 8px, testo 16px con cifre tabulari. Etichetta sopra in Atkinson 700 (6px sopra il campo), suggerimento sotto in label `ardesia` a 4px collegato con `aria-describedby`; un unico componente condiviso, Field, con il suggerimento a id `${id}-hint` (il campo dichiara lui `aria-describedby`).
- **Focus:** anello pieno di 3px `azzurro` a 2px di distanza.
- **Disabled:** opacità 50%.
- **Select:** select nativa nello stesso campo a pixel (44px, `appearance: none`), padding destro 32px per la freccia ▼ a pixel disegnata a 12px dal bordo, colore dal testo, senza eventi del puntatore. Stesso anello di focus dei campi.
- **Valore calcolato:** un campo che dipende da altri (l'orizzonte da età attuale e pensionamento) non è un input ma un `<output>` di sola lettura in stat (20px 700), alto 44px come i campi accanto, con etichetta sopra e `aria-live`.
- Lo stesso materiale veste i tooltip dei grafici (padding 4px 8px, label 14px, prima riga in grassetto) e la barra di allocazione (altezza 40px, segmenti pieni senza separatori). La barra porta le percentuali dentro i segmenti solo se ogni segmento è abbastanza largo; quando una quota può scendere al 10% (i comparti) la barra resta muta e i valori stanno nella legenda sotto (campione di 12px, nome `ardesia`, valore in grassetto).

### Charts
- Dentro un pannello chiaro, altezza 260–280px, palette in Colors → Chart Palette.
- **Nessuna animazione:** i grafici appaiono già disegnati.
- **Asse y a passi interi:** i grafici di crescita partono da 0 con tacche esplicite a passi pari (1, 2, 2,5 o 5 × 10ⁿ, al massimo cinque intervalli) e la cima arrotondata a un passo intero, così ogni etichetta è una cifra tonda (helper condiviso `niceTicks`).
- **Assi in euro:** le etichette monetarie seguono la forma italiana con il simbolo dopo (`250k €`, `1,5M €`); importi interi sempre con il separatore delle migliaia (`3.600 €`).
- **Istogramma:** barre colorate rispetto alla soglia (vedi Chart Palette), asse y con i conteggi semplici, tooltip nel campo a pixel. L'intervallo delle etichette dell'asse x è fisso per larghezza (una ogni 5 barre da 640px, una ogni 8 sotto), così le etichette non si sovrappongono.
- **Intervalli per larghezza:** gli intervalli delle etichette dell'asse x cambiano a un solo punto di rottura, 640px, letto con un unico hook condiviso (`useWide`). Sotto i 640px i grafici per anno mostrano un'etichetta ogni 5 anni (`/alternative`).
- **Grafico a una linea:** una crescita nel tempo è una sola linea `azzurro` piena a 3px, senza legenda (il titolo di sezione nomina la linea), asse x relativo (`Oggi`, `+5`, `+10`: un'etichetta ogni 5 anni da 640px, ogni 10 sotto), margine destro 20px perché l'ultima etichetta non venga tagliata. Sotto il grafico, nello stesso pannello, le righe risultato (vedi Risultati).
- **Grafico a due linee:** un confronto tra due percorsi (su `/anni-persi`) usa le stesse regole del grafico a una linea: serie di riferimento `azzurro` piena a 3px, l'altra `inchiostro-notte` tratteggiata `4 2` a 2px, tacche dell'asse y calcolate sulla linea più alta. Senza tabella accanto, la legenda è una riga di campioni di linea dentro il pannello sopra il grafico (campione 24×6px con stesso spessore e tratteggio, nome in label `inchiostro-notte`, 24px tra le voci), mai la legenda di Recharts.
- **Legenda nella tabella:** quando una tabella accompagna un grafico a linee, ogni riga porta un campione della sua linea (24×6px, stesso spessore e tratteggio) al posto di una legenda separata.
- **Soglia orizzontale:** un obiettivo su un grafico di crescita (su `/obiettivo`) è una linea orizzontale tratteggiata con etichetta e valore sopra la linea a sinistra, e l'asse y alzato del 15% oltre la soglia prima di arrotondare (vedi Chart Palette). Le due linee e la soglia condividono la legenda a campioni sopra il grafico; la soglia è nominata dalla sua etichetta.
- **Barre impilate:** un totale per anno diviso in quote è una barra impilata (larghezza massima 32px, senza raggio), con le perdite (le spese) sotto lo zero nella stessa barra, una riga di campioni quadrati come legenda e un tooltip nel campo a pixel con campioni quadrati e testo in inchiostro; colori e fascia sotto lo zero in Chart Palette.

### Risultati
Il conto di uno strumento si legge come una ricevuta: righe, filetti, la cifra finale in fondo.
- **Righe risultato:** lista di definizioni a due colonne, etichetta `ardesia` 14px a sinistra, valore a destra; padding verticale 10px (8px nelle statistiche Monte Carlo) e un filetto di 1px `bordo-grigio-azzurro` tra le righe (mai sopra la prima). Una detrazione è un valore negativo: `rosso-errore` con il segno − davanti. L'ultima riga può essere il risultato: etichetta in grassetto `inchiostro-notte` a 16px, valore in stat (20px 700). Stanno sotto un grafico nello stesso pannello, o da sole in un pannello con titolo (l'IRPEF su `/fp-vs-tfr`, le statistiche della simulazione Monte Carlo). Un componente condiviso, ResultRows, con i toni `loss` e `result`. Quando l'etichetta ha bisogno di spiegarsi, porta due righe: il titolo in grassetto `inchiostro-notte` e sotto la spiegazione in `ardesia`; il valore allora è in grassetto a 16px.
- **Righe "di cui":** le parti di un totale seguono la riga del totale rientrate di 16px, con la quota percentuale in `ardesia` accanto al valore.
- **Pannello del risultato principale:** titolo del pannello (Atkinson 700 18px), il risultato in result (32px, colore per verso, `aria-live`), una riga label `ardesia` che dice come si legge (`per anno — tutti i contributi`, `versamento annuale ÷ 12`), poi la tabella di riepilogo o, da 768px, le righe risultato accanto (griglia `1fr / 1.3fr`, 40px), tutto nello stesso pannello chiaro. Su `/obiettivo` e `/rendimento-fondo` le righe accanto hanno etichette a due righe e valori in grassetto 16px.
- **Lettura di perdita:** quando il risultato è un importo perso (`/anni-persi`), il numero a 32px è `rosso-errore` senza segno, con sotto una riga label `ardesia` che dice di cosa è la differenza. Da 768px le righe risultato stanno accanto nello stesso pannello (griglia `1fr / 1.3fr`, 40px di distanza; sotto, 24px e in colonna), con etichette a due righe.

### Profile Selector (firma delle pagine strumento)
Il menu ▶ applicato a una scelta: profili (`/alternative`) o comparti (`/rischio-rendimento`) come risposte di Gennaro.
- **Struttura:** finestra scura con radio nativi nascosti visivamente; ogni opzione ha cursore ▶, nome in Atkinson 700 18px e rischio in label `finestra-attenuato` sotto.
- **Scelto:** testo e cursore in `oro`; al passaggio il cursore compare al 40%. Frecce per cambiare (comportamento nativo dei radio); focus con anello oro di 3px.
- **Allineamento:** il cursore ▶ sta in un box alto una riga del nome, come nell'Answer List.
- **Dettaglio:** accanto (da 768px) un pannello chiaro che si aggiorna in `aria-live`: titolo, descrizione, barra di allocazione, statistiche storiche (etichetta 14px, valore in stat, valori negativi in `rosso-errore`).
- **Variante in riga:** quando la scelta apre il resto della pagina invece di un dettaglio (il fondo su `/rendimento-fondo`), la finestra è una sola riga di opzioni (solo il nome in Atkinson 700 18px, senza riga di rischio), padding 8px × 12px; nessuna opzione è scelta all'apertura.

### Pagine di lettura
Una guida o un testo legale si legge come una pagina, non come uno strumento.
- **Struttura:** finestra di apertura, poi la colonna di 65ch sul cielo (vedi Layout). Nessun alert, nessun separatore, nessun pannello attorno al testo.
- **Passi (guida):** il numero in Silkscreen 400 24px (line-height 1.25) allineato sulla linea di base del titolo in Atkinson 700 20px; testo body a 65ch sotto (8px); screenshot nella cornice per immagini. Una nota di chiusura in label `ardesia` con la frase chiave in grassetto inchiostro.
- **Sezioni (privacy):** SectionTitle, sottotitoli numerati in Atkinson 700 20px, la base giuridica come nota label `ardesia` sotto il paragrafo, elenchi con i punti quadrati a pixel di 8px nel colore del testo. I nomi tecnici (chiavi di localStorage) sono in grassetto, non in monospace.

### Avvisi e note
Avvertenze, ipotesi del modello e note legali sono testo, non riquadri: label o body in `ardesia`, massimo 65ch, con la frase chiave in apertura in grassetto `inchiostro-notte` (dentro la finestra scura: `finestra-attenuato` con la frase chiave in `finestra-testo`). Nessun bordo, fondo o icona.

### Navigation
- **Desktop:** marchio a sinistra (logo 40px, "Gennaro" in Silkscreen 24px, sottotitolo in label `ardesia`), voci in riga sotto. Voci inattive in `ardesia`, attiva in `inchiostro-notte` preceduta dal cursore ▶ a 12px; al passaggio del puntatore il cursore compare al 40%.
- **Mobile:** icona menu a pixel; il menu si apre come finestra di dialogo con voci a 18px in grassetto, la voce attiva in oro con cursore ▶.

### Answer List (signature)
La firma del mondo: la domanda di Gennaro e le risposte come voci di menu. È un unico componente condiviso (DialogMenu) tra homepage e pagine strumento; le voci portano a una pagina o a una sezione della stessa pagina.
- Ogni risposta è una riga con cursore ▶, domanda in lead grassetto e nome dello strumento in label `finestra-attenuato` allineato a destra (sotto, su mobile).
- **Variante impilata:** il suggerimento resta sotto la domanda a ogni larghezza; si usa nelle colonne strette (l'aside della finestra di apertura).
- **Allineamento:** il cursore ▶ sta in un box alto una riga della domanda, così resta sulla prima riga quando la domanda va a capo.
- **Attiva:** testo e cursore in `oro`; le altre in `finestra-testo` con cursore trasparente. La prima risposta è attiva all'apertura.
- **Interazione:** il cursore segue puntatore e focus; frecce su/giù spostano la selezione in ciclo, Invio apre lo strumento. Focus con anello oro dentro la finestra.

### Links
Azzurro, sottolineati con 4px di distanza; al passaggio la sottolineatura passa a 2px. Dentro la finestra scura il link usa `finestra-testo`. Nella navigazione i link non sono sottolineati. Un'azione secondaria che non merita il tasto oro ("Esporta PDF" accanto al titolo dei risultati) è un link di testo in grassetto `azzurro` con la stessa sottolineatura, allineato sulla linea di base del titolo.

### Stampa
La pagina del rendimento si stampa come report: finestra di apertura, selettore, caricamento, campi e grafici a linee nascosti; compare un'intestazione con logo, nome del report e data; le sezioni restano con margini ridotti (24–32px) e i pannelli non si spezzano tra le pagine.

### Motion
Un solo gesto: dopo il saluto un caret oro lampeggia tre volte (1s, a gradini, partenza a 0.3s) e si spegne. Il cursore delle risposte e dei profili appare in 100ms. Le pagine strumento non aggiungono altro movimento: grafici senza animazione. Con `prefers-reduced-motion` il caret non viene mostrato. Tutto il testo è visibile dal primo fotogramma.

## Do's and Don'ts

### Do:
- **Do** mettere ogni superficie del mondo dentro una cornice a pixel: finestra `finestra` per il dialogo, pannello `carta` per ritratti e avvisi.
- **Do** marcare la scelta attiva con il cursore ▶ in oro, non con un riempimento o un colore in più.
- **Do** usare Silkscreen solo a 16, 24 o 32px e solo per nomi, titoli brevi ed etichette.
- **Do** scrivere in Atkinson Hyperlegible tutto ciò che va letto, con cifre tabulari, massimo 60ch nella finestra.
- **Do** disegnare le icone come rettangoli su griglia con `crispEdges` e colore dal testo.
- **Do** tenere il movimento a un gesto breve che si ferma, con un'alternativa statica per il movimento ridotto.
- **Do** aprire ogni pagina strumento con la finestra di Gennaro (targhetta, titolo-domanda, testo a 60ch, menu ▶) e mettere lo strumento sul cielo in pannelli chiari, sezioni distanziate di 64px.
- **Do** usare il campo a pixel 5×5 per input, tooltip dei grafici e barre di allocazione.
- **Do** colorare i grafici solo con `azzurro`, `inchiostro-notte`, `rosso-errore` (negativi), `bordo-grigio-azzurro`, `ardesia` (solo come quarta serie impilata), griglia `nebbia` e assi `ardesia`; legare le righe della tabella alle linee con un campione di linea.
- **Do** separare le righe delle tabelle desktop con un filetto di 1px `bordo-grigio-azzurro` e trasformare le tabelle larghe in elenchi impilati sotto i 640px.
- **Do** scrivere avvertenze e note come testo `ardesia` con la frase chiave in grassetto inchiostro.
- **Do** chiudere un calcolo con le righe risultato: filetto di 1px tra le righe, detrazioni in `rosso-errore` con il segno −, ultima riga in grassetto con il valore a 20px.
- **Do** dare ai grafici di crescita un asse y da 0 a passi tondi (`niceTicks`) e, senza tabella accanto, una riga di campioni di linea come legenda dentro il pannello.
- **Do** allineare in basso le griglie di campi e mettere un'istruzione di formato comune una volta sola sotto il titolo di sezione, richiamata con `aria-describedby`.
- **Do** disegnare una soglia come linea tratteggiata `inchiostro-notte` (`4 2`, 2px) con etichetta e valore a 12px, e lasciarle spazio sopra (asse a `niceTicks(soglia × 1,15)`).
- **Do** impilare le quote nell'ordine `azzurro`, `inchiostro-notte`, `bordo-grigio-azzurro`, `ardesia`, con le spese sotto lo zero in `rosso-errore` e campioni quadrati come legenda.
- **Do** scrivere percentuali, tassi e anni nella forma italiana con `fmtDec` (virgola, segno −).
- **Do** mettere guide e testi legali in una colonna di 65ch dopo la finestra di apertura, con sottotitoli Atkinson 700 20px e punti quadrati a pixel.

### Don't:
- **Don't** usare l'oro su sfondi, cornici, contenitori decorativi o icone che non indicano una scelta.
- **Don't** dare colori di stato o di marca a contenitori senza stato: solo `finestra`, `carta`, `cielo`, `nebbia`.
- **Don't** aggiungere ombre, gradienti, sfocature o angoli arrotondati alle superfici del mondo.
- **Don't** aggiungere elementi che non portano né informazione né azione (tessere, divisori tra sezioni, badge, icone di contorno). Il filetto tra le righe delle tabelle desktop porta informazione (dove finisce una riga) e resta.
- **Don't** introdurre meccaniche di gioco: niente punteggi, vite, livelli o suoni. L'8-bit è solo estetica.
- **Don't** usare i primitivi shadcn rimasti nel codice (Card, Alert, Badge, Separator, Table, Tooltip e Select Radix, le varianti arrotondate del bottone): sono il vecchio aspetto e nessuna pagina del mondo li usa.
- **Don't** usare il rosso per altro che errori e valori negativi, né pillole o riquadri colorati per il rischio.
- **Don't** animare i grafici né aggiungere una legenda separata quando la tabella accanto può portare il campione o quando il grafico ha una sola linea.
- **Don't** usare caratteri monospace.
- **Don't** mettere avvertenze, note o ipotesi in riquadri alert colorati o con bordo.
