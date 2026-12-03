---
key: construction
lang: nl
order: 4
title: Objecttypen die in het model, de planning en de sensor hetzelfde heten
sector: Bouw en vastgoed
application: Taxonomie voor assetmanagement en BIM
summary: Een vastgoedbeheerder werkt met aannemers, ontwerpers en installateurs die elk hun eigen namen gebruiken. Een gedeelde taxonomie van objecttypen verbindt BIM-modellen, onderhoudsplanning en meetgegevens.
concepts:
  - label: dakbedekking
  - label: technische installatie
  - label: ventilatiesysteem
    alt: [luchtbehandeling]
  - label: binnenkozijn
---

## De situatie

In het BIM-model heet het een *luchtbehandelingskast*, in de onderhoudsplanning *ventilatie-unit* en in de sensordata een code van de leverancier. Voor een beheerder van honderden gebouwen betekent dat handwerk bij elke koppeling en rapportages die nooit helemaal sluiten.

## Wat ze deden

De beheerder bouwde in Vocman een taxonomie van objecttypen, van grof (*technische installatie*) naar fijn (*ventilatiesysteem*, *luchtbehandelingskast*). Synoniemen uit de praktijk staan als alternatieve term bij het begrip, zodat ze vindbaar blijven. Via mappings is vastgelegd hoe de objecttypen aansluiten op bestaande classificaties uit de bouw.

Het assetmanagementsysteem en de BIM-omgeving halen de taxonomie op via de API. Aannemers lezen mee in de openbare publicatie en stellen nieuwe typen voor wanneer ze iets tegenkomen dat ontbreekt.

## Wat het opleverde

Een object heeft nu één type, of het nu in een model, een werkorder of een meetreeks voorkomt. Rapportages over de staat van het vastgoed tellen dezelfde dingen, en een nieuwe aannemer hoeft geen eigen codelijst meer te leveren.

## Wat je ervan kunt meenemen

Begin bij de begrippen waar de meeste koppelingen op leunen. Een taxonomie hoeft niet in één keer af te zijn; als het beheerproces staat, groeit hij mee met de praktijk.
