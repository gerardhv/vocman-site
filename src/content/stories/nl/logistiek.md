---
key: logistics
lang: nl
order: 3
title: Afspraken in een data space die machines ook begrijpen
sector: Logistiek
application: Gedeelde semantiek in een data space
summary: Verladers, vervoerders en terminals in een logistieke data space wisselen gebeurtenissen uit. Door de begrippen centraal vast te leggen en te koppelen aan internationale standaarden, kost een nieuwe aansluiting geen vertaaltabel meer.
concepts:
  - label: zending
    alt: [shipment]
  - label: aankomst terminal
    alt: [gate-in]
  - label: verwachte aankomsttijd
    alt: [ETA]
  - label: laadeenheid
---

## De situatie

In een logistieke keten betekent *aankomst* voor de terminal iets anders dan voor de vervoerder of de verlader. Dat lijkt een detail, tot een planning op het verkeerde moment wordt bijgewerkt. Elke nieuwe partij in de data space onderhandelde opnieuw over de betekenis van berichten en bouwde een eigen vertaaltabel.

## Wat ze deden

De beheerorganisatie van de data space legde de gedeelde begrippen vast in Vocman. Bij elk begrip staat hoe het zich verhoudt tot termen uit internationale standaarden, met SKOS-mappings als *exactMatch* en *closeMatch*. Deelnemers kunnen wijzigingen voorstellen; een werkgroep beoordeelt ze.

De URI’s uit het begrippenkader worden gebruikt in de berichtspecificaties en in de afspraken over gegevensdeling. Een nieuwe deelnemer leest de gepubliceerde versie in via de API of als JSON-LD.

## Wat het opleverde

Aansluiten gaat sneller, omdat de betekenis niet meer per verbinding hoeft te worden uitgezocht. Bij een verschil van inzicht is er een vaste route om het op te lossen, en een geschiedenis om op terug te vallen.

## Wat je ervan kunt meenemen

In een data space is het begrippenkader net zo belangrijk als de technische standaard. Behandel het ook zo: met versies, een beheerproces en een vaste plek waar iedereen het kan vinden.
