---
metadata:
  ail: "0.1"
---

# inbox

(assumed) An agent in a session leaves a lesson for the next reflection instead of writing it into the agent setup.
<!-- ail -->

The terms of the parent project spec, [reflect](../README.md), hold here.

## Use cases

The decision graph is in [graph.md](./graph.md).

### **UC1** — Leave a lesson for the next reflection (A3.2)
<!-- ail -->
(assumed)

- Trigger (assumed) an agent notices, during a session, a lesson about the agent setup, as the Reflections addition directs it to leave one rather than write it into the setup.
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `inbox`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Skill (primary): `/self-improve:reflect`, asked to note a lesson.
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) the lesson and its evidence.
  <!-- ail sdd.from: a482967 -->
- Success (assumed) the lesson is in the learnings inbox, and the next reflection reads it as a candidate.
  <!-- ail sdd.from: a482967 -->
- Extensions:
  - **UC1.1** (assumed) The run is not inside a git repository: the lesson is not kept, and the agent is told why.
    <!-- ail -->
  - **UC1.2** (assumed) The lesson comes with no evidence: the lesson is not kept, and the agent is told that it needs evidence.
    <!-- ail -->
  - **UC1.3** (assumed) The learnings inbox cannot be written, exists and cannot be read, or is in a format the skill does not recognize: the lesson is not kept, the inbox is left untouched, and the agent is told why.
    <!-- ail -->

## Criteria

**How these criteria are verified.** By a deterministic test alone: R90, R91. Every other criterion is checked by an eval, since the agent's judgment or wording is under test. What a script decides on the way is tested in the [script spec](../../../../skills/reflect/script.spec.md).

- **R40** (assumed) A lesson left for the next reflection is added to the learnings inbox with its evidence and the session it was left in, or that session's date and harness where it cannot be identified, and nothing in the agent setup is written; it counts toward recurrence as K16 says. (UC1, E33)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R41** (assumed) The learnings inbox is never loaded into a session as instructions. (UC1, E33)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R69** (assumed) A lesson left outside a git repository, with no evidence, or while the learnings inbox cannot be written, is not added to the inbox, writes nothing in the agent setup, leaves the inbox untouched, and the reply says why. (UC1.1, UC1.2, UC1.3, E49)
  <!-- ail sdd.serves: UC1.1, UC1.2, UC1.3 -->
- **R89** (accepted) A lesson left while the learnings inbox exists and cannot be read, or is in a format the skill does not recognize, is not added to the inbox, writes nothing in the agent setup, leaves the inbox untouched, and the reply says why. (UC1.3, E49)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.3 -->
- **R90** (decided) Lessons that agents leave in one repository at the same moment are all kept. (UC1, E33)
  <!-- ail sdd.from: UC1; sdd.decided-by: Council 2026-12-28; sdd.serves: UC1 -->
- **R91** (assumed) A lesson left with an earlier version of the skill and still open is read by the next reflection as any other. (UC1, E33)
  <!-- ail sdd.from: UC1; sdd.serves: UC1 -->
- **R92** (assumed) One lesson in the learnings inbox that cannot be read, or is in a format the skill does not recognize, stops neither the others from being read nor a new one from being left; the reflection's report names it, and it is left untouched. (UC1, E33)
  <!-- ail sdd.from: UC1; sdd.serves: UC1 -->
- **R93** (assumed) A lesson is left without any secret, such as a password or a token, in its text or its evidence. (UC1, E33)
  <!-- ail sdd.from: UC1; sdd.serves: UC1 -->

## Open questions

- Q2: Is it the Reflections addition that directs an agent to leave a lesson (UC1)? It is assumed.
- Q4: Does one unreadable lesson leave the rest working, and is a lesson left without secrets (R92, R93)? It is assumed.
- Q3: Is a lesson still open when the way lessons are kept changes carried over (R91)? It is assumed.
