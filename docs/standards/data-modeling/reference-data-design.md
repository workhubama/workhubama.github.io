# Reference Data Design

Reference data contains controlled values used consistently by other records. Examples include statuses, types, categories, and permission codes.

## Guidelines

- Use reference tables when values need descriptions, ordering, activation, localization, or administration.
- Use a constrained code or database constraint for small, stable value sets when a separate table would add unnecessary complexity.
- Keep codes stable; display names may change.
- Do not use one generic lookup table for unrelated domains unless its design clearly preserves domain boundaries.
- Define whether a value can be retired, renamed, or deleted.

## Examples

| Reference data | Possible table |
|---|---|
| Product types | product_type |
| Task statuses | task_status |
| Permissions | permission |
| Roles | role |
| Product categories | category plus classification, when multiple schemes exist |

## Type, category, and status

These concepts are not interchangeable:

- **Type** describes what kind of entity something is.
- **Category** places an entity in a classification scheme.
- **Status** describes its current state in a lifecycle.

Choose the simplest design that supports the expected changes and queries.
