# Verdicts: retrospective

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |

## Readiness

| Spec | Sections | Judge | Date | Commit | Inputs |
| --- | --- | --- | --- | --- | --- |
| README.md | all | claude-sonnet-5-6 | 2026-12-25 | 7121a99 | statements:README.md@148b5d6cdf9d |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README.md | 9, 3, 7, 4 | F170 (C7) R3 reads every inbox entry, against script E16; F171 (C7) R23 cites E82, a run that gives no report; F172 (C7) graph E84 says nothing left, against script E35; F173 (C7) the verified paragraph says tested there and names no document | claude-opus-5-6 | A fix can change the statement a finding cites without tracing the other places that restate the same rule. | N1 (round 2) was exactly that: R10 changed to recurrence for its scope while E57, R79 and UC1.5 still said seen once; so this round's edits started from a search for every restatement and changed them together. |  | 7176f74520d1 | 2026-12-25 | 22115b6 |
