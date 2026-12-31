# Relationship Naming

Relationship names should make the participating entities and the nature of the relationship clear.

## Guidelines

- Use foreign-key columns named after the referenced entity: department_id, product_id.
- For many-to-many relationships, use a junction table named from both entities: member_role, role_permission.
- Add a domain prefix when the same relationship name could exist in different contexts: project_member, training_participant.
- Use relationship names for relationships, not for the entities themselves.
- Add role or sequence attributes when one entity can relate to another more than once in different capacities.

## Examples

| Relationship | Suggested table |
|---|---|
| Member ↔ Role | member_role |
| Role ↔ Permission | role_permission |
| Project ↔ Member | project_member |
| Training ↔ Participant | training_participant |
| Product ↔ Component Product | product_component |

A relationship table may also contain attributes such as assigned_at, started_at, ended_at, quantity, or display_order when those values describe the relationship itself.
