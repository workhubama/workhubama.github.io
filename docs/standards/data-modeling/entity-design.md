# Entity Design

An entity represents a distinct concept that the application needs to identify and manage.

## When to create a separate entity

Consider a separate table when the concept:

- has its own identity or lifecycle;
- has attributes or business rules not shared by the related entity;
- can exist independently;
- participates in relationships that need to be tracked;
- needs independent permissions, history, or ownership.

Do not create separate tables just because two records have different display labels. For example, a finished product and a part may both be represented by product with a product type when they share identity and lifecycle rules.

## Example

| Entity | Possible table | Purpose |
|---|---|---|
| Product | product | Shared product identity |
| Product type | product_type | Controlled product kinds |
| Sales listing | product_listing | Sales-specific information, when separate |
| Member | member | Person registered in the system |
| Task | task | Unit of work |

Choose table boundaries based on business behavior, not on naming preference alone.
