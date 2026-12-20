---
title: Mensa API
summary: API pubblica con i menu e gli orari delle mense universitarie di Pisa.
category: Backend
tech: [Node.js, Express, PostgreSQL, Docker]
year: 2025
order: 3
emoji: "🍝"
github: https://github.com/alessandro-rossini/mensa-api
---

### Il problema

I menu delle mense erano pubblicati solo come PDF, scomodi da leggere da telefono.

### La soluzione

Uno script raccoglie i menu ogni giorno e li salva in un database. Un'API REST li restituisce in JSON, pronti da usare in qualsiasi app.

### Architettura

- **Raccolta dati**: job pianificato che legge i PDF ed estrae i piatti.
- **API**: Node.js con Express, documentata con OpenAPI.
- **Database**: PostgreSQL con indici su data e mensa.
- **Deploy**: Docker, con build automatica tramite GitHub Actions.

### Cosa ho imparato

Scrivere SQL ottimizzato e documentare un'API in modo che altri possano usarla senza chiedermi nulla.
