# Column Naming

Column names should describe the value stored in the column, not merely its display label.

## Guidelines

- Use lowercase snake_case.
- Use clear nouns for values and predicates for Boolean values.
- Use _id for identifiers and foreign keys, such as member_id.
- Use _at for timestamps and _date for date-only values.
- Use _count for counts and _amount for monetary or measured amounts where the unit is clear.
- Avoid ambiguous names such as value, flag, or type unless their meaning is obvious from the table.

## Common descriptive columns

| Column | Meaning |
|---|---|
| name | Display or common name within the table's context |
| code | Stable business or system code |
| description | Primary explanation of the record |
| remark | Supplementary note or exception |
| note | Free-form working note |
| is_active | Whether the record is active |
| display_order | Intended presentation order |
| created_at | Creation timestamp |
| created_by | Creating member or actor identifier |
| updated_at | Last update timestamp |
| updated_by | Last updating member or actor identifier |

Use description for what the record is or does. Use remark for additional context that does not belong in the primary description. Use comment for user-submitted discussion or feedback.
