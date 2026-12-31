# Data Modeling

Data modeling turns business concepts into entities, attributes, and relationships that can be stored and maintained consistently.

## Modeling guides

- [Entity Design](entity-design.md)
- [Relationship Design](relationship-design.md)
- [Reference Data Design](reference-data-design.md)

## Core principles

- Model business concepts, not screens or temporary workflows.
- Give each table a clear row-level meaning.
- Separate entities when they have different lifecycles or business rules.
- Keep relationships explicit.
- Avoid splitting tables solely because two records have different labels.
- Avoid combining concepts merely because they share some attributes.

A good model should explain what the data means, how it changes, and how it relates to other data.
