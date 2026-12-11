---
version: 1
slug: "src-pages-missione-tsx"
primary_target: "src/pages/Missione.tsx"
related_targets: ["src/components/Nav.tsx","src/components/Footer.tsx"]
---

# Homepage (/)

Scope: homepage `/` (src/pages/Missione.tsx) plus the shared Nav and Footer it ships with. Mode: Persuade.
Audience and job: lavoratore dipendente non esperto; deve prima capire chi è Gennaro e fidarsi (numeri veri, privacy, indipendenza), poi scegliere la domanda che lo riguarda.
Constraints: logo `public/gennaro-logo.png` invariato; disclaimer "nessuna consulenza finanziaria" visibile in pagina. Da evitare: sembrare un gioco (solo estetica 8-bit, nessuna meccanica: niente punti, livelli, premi), landing da startup, densità, aspetto bancario.
Pinned by the user: estetica da console 8-bit, solo estetica; carattere amichevole e morbido.

## Direction contract

THESIS: Gennaro ti parla. La homepage è una finestra di dialogo da console 8-bit: il personaggio si presenta, dichiara come lavora, e ti chiede cosa vuoi scoprire; le risposte selezionabili sono gli strumenti. Rifiuta l'hero con slogan e la griglia di card degli strumenti.

OWN-WORLD: cielo chiaro pallido come schermo, finestre blu notte con cornice a pixel bianca e angoli a gradino, testo bianco nelle finestre. Oro solo per il cursore ▶ e l'azione scelta; azzurro per i link. Titoli, etichette e cifre in un carattere pixel morbido; testo corrente in un sans ad alta leggibilità. Stato come segno: il cursore ▶ marca la scelta attiva, mai un colore in più.

STORY: il visitatore capisce che Gennaro calcola il rendimento vero sul file del suo fondo, che il file non lascia il browser e che nessuno lo paga; crede che sia uno strumento onesto per non esperti; sceglie una domanda e apre lo strumento.

FIRST VIEWPORT: a sinistra un riquadro ritratto con il logo di Gennaro e la targhetta del nome; a destra la finestra di dialogo grande con il saluto che si scrive una volta e le tre promesse; sotto, nella stessa finestra, "Cosa vuoi scoprire?" e le sei risposte con cursore ▶, la prima (rendimento) già selezionata in oro. Su mobile il ritratto diventa piccolo nella targhetta in cima alla finestra.

FORM: Il dialogo con Gennaro, primo della mia lista ordinata (scelta di Impeccable, terzo giro con estetica 8-bit fissata dall'utente). seed:419f013c693f3a2b

Signature interaction: il cursore ▶ segue tastiera e puntatore sulle risposte (frecce su/giù, Invio apre). Motion: un cursore oro lampeggia tre volte dopo il saluto e si spegne, il ▼ lampeggia; tutto il testo è visibile dal primo fotogramma, con riduzione del movimento nessuna animazione.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
