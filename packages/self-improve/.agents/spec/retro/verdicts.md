# Verdicts: retro

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README.md | 5, 3, 2 | F80 C7 README.md:77 K16 counts only sessions or inbox entries, while R84 counts recorded failures; F81 C5 README.md:77 K16 entry adds nothing depends on counting order | claude-sonnet-5-6 | The fixes assumed that patching each finding where the judge flagged it converges, without checking the rest of the family for statements on the same subject. | Counts fell (parent 5 to 3, retrospective 14 to 7, due 7 to 2), so the rounds converge, but 4 of the 12 new findings were caused by the fixes themselves (R83 against R42 and R58, the due outcome, K11 dropping first seen): a new or changed statement was not checked against its neighbours. Approach changed: before writing one, search the family for statements on the same subject and reconcile them in the same change. |  | 773b7a701c04 | 2026-12-24 | 714b4f0 |
