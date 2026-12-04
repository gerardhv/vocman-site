---
key: ai
lang: nl
order: 7
title: Een business glossary waar ook de AI-assistent op leunt
sector: Data en AI
application: Business glossary voor KPI's, datacatalogus en AI-assistent
summary: Een dienstverlener zag dat de interne AI-assistent en de dashboards verschillende antwoorden gaven op dezelfde vraag. De oorzaak lag niet in het model maar in de definities. Een gedeelde business glossary loste dat op.
concepts:
  - label: actieve klant
  - label: klantverloop
    alt: [churn]
  - label: netto-omzet
  - label: orderregel
---

## De situatie

Het bedrijf had een datacatalogus, een set dashboards en sinds kort een AI-assistent die vragen over de cijfers beantwoordt. Op de vraag “hoeveel actieve klanten hebben we?” gaven ze drie verschillende antwoorden. Het taalmodel deed niets fout: het vond drie definities en koos er een.

## Wat ze deden

Het datateam legde de bedrijfsbegrippen en KPI-definities vast in Vocman, met per begrip een eigenaar uit de business. Elke definitie doorloopt het voorstel- en vaststelproces, zodat de AI-assistent alleen vastgestelde betekenissen te zien krijgt.

De datacatalogus haalt de definities op via de API. De AI-assistent krijgt de business glossary als context mee, inclusief synoniemen en de relaties tussen begrippen, zodat *churn* en *klantverloop* als hetzelfde worden herkend.

## Wat het opleverde

De assistent, de dashboards en de catalogus geven nu hetzelfde antwoord, met een verwijzing naar de definitie. Als een definitie verandert, verandert het overal tegelijk, en is terug te zien wanneer en waarom.

## Wat je ervan kunt meenemen

AI maakt onduidelijke definities niet kleiner, maar zichtbaarder. Een gecontroleerde vocabulaire is de goedkoopste manier om antwoorden betrouwbaarder te maken.
