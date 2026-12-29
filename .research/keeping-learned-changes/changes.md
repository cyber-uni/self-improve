# Keeping Learned Changes Changes

## 2026-12-28

- Changed: Topic created under deep-research Durable mode. Wrote `topic.md` (scope Status:
  assumed), `evidence.md` (E01–E29), `conclusion.md`, `changes.md`; added
  `.research/_sources/canonical-sources.md` entries for the cited papers and reflect paths; added
  the Index row in `.research/README.md`.
- Why: Owner Homa Wong asked for this study and approved saving; course change required following
  `cyberuni/research-workbench` deep-research skill (plugin v1.2.1, commit
  `43ccdfdd04798d66e78b9446f9524d527e401473`) instead of a freehand layout.
- Material conclusion change: n/a (first version).
- Trigger: Owner request; arXiv HTML for SkillOpt, ExpeL, AWM, DSPy, MIPROv2, GEPA, ReasoningBank,
  TextGrad, OPRO, CRITIC; repository reflect spec and evals (E01–E29).

## 2026-12-29

- Changed: Claims E01–E29 rechecked against the arXiv HTML and against `reflect` on `main` at
  `797915c`. Corrected E02, E04, E07, E09–E15, E19, E22, E23, E25, E26, E29, the claim references
  in `topic.md`, and the conclusion and tables that restate them.
- Why: review before merging pull request #20.
- Material conclusion change: ReasoningBank has no keep gate and only appends memory; TextGrad
  gates prompt updates on validation; SkillOpt reports no gate ablation; `reflect`'s rejection
  record does not keep the declined change. The four recommendations (a)–(d) stand.
- Trigger: review of #20.
