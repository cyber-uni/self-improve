# Verdicts: due

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README.md | 7, 2 | C1 README.md:5 outcome joins two outcomes with and; C7 README.md:91 R31 restates R16's ordering | claude-sonnet-5-6 | The fixes assumed that patching each finding where the judge flagged it converges, without checking the rest of the family for statements on the same subject. | Counts fell (parent 5 to 3, retrospective 14 to 7, due 7 to 2), so the rounds converge, but 4 of the 12 new findings were caused by the fixes themselves (R83 against R42 and R58, the due outcome, K11 dropping first seen): a new or changed statement was not checked against its neighbours. Approach changed: before writing one, search the family for statements on the same subject and reconcile them in the same change. |  | d791af135802 | 2026-12-24 | e2a745f |
