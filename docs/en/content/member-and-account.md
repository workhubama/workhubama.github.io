# Understanding Member and Account

A database table name should communicate what the system is responsible for managing. Choosing a name is therefore not a cosmetic task: it is part of defining the concepts in the business model.

The distinction between `Member` and `Account` becomes clearer when we begin with real operating situations rather than with table definitions.

## 1. Start with the business situation

Consider a corporate training provider. A company contracts with the provider to train a group of its employees. A manager or team leader may negotiate and sign the agreement on behalf of the company, but that representative is not necessarily one of the people receiving the training. The representative completes the registration or contracting work and returns to their company.

The employees are the actual participants in the training service.

The provider may receive a group of 30 new employees, for example. Their training is not necessarily identical in practice:

- Some may continue training without interruption.
- Some may be temporarily assigned to urgent work at their company.
- When the urgent work is finished, those employees return to the training center and resume their existing training.
- Their interruption does not mean that they have permanently withdrawn or that their previous training history should be discarded.

The same business may later request training for employees preparing for promotion, employees assigned to overseas offices, or people with other development needs. The business purpose can vary; the need to manage each participant individually remains.

A sustainable corporate training service cannot treat the entire group as one undifferentiated record. It must preserve the corporate relationship while managing each trainee's own participation and history.

## 2. Why a group, department, or team is not the answer

It may be tempting to represent the trainees as a department, team, or group. But those terms describe organizational structures or ways of grouping people.

The corporate customer is not a department of the training provider. Nor does the provider necessarily need to recreate the customer's internal organization just to manage the people attending a training program.

The actual question is simpler:

> How can we individually manage the trainees associated with a corporate customer?

The proposed answer is:

> Use an `Account` table.

In this model, the corporate customer relationship is represented at the `Member` level, while each individual trainee is managed through an `Account`.

```mermaid
flowchart TB
    M["Member<br/>Corporate customer relationship"]
    A1["Account<br/>Trainee 01"]
    A2["Account<br/>Trainee 02"]
    A3["Account<br/>Trainee 03"]
    AN["Account<br/>Additional trainees"]
    M --> A1
    M --> A2
    M --> A3
    M --> AN
```

The manager who signs the contract is a representative of the corporate customer. That person should not be confused with the trainees whose participation the provider must manage.

## 3. Account is not a department, a team, or a login credential

The word *Account* can have different meanings in different systems. It is often used for a login or authentication account, but that is not the meaning being explored here.

In this design discussion, an Account is an independently manageable unit associated with a larger entity. It enables the system to manage an individual's activities, status, and history without treating that unit as an organizational department or team.

The individual person and the Account concept should also not be casually treated as identical. The Account is the system's management unit through which the person's relevant participation and activity records can be organized and connected.

This distinction matters because the system needs to manage more than a name on a list. It needs to preserve a coherent history while the person's activities and circumstances change.

## 4. An Account supports interruption and resumption

A trainee may begin a program, pause participation because the company urgently needs their help, and later return to the training center to continue.

The Account does not need to be replaced just because participation is interrupted. The interruption and resumption belong to the records of the relevant training activity or participation.

The same principle applies whether a program has a fixed duration, whether a person pauses and later resumes, or whether the person moves on to another learning environment. The Account's identity is not defined by a particular schedule.

> The Account persists; the activities associated with it can start, pause, resume, and finish.

This does not mean that every activity must be stored directly in the Account table. It means that the Account provides a stable point to which the appropriate activity and history records can be connected.

## 5. Connecting learning history across institutions

Consider a person who completes a four-year foundational program at a Training University and then enters a Growth University for advanced learning. At the Growth University, the person may be called a *Curator*, but the role name does not make them a different individual.

The advanced learning environment should be able to use relevant information about the person's earlier work: the training tasks they completed, the outcomes, and the experience they accumulated at the Training University.

The two institutions therefore need a way to connect records that belong to the same continuing individual management identity.

```mermaid
flowchart TB
    A["Persistent Account"]
    T["Training University<br/>Foundational training<br/>Training tasks and outcomes"]
    G["Growth University<br/>Advanced learning<br/>Curator role and new activities"]
    A --> T
    A --> G
    T -. "Earlier learning history can inform" .-> G
```

The Account is not tied to one institution, one title, or one four-year period. Whether the person studies for four years continuously, pauses after four years and resumes later, or continues in a different institution is not what defines the Account. Those are circumstances and activities that the system records.

The important point is continuity: the same Account can provide the connection through which relevant history from one learning environment supports the person's next stage.

## 6. The common principle behind both examples

The corporate training example and the two-university example look different, but they reveal a shared design idea.

- In corporate training, one corporate customer is associated with multiple individually managed trainees.
- Across learning institutions, one continuing individual management identity is associated with activities and records in more than one environment.

In both cases, the system needs to support individual units that can have their own activities, states, and histories while remaining connected to a larger context.

A useful working definition is:

> **An Account is an independently manageable unit associated with a larger entity, enabling its own activities, status, and history to be maintained and connected across relevant environments.**

This is a conceptual definition for the design discussion, not a complete physical database specification. The exact relationships, keys, and activity tables must be designed against the confirmed business requirements.

## 7. Why the table name matters

If the underlying need is individual management, naming the table `Department`, `Team`, or `Group` would introduce a different meaning and lead the design in the wrong direction.

The name `Account` communicates that the system is managing a distinct unit with its own lifecycle and associated records. It also gives the design a reusable concept that is not limited to one training purpose or one organization structure.

The goal is not to add a table merely to make the schema more elaborate. The goal is to represent a real management responsibility clearly enough that the application can support it consistently.

## 8. Design principles established so far

1. **Represent the business reality.** Do not force customers or operating situations into an unsuitable database structure.
2. **Keep the corporate relationship distinct from individual management.** The corporate customer context and each trainee's activities are not the same thing.
3. **Do not confuse Account with organizational grouping.** A department, team, or group is not a substitute for an independently managed unit.
4. **Do not define Account by a schedule.** A fixed term, interruption, resumption, or transition does not by itself create a new Account.
5. **Preserve continuity of relevant history.** Activities in different environments should be connectable when they belong to the same continuing management identity.
6. **Treat naming as part of modeling.** A table name should express the meaning and responsibility of the data it represents.

The central message is:

> **Member represents the customer relationship. Account provides the independently manageable unit through which associated individuals' activities and histories can be managed and connected.**

The detailed schema should follow from this meaning, rather than deciding the meaning after the tables have already been created.
