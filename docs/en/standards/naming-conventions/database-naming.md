# Database Naming

A database name should identify the application, product, or bounded domain it serves.

## Guidelines

- Choose a stable name that will remain meaningful as the application grows.
- Use a consistent naming style within the organization and follow platform constraints.
- Distinguish production, test, and development databases through environment configuration or a clear suffix when separate names are required.
- Avoid embedding temporary release numbers in a long-lived database name.

## Examples

| Context | Example |
|---|---|
| Main application database | AmaDb |
| Next-generation database during migration | AmaDbNext |
| Separate test database | AmaDb_Test |

The examples illustrate a pattern, not a requirement to create a separate database for every environment. Prefer configuration-based environment separation when practical.
