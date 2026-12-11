# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Lavoratori dipendenti italiani iscritti a un fondo pensione complementare (spesso negoziale, attivato tramite l'azienda), con poca dimestichezza finanziaria. Sanno di avere un fondo ma non sanno quanto rende davvero, quanto costa, né se conviene rispetto al TFR in azienda. Arrivano spesso da smartphone, anche da link condivisi.

## Product Purpose

Gennaro ("il detective del tuo fondo pensione") dà chiarezza sul fondo pensione con numeri veri, senza consulenza finanziaria. Il cuore è il calcolo del rendimento annuo reale (XIRR) a partire dal file di movimenti esportato dal portale del fondo; attorno ci sono strumenti educativi per decidere meglio. Successo: l'utente capisce quanto ha reso il suo fondo, quanto ha versato e pagato in commissioni, e cosa può aspettarsi in futuro.

## Positioning

- **Numeri veri dai tuoi dati:** il rendimento è calcolato sui movimenti reali dell'utente, non sui rendimenti dichiarati dal fondo.
- **Privacy totale:** file e calcoli restano nel browser; nessun dato viene trasmesso a un server.
- **Indipendente e gratuito:** nessun legame con fondi o intermediari, nessuna consulenza; sostenuto da donazioni (Buy Me a Coffee).
- **Tono umano e ironico:** il personaggio Gennaro e titoli come "E Tu Fumi?" fanno parte dell'identità.

## Operating Context

L'utente esporta l'elenco movimenti (`.xls`/`.xlsx`) dal portale del proprio fondo, lo carica, inserisce il valore attuale della posizione e legge i risultati. Per Cometa esiste una guida passo-passo all'esportazione (`/cometa-guide`). Il file caricato può essere salvato in IndexedDB per le visite successive.

## Capabilities and Constraints

- Strumenti: Rendimento fondo (XIRR, versamenti, commissioni, proiezione), FP vs TFR (tassazione IRPEF 2026, tassazione separata TFR, aliquota agevolata 15%→9%), Anni persi, Come dovrei fare? (capitale obiettivo), Devo rischiare? (comparti + Monte Carlo), E Tu Fumi? (alternativa con due ETF).
- Fondi supportati oggi: Cometa, Fonte, Amundi SecondaPensione. L'elenco crescerà: il prodotto deve scalare a molti provider.
- Tutto client-side (React SPA su Vercel); analytics solo con consenso cookie.
- Solo italiano; nessuna internazionalizzazione prevista.
- I risultati sono indicativi; il sito non offre consulenza finanziaria e lo dichiara.

## Brand Commitments

- Nome e personaggio: Gennaro, il detective del tuo fondo pensione. Logo: `public/gennaro-logo.png`.
- Voce: diretta, colloquiale, ironica, mai gergale; "strumenti semplici, numeri veri, solo chiarezza".

## Evidence on Hand

- Screenshot della guida Cometa: `public/cometa-guide-step-*.png`; immagine social: `public/preview.png`.
- Nessuna testimonianza, numero di utenti, recensione o copertura stampa: non vanno inventati.

## Product Principles

1. I numeri dell'utente prima delle promesse del fondo.
2. Privacy come garanzia, non come opzione: nulla lascia il browser.
3. Chiarezza per chi non è esperto: ogni concetto spiegato in parole semplici.
4. Indipendenza dichiarata: informare, mai consigliare né vendere.
5. Leggerezza nel tono, rigore nei calcoli.

## Accessibility & Inclusion

WCAG 2.1 AA è un requisito. Esperienza mobile di prima classe.
