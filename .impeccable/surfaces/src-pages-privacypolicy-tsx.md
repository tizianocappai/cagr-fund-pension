---
version: 1
slug: "src-pages-privacypolicy-tsx"
primary_target: "src/pages/PrivacyPolicy.tsx"
related_targets: []
---

# Privacy (/privacy)

Scope: `/privacy` (src/pages/PrivacyPolicy.tsx). Mode: Read. Linked from footer and cookie banner.
Audience and job: chi vuole sapere che dati tratta il sito; legge titolare, dati trattati (Vercel Analytics, Buy Me a Coffee, dati locali), diritti GDPR e contatti.
Constraints: testo legale invariato; nuovi solo titolo-domanda "Che fine fanno i miei dati?" (con "Privacy Policy" e la data come sottotitolo) e voci del menu; gli alert diventano testo; le chiavi localStorage perdono il codice monospace. Ultima pagina della serie.

## Direction contract

THESIS: Gennaro apre con la promessa (nessun dato finanziario esce dal browser); sotto, sul cielo, una colonna di lettura con titolo, sezioni Silkscreen e testo Atkinson a 65ch. Rifiuta alert colorati, separatori tra sezioni, riquadri attorno ai trattamenti, codice monospace.

OWN-WORLD: quello di DESIGN.md: finestra notte con targhetta e menu ▶, SectionTitle Silkscreen 24px, sottotitoli Atkinson 700 20px per i trattamenti, testo inchiostro, basi giuridiche in ardesia, elenchi con punto a pixel, link azzurri, nessuna animazione.

STORY: il visitatore legge la promessa, trova cosa viene raccolto e perché, i suoi diritti e a chi scrivere.

FIRST VIEWPORT: targhetta "Gennaro"; titolo pixel "Che fine fanno i miei dati?"; sottotitolo "Privacy Policy — Ultimo aggiornamento: marzo 2026"; la promessa in lead; a destra da 1024px "Cosa vuoi sapere?" con tre risposte ▶.

FORM: dialogo di apertura + colonna di lettura (modello /cometa-guide); seed: none (pinned) "sulla base di quanto fatto in homepage e nella pagina alternative rifai anche le altre pagine partendo dalla pagina obiettivo".

Signature interaction: il menu ▶ porta alle sezioni. Motion: solo il cursore (100ms).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
