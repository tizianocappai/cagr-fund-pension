---
version: 1
slug: "src-pages-fpvstfr-tsx"
primary_target: "src/pages/FpVsTfr.tsx"
related_targets: []
---

# FP vs TFR (/fp-vs-tfr)

Scope: `/fp-vs-tfr` (src/pages/FpVsTfr.tsx). Mode: Operate (with a short Read opener). Third page of the calculator series; model `/alternative`, sibling `/rischio-rendimento`.
Audience and job: dipendente che deve decidere se lasciare il TFR in azienda o versarlo nel fondo; inserisce RAL e anni, vede IRPEF, crescita e netto di entrambe le strade, e il vantaggio netto finale.
Constraints: calcoli, formule, note fiscali e copy invariati (nuovi solo titolo-domanda, voci del menu e titoli di sezione); nessuna meccanica di gioco; confirmed by the user: le pagine una alla volta, dopo il suo ok.

## Direction contract

THESIS: Gennaro apre raccontando i due scenari (lui che non apre il fondo, lui che aderisce); sotto, sul cielo, quattro risposte in ordine: i suoi dati e l'IRPEF, il TFR in azienda, il fondo pensione, chi vince. Il vantaggio netto è il risultato principale, 32px, in un pannello con la tabella di riepilogo. Rifiuta alert-box, separatori, righe a strisce, cifre monospace, verde/rosso sul vantaggio (azzurro se positivo, rosso solo se negativo), legende separate per grafici a una linea.

OWN-WORLD: quello di DESIGN.md senza aggiunte: finestra notte con targhetta e menu ▶, pannelli carta, campi a pixel, titoli Silkscreen 24px, Atkinson con cifre tabulari, filetti bordo-grigio-azzurro tra righe, grafici con linea azzurra 3px, griglia nebbia, assi ardesia 12px, tooltip px-field, nessuna animazione.

STORY: il visitatore capisce i due scenari, inserisce RAL e anni, vede quanta IRPEF paga, quanto diventa il TFR netto in azienda, quanto il capitale netto nel fondo con i suoi contributi, e quanto ci guadagna aderendo.

FIRST VIEWPORT: targhetta "Gennaro"; titolo pixel "Tengo il TFR in azienda o lo verso nel fondo?"; a sinistra sottotitolo attenuato e il racconto dei due scenari in lead; a destra da 1024px "Cosa vuoi vedere?" con quattro risposte ▶, la prima in oro. Sotto 1024px il menu segue il testo.

FORM: dialogo di apertura + strumento a pannelli (modello /alternative); seed: none (pinned) "sulla base di quanto fatto in homepage e nella pagina alternative rifai anche le altre pagine".

Signature interaction: il menu ▶ porta alle sezioni; i campi aggiornano subito grafici, netti e vantaggio. Motion: solo il cursore (100ms).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
