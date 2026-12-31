# Classification & Grouping

The key distinction is:

- **Category** answers: “What kind is this?”
- **Group** answers: “What items are being gathered together?”

| Term | Meaning | Typical use |
|---|---|---|
| type | Type | A kind or form that describes what an entity is |
| classification | Classification scheme | The overall rules or structure used to classify things |
| category | Category | A node or value within a classification scheme |
| category_group | Category group | A collection of categories, when the business needs one |
| group | Group | A set of entities gathered for a purpose or shared attribute |
| collection | Collection | A curated set of items, often for presentation or selection |

## Example

A product classification scheme may contain categories such as Electronics, Computers, and Accessories. A product group may instead gather several products for a promotion, project, or operational purpose.

## Naming guidance

- Use classification for the scheme or framework, not for an individual category.
- Use category for a specific classification node.
- Use group when membership in a set is the main concept.
- Use type when describing an entity's type, not as a generic replacement for category.

A hierarchical category tree can be represented by a self-referencing category table with parent_category_id. A separate classification table is useful when multiple independent classification schemes exist.
