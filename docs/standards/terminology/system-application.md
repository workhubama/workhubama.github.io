# System & Application

Use these terms at different levels of a software environment.

| Term | Meaning | Typical use |
|---|---|---|
| system | System | A broad business or technical system made up of coordinated parts |
| application | Application | A software program or deployable application |
| service | Service | A capability exposed or run independently |
| module | Module | A cohesive functional part of an application |
| component | Component | A reusable or composable software or product element |
| environment | Environment | Development, testing, staging, or production context |
| platform | Platform | An underlying environment or foundation supporting applications |

## Example hierarchy

    system
     ├── application
     │    ├── module
     │    └── module
     └── service

A system does not automatically need a dedicated database table. Create a system entity only when the application needs to manage systems as records—for example, to track ownership, status, environments, or related applications.

Use classification for a classification scheme. Do not use system merely because a classification structure is systematic.
