# Landing regalo simulatore di volo

Landing statica pronta da pubblicare su GitHub Pages (o VPS) con confronto tra:
- DastyFlySim Boeing 737-800NG Full Motion (90 minuti)
- Aviomar Boeing 737-800W Statico (60 minuti + buono/cofanetto gadget)

Prezzi volutamente omessi.

## File principali
- `index.html`: landing principale
- `styles.css`: stile pastel + responsive
- `script.js`: dati offerte + rendering dinamico
- `ticket.html`: mini biglietto con QR
- `ticket.css`
- `ticket.js`

## Preview locale
```bash
python3 -m http.server 8080
```
Apri:
- `http://localhost:8080/index.html`
- `http://localhost:8080/ticket.html?url=https://TUO-DOMINIO/index.html`

## Deploy rapido su GitHub Pages
1. Crea un repository GitHub e carica questi file nella root.
2. In GitHub: `Settings` -> `Pages`.
3. Source: `Deploy from a branch`.
4. Branch: `main` (root).
5. Ottieni URL finale tipo `https://utente.github.io/nome-repo/`.

Se il repo non e nella root utente, usa QR su:
`https://utente.github.io/nome-repo/index.html`

## QR per il biglietto
La pagina `ticket.html` genera il QR automaticamente con:
- `?url=` se fornito
- altrimenti prova a puntare a `index.html` nella stessa cartella

Esempio finale:
`https://utente.github.io/nome-repo/ticket.html?url=https%3A%2F%2Futente.github.io%2Fnome-repo%2Findex.html`
