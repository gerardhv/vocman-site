---
key: municipality
lang: en
order: 2
title: From ten definitions of “household” to one vocabulary
sector: Public sector
application: Business glossary for a municipal data platform
summary: A mid-sized municipality built a data platform, but dashboards from different departments contradicted each other. A shared vocabulary, with an owner and a legal basis for every concept, made the figures comparable.
concepts:
  - label: household
  - label: resident
  - label: registered resident
    note: listed in the population register
  - label: address
---

## The situation

Social services, taxation, civil affairs and the data team each had their own idea of what a *household* is. For one department it follows from the population register, for another from an application form. On the new data platform these figures ended up side by side, and the council asked which one was right.

## What they did

The data team set up Vocman as the business glossary for the whole platform. Each concept got an owner in the department responsible for it. Using a profile, they added two fields of their own: *legal basis* (with a link to the legislation) and *source register*.

Where departments genuinely mean different things, there are now two concepts with a clear relationship between them, instead of one compromise. Columns in datasets and dashboards point to the concept’s URI, and the vocabulary is published on the municipality’s own subdomain.

## What changed

A dashboard now shows which concept it counts, one click away from the definition. Discussions are about content rather than about who is right. Open data became more useful too, because reusers can look up what a column means.

## What you can take from it

A single source of truth does not mean everyone has to mean the same thing. It means the differences are visible and named.
