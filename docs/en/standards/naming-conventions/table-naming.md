# Table Naming

A table name should identify the entity or relationship represented by its rows.

## Guidelines

- Prefer singular nouns: `member`, not `members`.
- Use lower snake case: `training_participant`.
- Use a domain prefix when it clarifies ownership or context: `project_member`, `event_attendee`.
- Use a junction-table name that identifies both sides of a many-to-many relationship: `role_permission`.
- Do not use generic names such as `data`, `info`, or `list` when a domain term is available.
- Avoid using one word for unrelated concepts. If `part` means a product component, use `work_group` for an organizational work unit.
- Name the table for the meaning of one row, not for a screen, report, or temporary workflow.


!!! info "Why Use Singular Table Names?"

    A table represents an entity type, not a collection of records. Even though a table contains multiple rows, each row represents one instance of the entity, so a singular name is preferred.

    This convention also keeps database naming natural and consistent with application code. In programming, plural names such as `members` are commonly used to represent collections of entities, while singular names such as `member` represent individual entities.

    For example:
    - Database table: `member`
    - Single entity: `member`
    - Collection: `members`

## Examples

| Concept | Preferred name | Notes |
|---|---|---|
| General individual | `person` | Person identity independent of membership |
| Service or organization member | `member` | Membership has meaning in the domain |
| Training participant | `training_participant` | Participation in a training program |
| Project member | `project_member` | Project-specific membership |
| Event attendee | `event_attendee` | Recorded attendance |
| Product component | `part` | Component of a product |
| Organizational work unit | `work_group` | Avoids collision with product `part` |
| Role assigned to a member | `member_role` | Member-to-role relationship |
| Role-to-permission mapping | `role_permission` | Many-to-many authorization mapping |
| Task assignment | `task_assignment` | Assignment of work to a person or team |

A table name should describe what each row represents. If a table mixes multiple concepts, revisit the data model instead of trying to solve the ambiguity with a longer name.
