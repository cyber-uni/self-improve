# Verdicts: retrospective

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README.md | 14, 7, 4 | F82 C7 README.md:118 R5 and graph E3 do not count a pending R84 failure as a source; R84 the next run may read nothing; F83 C6 README.md:140 R9 a declined R84 candidate never returns, newer failures are not evidence; owner; F84 C6 README.md:116 R4 an inbox in an unrecognized format is covered by UC1.1 only; F85 C4 README.md:252 R77 the same step names an internal step; state it by observable operation and cause | claude-sonnet-5-6 | The fixes assumed that patching each finding where the judge flagged it converges, without checking the rest of the family for statements on the same subject. | Counts fell (parent 5 to 3, retrospective 14 to 7, due 7 to 2), so the rounds converge, but 4 of the 12 new findings were caused by the fixes themselves (R83 against R42 and R58, the due outcome, K11 dropping first seen): a new or changed statement was not checked against its neighbours. Approach changed: before writing one, search the family for statements on the same subject and reconcile them in the same change. |  | 1b2156a73c85 | 2026-12-24 | 714b4f0 |
