---
title: Spesa Insieme
summary: Lista della spesa condivisa in tempo reale per chi vive con coinquilini.
category: Mobile
tech: [Kotlin, Jetpack Compose, Firebase]
year: 2025
order: 2
emoji: "🛒"
github: https://github.com/alessandro-rossini/spesa-insieme
---

### Il problema

In casa con i coinquilini compravamo due volte le stesse cose e dimenticavamo quelle importanti.

### La soluzione

Un'app Android dove ogni casa ha una lista condivisa. Quando qualcuno aggiunge o spunta un prodotto, gli altri lo vedono subito.

### Architettura

- **App**: Kotlin e Jetpack Compose, con architettura MVVM.
- **Dati**: Firebase Firestore per la sincronizzazione in tempo reale e Firebase Auth per l'accesso.
- **Offline**: la lista resta consultabile anche senza rete e si sincronizza appena torna.

### Cosa ho imparato

È nato come progetto d'esame di Sviluppo di applicazioni mobili. Mi ha insegnato a separare interfaccia e logica, e a pensare ai conflitti quando due persone modificano la stessa cosa.
