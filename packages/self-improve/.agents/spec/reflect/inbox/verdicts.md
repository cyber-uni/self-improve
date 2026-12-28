# Verdicts: inbox

| Criterion | Verdict | Judged | Date | Commit | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- |
| R40 | holds | retro cases note-kept: pass; vitest tests tests/retro-script.test.ts#E15: pass | 2026-12-25 | a99a7c7 | Gate at a99a7c7 returned pass (recorded as holds): every eval case and test on the realization edges passed on its latest result. Judge and runs were both Sonnet; fixture-only change to seed.sh after the pass (challenge scenario, its case rerun). | packages/self-improve/.agents/spec/retro/inbox/spec.md#R40@5497fe11ae8d; packages/self-improve/.agents/spec/retro/inbox/realization.md#R40@0a50f984c070 |
| R41 | holds | retro cases note-kept: pass | 2026-12-25 | a99a7c7 | Gate at a99a7c7 returned pass (recorded as holds): every eval case and test on the realization edges passed on its latest result. Judge and runs were both Sonnet; fixture-only change to seed.sh after the pass (challenge scenario, its case rerun). | packages/self-improve/.agents/spec/retro/inbox/spec.md#R41@18f9df628555; packages/self-improve/.agents/spec/retro/inbox/realization.md#R41@a94651feffb4 |
| R69 | holds | retro cases note-no-evidence: pass; vitest tests tests/retro-script.test.ts#E17: pass | 2026-12-25 | a99a7c7 | Gate at a99a7c7 returned pass (recorded as holds): every eval case and test on the realization edges passed on its latest result. Judge and runs were both Sonnet; fixture-only change to seed.sh after the pass (challenge scenario, its case rerun). | packages/self-improve/.agents/spec/retro/inbox/spec.md#R69@f08ea2e6a160; packages/self-improve/.agents/spec/retro/inbox/realization.md#R69@910fc7f13710 |
| R89 | holds | retro cases note-refused: pass; vitest tests tests/retro-script.test.ts#E17: pass | 2026-12-25 | a99a7c7 | Gate at a99a7c7 returned pass (recorded as holds): every eval case and test on the realization edges passed on its latest result. Judge and runs were both Sonnet; fixture-only change to seed.sh after the pass (challenge scenario, its case rerun). | packages/self-improve/.agents/spec/retro/inbox/spec.md#R89@fa9e8210c9d4; packages/self-improve/.agents/spec/retro/inbox/realization.md#R89@952e7fb78c08 |

## Readiness

| Spec | Sections | Statements | Judge | Date | Commit | Inputs |
| --- | --- | --- | --- | --- | --- | --- |
| spec.md | all |  | claude-opus-5-6 | 2026-12-25 | c7d74f2 | statements:spec.md@acc3ab811799 |

## Review rounds

| Spec | Findings | Left | Judge | Assumption | Showed | Found | Sorted | Council | Graded | Date | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| spec.md | 2, 4, 2 | [outcome] C7/C5 R92: one lesson in an unrecognized format falls between R92 and R89; [outcome] C5/C6 R93: a secret in the lesson's text is not covered, only one in its evidence | claude-sonnet-5-6 | What is wrong is the wording of single statements, so fixing each finding where it stands converges. | Round 2 returned none of round 1's findings on the text that was fixed, so those fixes held; what it added were cases no statement covered, most found by the reader. The new approach is to cover each unstated case with a statement of its own, and not only to reword. | Settled words R90: the record leaves out the question asked, so all kept cannot be compared; Oracle 3 R69: an inbox that cannot be written has no script statement or test; Reader: one lesson that cannot be read among others is unstated; Reader: a secret in a lesson is unstated; [outcome] C7/C5 R92: one lesson in an unrecognized format falls between R92 and R89; [outcome] C5/C6 R93: a secret in the lesson's text is not covered, only one in its evidence | outcome, mechanics, outcome, mechanics, outcome, outcome |  | 1944e7dbc5b1 | 2026-12-28 | 432127f |

## Reader runs

| Spec | Reader | Intent | Date | Commit |
| --- | --- | --- | --- | --- |
| spec.md | claude-haiku-5-5 | 7552486f566a | 2026-12-28 | 898756d |
