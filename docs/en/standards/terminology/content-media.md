# Content & Media

Distinguish the meaning of content from the documents, sessions, and media assets used to record or deliver it. These concepts may be connected, but they are not interchangeable.

| Term | Meaning | Typical use |
|---|---|---|
| content | Content or subject matter | The informational or knowledge-based meaning being communicated |
| document | Document | A structured record or presentation of content |
| live_session | Live session | A real-time activity or event in which content is delivered |
| media | Media | A medium or asset used to represent or deliver content |
| content_relationship | Content relationship | A connection between content items or between content and related objects |

## Conceptual distinctions

- **Content** focuses on the information or knowledge being communicated.
- **Document** focuses on a recorded form in which content is organized.
- **Live Session** represents the activity and unit of real-time delivery.
- **Media** represents assets such as audio, video, and images that express or deliver content.
- **Content Relationship** represents associations between content items or between content and other objects.

## Modeling considerations

One content item may be represented by multiple documents and media assets. A live session may also cover multiple content items. Therefore, do not automatically combine content identity with its document, media, or delivery channel.

In an actual database, decide whether each concept needs an independent identity, lifecycle, permissions, or relationships before separating it into a table.
