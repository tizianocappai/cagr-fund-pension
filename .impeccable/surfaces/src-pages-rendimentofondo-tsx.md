---
version: 1
slug: "src-pages-rendimentofondo-tsx"
primary_target: "src/pages/RendimentoFondo.tsx"
related_targets: ["src/components/CagrCalculator.tsx","src/components/ContributionsChart.tsx","src/components/ForecastChart.tsx","src/components/CostAnalysis.tsx","src/components/ui/file-uploader.tsx"]
---

# Rendimento fondo (/rendimento-fondo)

Scope: `/rendimento-fondo` (src/pages/RendimentoFondo.tsx) with CagrCalculator, ContributionsChart, ForecastChart, CostAnalysis, file-uploader. Mode: Operate (short Read opener). The product's core tool; model `/anni-persi`, `/obiettivo`, `/rischio-rendimento` (▶ selector), MonteCarlo (stacking table, key button).
Audience and job: iscritto a Cometa, Fonte o Amundi; sceglie il fondo, carica il file dei movimenti, inserisce il valore attuale, calcola; legge il tasso di crescita medio annuo, i versamenti anno per anno, la proiezione, il bonus senza azienda e l'analisi dei costi; può esportare in PDF.
Constraints: calcoli, parser, storage e copy invariati salvo: titolo-domanda, voci del menu, testo della proiezione riscritto per le due linee, spiegazione del tasso spostata dal tooltip a testo visibile, avvisi (alert) diventati testo. Decisioni utente: selettore ▶ per il fondo, proiezione a due linee, contributi a barre impilate con spese sotto lo zero. Stampa (print:) da preservare. Le pagine una alla volta dopo l'ok dell'utente.

## Direction contract

THESIS: Gennaro apre chiedendo quanto ha reso il fondo; sotto, sul cielo, il percorso in ordine: scegli il fondo col ▶, carica il file e il valore attuale, premi il tasto oro; poi i risultati con il tasso di crescita a 32px come risultato principale e le righe-risultato, il riepilogo per anno in tabella che si impila, contributi, proiezione, bonus e costi negli stessi pannelli. Rifiuta card-statistica a griglia, alert colorati, tooltip nascosti, tendine native per una scelta di tre, colori fuori palette, legende Recharts.

OWN-WORLD: quello di DESIGN.md: finestra notte con targhetta e menu ▶, fieldset ▶ in finestra per i fondi, area di caricamento come pannello carta, campi a pixel, tasto oro, titoli Silkscreen 24px, Atkinson con cifre tabulari, righe-risultato con filetto (spese in rosso con −; un importo dichiarato perso dal titolo in rosso senza segno, come da DESIGN.md), tabelle con filetto 1px che si impilano sotto 640px, barre senza raggio max 32px (azzurro/inchiostro/bordo/ardesia impilati, spese rosse sotto lo zero), linee azzurro pieno 3px contro inchiostro tratteggiato 4 2, campioni come legenda, nessuna animazione.

STORY: il visitatore sceglie il fondo, carica il file, scrive il valore attuale, calcola, e legge quanto è cresciuto ogni anno, quanto ha versato e pagato, cosa può aspettarsi e quanto gli costano le commissioni.

FIRST VIEWPORT: targhetta "Gennaro"; titolo pixel "Quanto ha reso il mio fondo?"; a sinistra sottotitolo attenuato e la riga sul fondo mancante; a destra da 1024px "Cosa vuoi fare?" con tre risposte ▶. Sotto, "Il tuo fondo" con i tre fondi nel selettore ▶.

FORM: dialogo di apertura + strumento a pannelli (modello /anni-persi); seed: none (pinned) "sulla base di quanto fatto in homepage e nella pagina alternative rifai anche le altre pagine partendo dalla pagina obiettivo".

Signature interaction: il ▶ sceglie il fondo e rivela il caricamento; il tasto oro calcola; i campi della proiezione aggiornano subito grafico e tabella. Motion: solo il cursore (100ms).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
