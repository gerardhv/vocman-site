---
key: ai
lang: en
order: 7
title: A business glossary your AI assistant can rely on
sector: Data and AI
application: Business glossary for KPIs, data catalogue and AI assistant
summary: A service company noticed that its internal AI assistant and its dashboards gave different answers to the same question. The cause was not the model but the definitions. A shared business glossary fixed it.
concepts:
  - label: active customer
  - label: churn
    alt: [customer attrition]
  - label: net revenue
  - label: order line
---

## The situation

The company had a data catalogue, a set of dashboards and, recently, an AI assistant that answers questions about the numbers. Asked “how many active customers do we have?”, they gave three different answers. The language model did nothing wrong: it found three definitions and picked one.

## What they did

The data team captured the business terms and KPI definitions in Vocman, each with an owner from the business. Every definition goes through the propose-and-approve process, so the AI assistant only sees approved meanings.

The data catalogue retrieves the definitions through the API. The AI assistant receives the vocabulary as context, including synonyms and the relations between concepts, so *churn* and *customer attrition* are recognised as the same thing.

## What changed

The assistant, the dashboards and the catalogue now give the same answer, with a link to the definition. When a definition changes, it changes everywhere at once, and you can see when and why.

## What you can take from it

AI doesn’t make unclear definitions smaller, it makes them more visible. A controlled vocabulary is the cheapest way to make answers more reliable.
