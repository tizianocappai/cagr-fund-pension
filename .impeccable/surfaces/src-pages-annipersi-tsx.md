---
version: 1
slug: "src-pages-annipersi-tsx"
primary_target: "src/pages/AnniPersi.tsx"
related_targets: []
---

# Anni persi (/anni-persi)

Scope: `/anni-persi` (src/pages/AnniPersi.tsx). Mode: Operate (short Read opener). Fourth page of the calculator series; model `/alternative`, siblings `/rischio-rendimento`, `/fp-vs-tfr`.
Audience and job: chi ha aspettato a iscriversi al fondo; inserisce RAL, quote, rendimento, anni alla pensione e anni persi, e vede quanto capitale finale gli è costato il ritardo, da cosa è composto e come il divario si allarga nel tempo.
Constraints: calcoli e copy invariati (nuovi solo titolo-domanda, voci del menu; "La linea verde" diventa "La linea blu" per seguire il colore); nessuna meccanica di gioco; le pagine una alla volta dopo l'ok dell'utente.

## Direction contract

THESIS: Gennaro apre ricordando che il tempo è la risorsa più preziosa; sotto, sul cielo: i tuoi dati, il costo del ritardo (capitale perso come risultato principale a 32px in rosso, perché è una perdita, con le righe-risultato dei due scenari e del costo per anno), la composizione del gap, e il grafico dei due percorsi. Rifiuta card-statistica a griglia, alert colorati, aree con gradiente, verde, legenda Recharts.

OWN-WORLD: quello di DESIGN.md senza aggiunte: finestra notte con targhetta e menu ▶, pannelli carta, campi a pixel, titoli Silkscreen 24px (SectionTitle), Atkinson con cifre tabulari, righe-risultato con filetto, grafico a due linee (azzurro pieno 3px per "Se avessi iniziato prima", inchiostro tratteggiato 4 2 per "Partendo da oggi") con campioni di linea come legenda, nessuna animazione.

STORY: il visitatore inserisce i suoi dati, vede il contributo annuo, scopre quanto capitale finale ha perso, che è fatto di contributi mai versati più interessi composti, e vede la distanza iniziale allargarsi anno dopo anno.

FIRST VIEWPORT: targhetta "Gennaro"; titolo pixel "Quanto mi è costato aspettare?"; a sinistra sottotitolo attenuato e il paragrafo sul tempo in lead; a destra da 1024px "Cosa vuoi vedere?" con tre risposte ▶, la prima in oro. Sotto 1024px il menu segue il testo.

FORM: dialogo di apertura + strumento a pannelli (modello /alternative); seed: none (pinned) "sulla base di quanto fatto in homepage e nella pagina alternative rifai anche le altre pagine".

Signature interaction: il menu ▶ porta alle sezioni; i campi aggiornano subito risultato, righe e grafico. Motion: solo il cursore (100ms).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
