# Verdicts: prune

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |

## Readiness

| Spec | Sections | Judge | Date | Commit | Inputs |
| --- | --- | --- | --- | --- | --- |
| spec.md | all | claude-sonnet-5-6 | 2026-12-24 | 5d3ffbe | spec.md@734deb500c94 |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| spec.md | 3, 2, 1 | F141 C7 spec.md:74 R98 restates the user tier's definition (K22); wording of an accepted statement, owner | claude-sonnet-5-6 | The fixes assumed that wording the owner's answer in everyday terms fixes its boundary, without naming the family's own term for it. | Findings fell from 3 to 2, and both came from one new phrase: "kept in this repository" left the local tier on neither side, and "a run" reached past the prune pass. Approach changed: a new or changed statement uses the terms the parent defines (the tiers of K22, the prune pass) and is read against each sibling rule on the same object before the judge round. | Council 2026-12-25, in session: "keep going on prune", after being told of the stop | cc4e4bfe335b | 2026-12-25 | e21db24 |
