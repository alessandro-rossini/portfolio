---
title: StudyBuddy
summary: App per pianificare gli esami e dividere lo studio in sessioni, con promemoria e statistiche.
category: Mobile
tech: [React Native, TypeScript, Node.js, PostgreSQL]
year: 2026
order: 1
emoji: "📚"
github: https://github.com/alessandro-rossini/studybuddy
---

### Il problema

Durante la sessione avevo gli esami sparsi tra calendario, note e fogli di carta, e non capivo mai se ero in tempo con il programma.

### La soluzione

Un'app in cui inserisci gli esami con la data e gli argomenti. L'app divide il lavoro in sessioni giornaliere, manda un promemoria e mostra quanto manca a ogni esame.

### Architettura

- **App**: React Native con TypeScript, funziona su Android e iOS con lo stesso codice.
- **Backend**: API REST in Node.js con Express, autenticazione con token JWT.
- **Database**: PostgreSQL, con tabelle per utenti, esami, argomenti e sessioni.
- **Deploy**: container Docker su un servizio cloud gratuito.

### Cosa ho imparato

Progettare prima lo schema del database mi ha fatto risparmiare molte modifiche dopo. Ho anche capito quanto conta gestire bene l'app quando la connessione manca.
