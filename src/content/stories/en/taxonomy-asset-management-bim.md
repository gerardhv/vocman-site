---
key: construction
lang: en
order: 3
title: Object types that have the same name in the model, the plan and the sensor
sector: Construction and property
application: Taxonomy for asset management and BIM
summary: A property manager works with contractors, designers and installers who each use their own names. A shared taxonomy of object types connects BIM models, maintenance planning and sensor data.
concepts:
  - label: roof covering
  - label: building services
  - label: ventilation system
    alt: [air handling]
  - label: internal door frame
---

## The situation

In the BIM model it is an *air handling unit*, in the maintenance plan a *ventilation unit* and in the sensor data a supplier code. For a manager of hundreds of buildings, that means manual work for every integration and reports that never quite add up.

## What they did

The manager built a taxonomy of object types in Vocman, from broad (*building services*) to specific (*ventilation system*, *air handling unit*). Synonyms used in practice are recorded as alternative labels, so they stay findable. Mappings record how the object types relate to existing construction classifications.

The asset management system and the BIM environment retrieve the taxonomy through the API. Contractors read the public publication and propose new types when they find something missing.

## What changed

An object now has one type, whether it appears in a model, a work order or a sensor feed. Reports on the state of the portfolio count the same things, and a new contractor no longer has to supply their own code list.

## What you can take from it

Start with the terms that most integrations depend on. A taxonomy doesn’t have to be complete on day one; once the governance process is in place, it grows with practice.
