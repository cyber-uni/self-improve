# Verdicts: prune

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| spec.md | 9, 1, 2 | F92 C5 graph.md:14 E16 E41 E42 still match a proposal already waiting, overlapping E63; F93 C5 spec.md:67 R86 put once as a waiting proposal fails for an unattended run and reads as overriding R16 | claude-sonnet-5-6 | The fixes assumed that a finding is closed once its criterion is fixed, without carrying the change into the decision graph. | Findings fell from 9 to 1, so the rounds converge; the one left (F86) was R86 added without its graph edge, which confirmed the gap. Approach changed: each criterion added or changed is carried into graph.md in the same change, as E63 now is. |  | e3a1e5043821 | 2026-12-24 | 7b57846 |
