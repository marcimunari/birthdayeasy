# Compleanni (birthdayeasy)

PWA per ricordare i compleanni. File singolo + service worker, nessun backend.

## Funzioni
- Elenco "Prossimi" con countdown, raggruppamento per mese e statistiche
- Calendario annuale con le torte sui giorni di festa
- Inserimento manuale, modifica, import/export Excel, backup JSON
- Esporta nel calendario (.ics) con avviso annuale alle 9:00
- Notifiche in-app: avviso il giorno prima e la mattina stessa (dove il browser le supporta)
- Installabile su iPhone e Android (Aggiungi a Home)

## File
- `index.html` — l'app
- `sw.js` — service worker (offline + notifiche)
- `manifest.webmanifest` — manifest PWA
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — icone

## Deploy
Carica tutti i file nella root di un sito statico (Netlify, GitHub Pages, ecc.).
Serve HTTPS perché service worker e notifiche funzionino.
