---
version: 1
slug: "src-pages-calcoloobiettivo-tsx"
primary_target: "src/pages/CalcoloObiettivo.tsx"
related_targets: []
---

# Obiettivo (/obiettivo)

Scope: `/obiettivo` (src/pages/CalcoloObiettivo.tsx). Mode: Operate (short Read opener). Fifth page of the calculator series; model `/alternative` and `/anni-persi`.
Audience and job: chi vuole sapere quanto mettere da parte; inserisce capitale obiettivo, rendimento atteso e anni disponibili, e vede quanto versare al mese e all'anno, quanto esce di tasca sua, quanto fanno gli interessi e come il capitale cresce verso l'obiettivo.
Constraints: calcolo e copy invariati (nuovi solo titolo-domanda "Quanto devo versare?", voci del menu; l'alert di apertura diventa testo di Gennaro); nessuna meccanica di gioco; le pagine una alla volta dopo l'ok dell'utente. Decisioni utente: titolo "Quanto devo versare?", risultato principale = versamento mensile.

## Direction contract

THESIS: Gennaro apre con "Non avrò mai una pensione" e la domanda su quanto mettere da parte; sotto, sul cielo: il tuo obiettivo (tre campi), quanto versare (mensile a 32px come risultato principale, righe-risultato per annuale, versato di tasca tua, interessi), la proiezione a due linee con la linea obiettivo. Rifiuta card-statistica a griglia, alert colorati, verde, rosso sulla linea obiettivo, legenda Recharts.

OWN-WORLD: quello di DESIGN.md senza aggiunte: finestra notte con targhetta e menu ▶, pannelli carta, campi a pixel, titoli Silkscreen 24px (SectionTitle), Atkinson con cifre tabulari, righe-risultato con filetto, grafico (azzurro pieno 3px "Capitale accumulato", inchiostro tratteggiato 4 2 "Versato totale", obiettivo come soglia inchiostro tratteggiata 4 2 2px con etichetta e valore sopra) con campioni di linea come legenda, nessuna animazione.

STORY: il visitatore fissa il capitale da raggiungere, legge subito quanto versare al mese, capisce quanto è suo e quanto è interesse, e vede la curva toccare l'obiettivo.

FIRST VIEWPORT: targhetta "Gennaro"; titolo pixel "Quanto devo versare?"; a sinistra sottotitolo attenuato e il paragrafo d'apertura in lead; a destra da 1024px "Cosa vuoi vedere?" con tre risposte ▶, la prima in oro. Sotto 1024px il menu segue il testo.

FORM: dialogo di apertura + strumento a pannelli (modello /anni-persi); seed: none (pinned) "sulla base di quanto fatto in homepage e nella pagina alternative rifai anche le altre pagine partendo dalla pagina obiettivo".

Signature interaction: il menu ▶ porta alle sezioni; i campi aggiornano subito risultato, righe e grafico. Motion: solo il cursore (100ms).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
