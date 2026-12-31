# Organization & People

Choose a people-related term according to the person's identity and relationship to the system. These terms are not interchangeable.

| Term | Meaning | Typical use |
|---|---|---|
| person | A human individual | A general person record independent of membership in a service or organization |
| member | A member | A person who belongs to a service, organization, or community |
| participant | A participant | A person taking part in a program, project, or activity |
| attendee | An attendee | A person recorded as attending an event, meeting, or session |
| staff | Staff or employees | Employees considered collectively |
| personnel | Personnel or workforce | Workforce administration and human-resources context |
| organization | Organization | Company, institution, or organizational boundary |
| division | Division or business unit | Higher-level organizational unit |
| department | Department | Formal department |
| team | Team | Established team |
| work_group | Work group | Functional work unit; use this instead of part when part means a product component |

## Person, member, and participant

- Use `person` when the record represents an individual and membership is not the defining concept.
- Use `member` when belonging to a service or organization is meaningful and has its own lifecycle.
- Use `participant` when participation in a particular program or activity is the defining relationship.
- Use `attendee` for event attendance, especially when attendance is recorded separately from registration.

A participant does not have to be a member, and a member does not automatically participate in every program. Do not make these terms synonyms merely to reuse a table.

## Context-specific relationship tables

Use a contextual name when a person's relationship is tied to a specific domain:

| Table | Meaning |
|---|---|
| `project_member` | A member participating in a project |
| `training_participant` | A person participating in a training program |
| `event_attendee` | A person attending an event |
| `member_role` | A role assigned to a member |

Choose the base entity first, then name the relationship according to what each row represents.
