# Verdicts: retro

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README.md | 5, 3 | C7 README.md:66 K11 list of writing criteria drifts (omits R22 R45 R42 R20 R76 R43, restates R63); define only what the record is; C5 README.md:78 K16 an entry with two same-date same-harness sessions merges with one or both; owner; C7 README.md:70 K13 what usage tracking turns on omits R70 R73 R75 | claude-sonnet-5-6 | The fixes assumed that patching each finding where the judge flagged it converges, without checking the rest of the family for statements on the same subject. | Counts fell (parent 5 to 3, retrospective 14 to 7, due 7 to 2), so the rounds converge, but 4 of the 12 new findings were caused by the fixes themselves (R83 against R42 and R58, the due outcome, K11 dropping first seen): a new or changed statement was not checked against its neighbours. Approach changed: before writing one, search the family for statements on the same subject and reconcile them in the same change. |  | c6fba9a605cb | 2026-12-24 | e2a745f |
