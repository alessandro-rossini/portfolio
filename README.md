# Portfolio di Alessandro Rossini

Sito personale pubblicato su [alessandro-rossini.dev](https://alessandro-rossini.dev): una pagina unica con tab bar che segue lo scroll, animazioni in CSS e una finestra con i dettagli di ogni progetto.

## Tecnologie

- [Astro](https://astro.build): genera HTML statico, quasi zero JavaScript nel browser
- CSS scroll-driven animations per gli elementi che compaiono mentre scorri
- `<dialog>` nativo per i dettagli dei progetti, senza librerie
- GitHub Actions per la pubblicazione su GitHub Pages a ogni push su `main`

## Struttura

```text
src/
├── components/          una sezione per file (Hero, About, Skills, Projects, ...)
├── content/projects/    un file .md per progetto
├── content.config.ts    campi obbligatori di ogni progetto
├── data/site.ts         nome, testi, competenze, percorso, contatti
├── layouts/Layout.astro
├── pages/
│   └── index.astro      la home a pagina unica
└── styles/global.css    colori, stili comuni e animazioni
```

## Aggiungere un progetto

Crea un file in `src/content/projects/`, copia l'intestazione di uno esistente e cambia i campi. Compare da solo nella home, con la sua scheda e la sua finestra di dettaglio.

## Comandi

| Comando           | Cosa fa                                     |
| :---------------- | :------------------------------------------ |
| `npm install`     | Installa le dipendenze                      |
| `npm run dev`     | Avvia il sito in locale su `localhost:4321` |
| `npm run build`   | Crea la versione finale in `./dist/`        |
| `npm run preview` | Mostra in locale la versione finale         |
