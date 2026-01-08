# NeoTip AI (React + Vite)

Questa app è costruita con **React + Vite (TypeScript)**.

## Requisiti
- Node.js 18+ (consigliato 20)

## Avvio in locale
1) Installa le dipendenze:
```bash
npm install
```

2) (Facoltativo) Crea `.env.local` partendo da `.env.example` e inserisci la tua Gemini API key:
```env
VITE_GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

3) Avvia:
```bash
npm run dev
```

> Se non imposti `VITE_GEMINI_API_KEY`, l'app te la chiederà al primo avvio e la salverà in **localStorage** sul dispositivo.

## Deploy su GitHub Pages (consigliato)
Il progetto include già una **GitHub Action** che fa build e pubblica su Pages ad ogni push su `main`.

### Passi
1) Carica (o aggiorna) la repo su GitHub.

2) Vai in **Settings → Pages**
   - **Source:** `GitHub Actions`

3) Fai un push su `main` (o "Re-run" della workflow) e aspetta che la action finisca.

4) Il sito sarà disponibile su:
- `https://<tuo-username>.github.io/<nome-repo>/`

### Nota su API Key
Essendo un'app frontend, qualunque key inserita in build finisce nel bundle del browser.
Per questo, di default l'app può chiederti la key al primo avvio (salvandola solo sul tuo dispositivo).

---

### Script utili
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
