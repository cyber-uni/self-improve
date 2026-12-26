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
| README.md | 9 | F144 (C7) R20 covers proposals an unattended run left and had not put, contradicting R43 and E19; F148 (C7) R45 and R2 do not say that a run ended before its report marks nothing read, against R22; F149 (C7) R16 and UC1.7 catch the current run proposals once R20 keeps them as waiting; F150 (C7) graph E3 node puts waiting proposals before the prune pass, against R20; F151 (C6) the owner leaving mid-run has no extension or graph outcome; F152 (C7) K12 says waiting until answered, which a handed-over or dropped proposal never is; F153 (C7) graph E57 wording no longer matches R79 and UC1.5; F154 (C7, C5) the two-repository rule is stated in K16, R10 and R58; F155 (C5) R20 describes E6 and does not cite it | claude-opus-5-6 |  |  |  | e4c32872b7bd | 2026-12-25 | d5a82de |
