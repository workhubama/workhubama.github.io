# Project Progress Management: A Working Model

This sample page is designed to exercise the documentation site's reading experience with realistic content structures. It introduces a simple working model for making project work, ownership, milestones, and progress information visible.

!!! note "Illustrative model"
    The model on this page is an example for documentation and layout review. It is not a finalized WORKHUBAMA operating policy or application specification.

## 1. Why progress needs a shared structure

Project progress is difficult to understand when tasks, decisions, milestones, and reports are recorded in separate places without consistent relationships. A shared structure makes it easier to answer four practical questions:

- What outcome are we working toward?
- What work must be completed to reach that outcome?
- Who is responsible for each part of the work?
- What evidence supports the reported status?

Progress information should describe the work rather than merely express a general feeling that the project is moving forward. A useful update identifies what changed, what remains, and whether a decision or intervention is needed.

## 2. A simple hierarchy of work

A project can be described through several connected levels. The exact terminology may vary by organization, but each level should have a clear purpose.

| Level | Purpose | Typical owner | Example evidence | Review focus | Update rhythm |
|---|---|---|---|---|---|
| Project | Defines the intended outcome and boundaries | Project lead | Approved project brief | Outcome and scope | At key decisions |
| Milestone | Marks a meaningful point in the plan | Project lead | Acceptance record | Readiness and dependencies | At milestone review |
| Work item | Describes a unit of work to complete | Assigned owner | Completed deliverable | Completion and quality | As work changes |
| Task | Identifies an actionable step | Assignee | Result or work record | Immediate next action | During execution |
| Progress update | Records a change in status | Assignee or lead | Dated update | Variance and blockers | At agreed intervals |

The hierarchy is useful only when relationships remain clear. A task should contribute to a work item, a work item should support a milestone or project outcome, and a progress update should refer to the work it describes.

### 2.1 Keep status and evidence together

A status label is a summary, not proof of completion. For example, marking a work item as complete should be accompanied by a result that can be reviewed.

!!! tip "Practical principle"
    Record the status, the supporting evidence, and the next action together. This reduces the need to reconstruct context during a review.

## 3. A typical progress workflow

The following flow illustrates a basic cycle from planning through review. Actual workflows should be adapted to the project's governance and delivery method.

```mermaid
flowchart TD
    A[Define outcome] --> B[Break down the work]
    B --> C[Assign ownership]
    C --> D[Execute tasks]
    D --> E[Record progress and evidence]
    E --> F{Review result}
    F -->|On track| G[Continue planned work]
    F -->|Needs attention| H[Agree corrective action]
    H --> D
    G --> I[Confirm milestone]
    I --> J[Update project outlook]
```

### 3.1 Workflow checkpoints

1. **Define** the intended outcome and the boundaries of the work.
2. **Organize** the work into milestones, work items, and actionable tasks.
3. **Assign** a responsible owner for each item.
4. **Execute** the work and record meaningful changes.
5. **Review** results, evidence, dependencies, and exceptions.
6. **Adjust** the plan when the review identifies a meaningful variance.

A review should lead to a decision, an agreed action, or an explicit confirmation that the current plan remains appropriate. A meeting that only repeats status labels adds little value.

## 4. Responsibilities and collaboration

Clear responsibility does not mean that one person performs every activity. It means that participants understand who prepares information, who reviews it, and who makes decisions.

| Activity | Responsible person | Reviewer | Decision authority | Expected record |
|---|---|---|---|---|
| Define project outcome | Project lead | Sponsor | Sponsor | Project brief |
| Prepare work breakdown | Work owner | Project lead | Project lead | Work breakdown |
| Execute task | Assignee | Work owner | Work owner | Task result |
| Report progress | Assignee | Work owner | Project lead for escalation | Progress update |
| Resolve major variance | Work owner | Project lead | Designated authority | Decision and action record |

These roles are illustrative. A small project may combine several roles in one person, while a larger project may distribute them across a team.

## 5. Recording a useful progress update

A concise progress update should make the current situation understandable to someone who was not present during the work.

A practical record can include:

- **Work reference:** the project, milestone, work item, or task being updated.
- **Status:** the current state using the project's agreed status vocabulary.
- **Change since the last update:** what was completed or materially changed.
- **Evidence:** a link, deliverable, test result, or other reviewable record.
- **Blocker or variance:** what is preventing the expected progress, if anything.
- **Next action:** the next concrete step and its owner.
- **Updated at:** the date and time of the record.

Example:

> **Work item:** Prepare the first review package  
> **Status:** In progress  
> **Change:** The outline and supporting references have been assembled.  
> **Evidence:** Draft review package  
> **Blocker:** One source document is still awaiting confirmation.  
> **Next action:** The work owner will request confirmation and update the package.

The example is intentionally brief. The goal is not to produce a long narrative for every update, but to preserve enough context to support coordination and decisions.

## 6. Example: representing a work item

The following YAML fragment is a documentation example. It is not an application API contract or a required data schema.

```yaml
work_item:
  title: Prepare the first review package
  owner: project-team
  status: in_progress
  milestone: initial-review
  evidence:
    - draft-review-package
  next_action:
    description: Confirm the outstanding source document
    owner: project-team
```

When designing a real system, define identifiers, status transitions, audit history, permissions, and validation rules separately. A display example should not be mistaken for a complete database design.

## 7. Reviewing progress over time

A single update describes a point in time. A sequence of updates helps explain how the work changed and whether the project outlook is improving or deteriorating.

During a review, consider:

- Whether completed work has verifiable evidence.
- Whether planned work still supports the intended outcome.
- Whether dependencies have changed.
- Whether the next actions have named owners.
- Whether a decision is overdue.
- Whether the current forecast is still credible.

Avoid treating the number of completed tasks as a complete measure of project health. Task counts can be useful, but they do not automatically reflect importance, complexity, quality, or unresolved risk.

## 8. Long-document reading check

This section intentionally adds more continuous prose so the page can be reviewed at normal reading length. A well-structured document should remain comfortable to read when it contains several sections, examples, tables, and diagrams.

Readers should be able to scan the heading hierarchy, use the table of contents to move between sections, and return to the surrounding explanation without losing their place. Paragraph width, line length, heading spacing, and the behavior of the side navigation all contribute to that experience.

On narrower screens, wide tables and diagrams should remain accessible without forcing the entire page layout to overflow horizontally. Code examples should preserve their formatting while still allowing readers to inspect long lines. Images, when added to real articles, should scale within the content column and retain useful alternative text.

## 9. Review checklist

Use this checklist when reviewing a progress record or a recurring project review.

- [ ] The intended outcome is still clear.
- [ ] Work items are connected to the relevant milestone or outcome.
- [ ] Each active item has an accountable owner.
- [ ] Status changes are supported by evidence.
- [ ] Blockers and dependencies are visible.
- [ ] Next actions have owners.
- [ ] Decisions and changes are recorded.
- [ ] The project outlook reflects the latest available information.

## 10. Summary

A shared progress structure connects outcomes, milestones, work items, ownership, evidence, and decisions. The structure should be detailed enough to support reliable coordination, but simple enough that participants can keep it current.

The purpose of progress management is not to create more reporting. It is to make the state of the work understandable so that people can make timely, informed decisions.
