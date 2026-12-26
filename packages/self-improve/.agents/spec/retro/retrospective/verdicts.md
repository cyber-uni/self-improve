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
| README.md | 9, 3, 7 | F162 (C7) R42 leaves a friction waiting without saying its lesson must go to user scope; F163 (C6, C7) R3, R22 and UC1.18 omit a candidate joined to a waiting proposal; F164 (C7) R100 says nothing was recorded, which can be false; F165 (C7) UC1 Success omits the R79 exception; F166 (C5) R99 does not say what matches; F167 (C6) E57 and E3 omit the failed or unreadable record cases; F168 (C7) the prune spec list of followed criteria omits R100 | claude-opus-5-6 | A fix can change the statement a finding cites without tracing the other places that restate the same rule. | N1 (round 2) was exactly that: R10 changed to recurrence for its scope while E57, R79 and UC1.5 still said seen once; so this round's edits started from a search for every restatement and changed them together. |  | 3d384eceea15 | 2026-12-25 | e1238ba |
