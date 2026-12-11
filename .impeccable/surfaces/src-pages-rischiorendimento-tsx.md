---
version: 1
slug: "src-pages-rischiorendimento-tsx"
primary_target: "src/pages/RischioRendimento.tsx"
related_targets: ["src/components/MonteCarlo.tsx"]
---

# Devo rischiare? (/rischio-rendimento)

Scope: `/rischio-rendimento` (src/pages/RischioRendimento.tsx) plus the Monte Carlo tool it hosts (src/components/MonteCarlo.tsx). Mode: Read then Operate. Second page of the calculator series after `/alternative`, its model.
Audience and job: iscritto che deve scegliere o rivedere il comparto; capire la differenza tra i quattro comparti, credere che il tempo abbassa il rischio, e provare con i propri numeri la probabilità di raggiungere un capitale obiettivo.
Constraints: copy, fonti, dati e calcoli invariati (unica modifica: la frase che nomina i colori dell'istogramma segue i nuovi colori); disclaimer educativo visibile; MonteCarlo tests keep passing; nessuna meccanica di gioco.
Confirmed with the user: comparti come selettore ▶ (come i profili di /alternative); le pagine seguenti una alla volta, dopo il suo ok.

## Direction contract

THESIS: Gennaro apre con "Devo rischiare?" e spiega i comparti; sotto, sul cielo, tre risposte: quali comparti esistono (selettore ▶ con dettaglio), cosa dice la ricerca sul tempo (tabella e tre principi), e la simulazione Monte Carlo col tuo obiettivo. Rifiuta card con banda colorata, pillole di rischio, alert colorati, bordi-citazione, semafori verde/giallo/rosso sulla probabilità.

OWN-WORLD: quello di /alternative senza aggiunte: finestra notte con targhetta, pannelli carta a pixel, campi a pixel, tasto oro unico ("Avvia simulazione"), titoli di sezione Silkscreen 24px, Atkinson con cifre tabulari, filetti bordo-grigio-azzurro tra le righe delle tabelle desktop. Istogramma: barre sopra l'obiettivo azzurro, sotto bordo-grigio-azzurro, linea obiettivo inchiostro tratteggiata.

STORY: il visitatore capisce che i comparti differiscono per quota azioni/obbligazioni, vede ogni comparto scegliendolo con ▶, legge che su 20+ anni la probabilità di perdita crolla, poi inserisce età, versamenti e obiettivo e vede probabilità, scenari P10/P50/P90 e distribuzione.

FIRST VIEWPORT: targhetta "Gennaro" sul bordo della finestra; titolo pixel "Devo rischiare?"; a sinistra sottotitolo attenuato, i paragrafi del salvadanaio con elenco azioni/obbligazioni a quadratini, nota attenuata sui nomi fittizi; a destra da 1024px "Cosa vuoi vedere?" con tre risposte ▶ verso le sezioni, la prima in oro. Sotto 1024px il menu segue il testo.

FORM: dialogo di apertura + strumento a pannelli (modello /alternative); seed: none (pinned) "sulla base di quanto fatto in homepage e nella pagina alternative rifai anche le altre pagine".

Signature interaction: selettore ▶ dei comparti (radio nativi, frecce), dettaglio in aria-live accanto. Motion: solo il cursore (100ms); grafici senza animazione.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
