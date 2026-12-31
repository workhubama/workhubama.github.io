# Relationship Design

A relationship describes how entities are connected and may have its own attributes.

## Common relationship types

| Type | Meaning | Example |
|---|---|---|
| One-to-one | One record relates to one record | Member and member profile |
| One-to-many | One parent relates to many children | Department and members |
| Many-to-many | Many records on each side can relate | Members and roles |

## Relationship tables

Use a junction table for many-to-many relationships. Give it a name that identifies both entities, such as member_role or role_permission.

When the relationship has its own attributes, store them on the relationship table. Examples include:

- assigned_at and ended_at for assignments;
- quantity for product composition;
- joined_at for group membership;
- display_order for ordered components.

## Composition is not the same as a sales bundle

A product's bill of materials describes what is used to manufacture or assemble it. A sales bundle describes what a customer receives in a particular offer. Model these separately when their rules or lifecycles differ.
