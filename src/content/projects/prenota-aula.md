---
title: Prenota Aula
summary: Architettura serverless per prenotare le aule studio, progettata per reggere i picchi in sessione.
category: Cloud
tech: [AWS Lambda, API Gateway, DynamoDB, Terraform]
year: 2026
order: 4
emoji: "☁️"
github: https://github.com/alessandro-rossini/prenota-aula
---

### Il problema

Le aule studio si riempiono in sessione e non c'è modo di sapere prima se c'è posto.

### La soluzione

Un sistema di prenotazione dei posti a fasce orarie. È soprattutto un esercizio di progettazione: come costruire un servizio che costa quasi zero quando è fermo e regge molti utenti nei giorni di picco.

### Architettura

- **API**: AWS API Gateway con funzioni Lambda in Node.js.
- **Database**: DynamoDB, con un modello dati pensato per le query per aula e per giorno.
- **Infrastruttura come codice**: tutto descritto con Terraform, ricreabile con un comando.
- **Notifiche**: email di conferma tramite un servizio di code.

### Cosa ho imparato

Ragionare su costi, scalabilità e compromessi prima di scrivere codice: è la parte del lavoro che mi piace di più.
