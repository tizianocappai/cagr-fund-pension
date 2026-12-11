---
version: 1
slug: "src-pages-cometaguide-tsx"
primary_target: "src/pages/CometaGuide.tsx"
related_targets: []
---

# Guida Cometa (/cometa-guide)

Scope: `/cometa-guide` (src/pages/CometaGuide.tsx). Mode: Read. Linked from /rendimento-fondo ("Come scarico il file?", "guida passo passo").
Audience and job: iscritto a Fondo Cometa al primo uso; segue cinque passi per esportare il file dei movimenti dal portale, trovare il valore attuale della posizione e tornare al calcolo.
Constraints: testi dei passi e screenshot invariati; nuovi solo titolo-domanda, voci del menu; il passo 4 punta alla pagina Rendimento (oggi dice "pagina Cometa", che non esiste più); il riquadro privacy diventa testo. Le pagine una alla volta dopo l'ok dell'utente.

## Direction contract

THESIS: Gennaro apre spiegando che bastano cinque passi; sotto, sul cielo, i passi in colonna di lettura, ognuno con il numero in pixel, il titolo e il testo, e lo screenshot del portale incorniciato in un pannello carta. Rifiuta cerchi numerati con linea di collegamento, angoli arrotondati, codice monospace, riquadri grigi per la nota privacy.

OWN-WORLD: quello di DESIGN.md: finestra notte con targhetta e menu ▶, numeri dei passi in Silkscreen 24px inchiostro, titoli dei passi Atkinson 700 20px, testo Atkinson 65ch, screenshot in pannello carta a pixel senza raggio, nota finale in ardesia con la frase chiave in grassetto inchiostro, nessuna animazione.

STORY: il visitatore capisce che servono cinque passi, li segue guardando gli screenshot, e torna su Rendimento per caricare il file.

FIRST VIEWPORT: targhetta "Gennaro"; titolo pixel "Come scarico il file da Cometa?"; a sinistra il sottotitolo; a destra da 1024px "Cosa vuoi fare?" con due risposte ▶ (i passi, torna al calcolo). Sotto, l'inizio del passo 1.

FORM: dialogo di apertura + lista di lettura (modello /anni-persi per l'apertura); seed: none (pinned) "sulla base di quanto fatto in homepage e nella pagina alternative rifai anche le altre pagine partendo dalla pagina obiettivo".

Signature interaction: il menu ▶ porta ai passi o al calcolo. Motion: solo il cursore (100ms).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
