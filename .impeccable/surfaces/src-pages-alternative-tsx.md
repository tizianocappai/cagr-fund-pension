---
version: 1
slug: "src-pages-alternative-tsx"
primary_target: "src/pages/Alternative.tsx"
related_targets: ["src/components/ui/input.tsx","src/components/ui/chart-tooltip.tsx"]
---

# E Tu Fumi? (/alternative)

Scope: `/alternative` (src/pages/Alternative.tsx) plus the shared world primitives it introduces (dialog opener, section menu, pixel field, chart tooltip) that the other calculator pages will reuse. Mode: Operate (with Read passages).
Audience and job: lavoratore senza fondo pensione o che valuta il fai-da-te; deve capire che il fondo ha vantaggi fiscali, conoscere i due ETF, scegliere un profilo, vedere scenari col proprio versamento e capire i BTP.
Constraints: tutto il copy, i dati e i calcoli invariati; disclaimer "non è un consiglio di investimento" visibile; nessuna meccanica di gioco.
Pinned by the user: "Gennaro apre, poi strumento": finestra di dialogo in cima, poi lo strumento in pannelli chiari a pixel. Prima pagina di una serie: le altre seguono dopo l'ok dell'utente.

## Direction contract

THESIS: Gennaro apre la pagina come in homepage: una finestra blu notte con la domanda come titolo, la sua spiegazione, e un menu ▶ di domande che portano alle sezioni. Sotto, lo strumento vive sul cielo in pannelli `carta` a pixel. Rifiuta card arrotondate, pillole di rischio colorate, separatori tra sezioni e riquadri-statistica; dentro le tabelle desktop un filetto `bordo-grigio-azzurro` tra le righe resta per la leggibilità delle righe su più linee.

OWN-WORLD: cielo, finestra notte con cornice a pixel bianca, pannelli carta con contorno inchiostro e angoli a gradino, campi input a pixel. Oro solo su cursore ▶ e profilo scelto. Titoli di sezione Silkscreen 24px; tutto il resto Atkinson con cifre tabulari. Grafici: azzurro, inchiostro, rosso solo per valori negativi/pessimisti, griglia nebbia.

STORY: il visitatore capisce che il fondo conviene quasi sempre, conosce i due ETF, sceglie un profilo con ▶ e vede subito statistiche, rendimenti e scenari col proprio versamento; legge i limiti e i BTP.

FIRST VIEWPORT: targhetta "Gennaro" col logo agganciata al bordo superiore della finestra; titolo pixel "E se facessi da solo con gli ETF?" a tutta larghezza; sotto, da 1024px, due colonne: a sinistra sottotitolo attenuato, i tre paragrafi e l'avviso su un'unica misura di 60ch; a destra "Cosa vuoi vedere?" con cinque risposte ▶ (la prima attiva in oro, suggerimento sotto la domanda) che scorrono alle sezioni, tutte nel primo viewport a 1440x900. Sotto 1024px il menu segue il testo.

FORM: dialogo di apertura + strumento a pannelli; seed: none (pinned) "Gennaro apre, poi strumento".

Signature interaction: il selettore dei profili è un menu ▶ in una finestra scura (radio nativi, frecce per cambiare), il dettaglio si aggiorna accanto in un pannello chiaro. Motion: nessuna oltre al cursore (100ms).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
