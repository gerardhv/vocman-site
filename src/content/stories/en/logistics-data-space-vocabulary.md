---
key: logistics
lang: en
order: 6
title: Data space agreements that machines understand too
sector: Logistics
application: Shared semantics in a data space
summary: Shippers, carriers and terminals in a logistics data space exchange events. By defining the terms centrally and mapping them to international standards, onboarding a new participant no longer needs a translation table.
concepts:
  - label: shipment
    alt: [consignment]
  - label: terminal arrival
    alt: [gate-in]
  - label: estimated time of arrival
    alt: [ETA]
  - label: load unit
---

## The situation

In a supply chain, *arrival* means one thing to the terminal and another to the carrier or the shipper. It seems like a detail, until a schedule updates at the wrong moment. Every new party in the data space renegotiated the meaning of messages and built its own translation table.

## What they did

The data space’s governance body defined the shared terms in Vocman. Each concept records how it relates to terms in international standards, using SKOS mappings such as *exactMatch* and *closeMatch*. Participants can propose changes; a working group reviews them.

The URIs from the vocabulary are used in message specifications and in the data sharing agreements. A new participant loads the published version through the API or as JSON-LD.

## What changed

Onboarding is faster, because meaning no longer has to be worked out per connection. When parties disagree, there is a fixed route to resolve it, and a history to fall back on.

## What you can take from it

In a data space, the vocabulary matters as much as the technical standard. Treat it that way: with versions, a governance process and one place where everyone can find it.
