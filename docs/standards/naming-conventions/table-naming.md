# Table Naming

A table name should identify the entity or relationship represented by its rows.

## Guidelines

- Prefer singular nouns: member, not members.
- Use a domain prefix when it clarifies ownership or context: training_participant, project_team.
- Use a junction-table name that identifies both sides of a many-to-many relationship: role_permission.
- Do not use a generic name such as data, info, or list when a domain term is available.
- Avoid using one word for two unrelated concepts. For example, reserve part for a product component if that term is used in the same database; use work_group for an organizational work unit.

## Examples

| Concept | Preferred name | Notes |
|---|---|---|
| Training participant | training_participant | Participant in a training program |
| Project team | project_team | Team formed for a project |
| Product component | part | Physical or logical component |
| Organizational work unit | work_group | Avoids collision with product part |
| Task assignment | task_assignment | Assignment of a task to a person or team |

A table name should describe what each row represents. If a table mixes multiple concepts, revisit the data model before trying to solve the ambiguity with a longer name.
