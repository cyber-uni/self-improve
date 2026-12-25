# Verdicts: retrospective

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README.md | 14, 7 | C7 README.md:203 R83 hands over in an unattended run, against R42 which defers every hand-over; C7 README.md:174 R58 adds to the owner record, R83 adds nothing to an unreadable one; C5 README.md:203 R83 every lesson at repository scope may override R61 R62 hand-overs; owner; C5 README.md:263 R84 when the candidate is drawn and what it cites in place of sessions; owner; C5 README.md:257 R77 the same failure recorded before is undefined; owner; C7 graph.md E60 sibling of E2, so a run with an unreadable owner record never reads; C7 README.md:68 UC1.15 lacks exists and, against R78 R82 E54 | claude-sonnet-5-6 | The fixes assumed that patching each finding where the judge flagged it converges, without checking the rest of the family for statements on the same subject. | Counts fell (parent 5 to 3, retrospective 14 to 7, due 7 to 2), so the rounds converge, but 4 of the 12 new findings were caused by the fixes themselves (R83 against R42 and R58, the due outcome, K11 dropping first seen): a new or changed statement was not checked against its neighbours. Approach changed: before writing one, search the family for statements on the same subject and reconcile them in the same change. |  | 68c71420d89d | 2026-12-24 | e2a745f |
