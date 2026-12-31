# Naming Conventions

Naming conventions make database structures predictable and easier to understand across projects.

## Default rules

- Use English names for database objects and code-facing identifiers.
- Use lowercase snake_case for database tables and columns.
- Prefer singular nouns for table names, such as member, product, and task.
- Use descriptive names. Avoid unexplained abbreviations.
- Use consistent suffixes and prefixes only when they add meaning.
- Do not reuse the same name for unrelated concepts in the same database.

## Choose the right name

| Object | Naming guidance | Example |
|---|---|---|
| Database | Clear product or domain name | AmaDb |
| Table | Singular entity noun | training_participant |
| Column | Singular attribute name | created_at |
| Relationship table | Name both related concepts | role_permission |
| Boolean column | Prefer is_, has_, or another clear predicate | is_active |

## Detailed standards

- [Database Naming](database-naming.md)
- [Table Naming](table-naming.md)
- [Column Naming](column-naming.md)
- [Relationship Naming](relationship-naming.md)
