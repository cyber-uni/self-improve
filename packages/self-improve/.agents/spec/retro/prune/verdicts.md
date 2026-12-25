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
| spec.md | 3, 2 | F139 C5 spec.md:50,52,74 graph.md:17-18 a local-tier customization is on neither side of R24, R25 and R98; owner; F140 C7 spec.md:74 R98 is not limited to the prune pass, against retrospective R7's revert | claude-sonnet-5-6 | The fixes assumed that wording the owner's answer in everyday terms fixes its boundary, without naming the family's own term for it. | Findings fell from 3 to 2, and both came from one new phrase: "kept in this repository" left the local tier on neither side, and "a run" reached past the prune pass. Approach changed: a new or changed statement uses the terms the parent defines (the tiers of K22, the prune pass) and is read against each sibling rule on the same object before the judge round. | Council 2026-12-25, in session: "keep going on prune", after being told of the stop | a0cfeaf07f9a | 2026-12-25 | 43fd858 |
