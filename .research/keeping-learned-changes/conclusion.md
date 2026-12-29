# Keeping Learned Changes Conclusion

## Last updated

December 2026

## Question

How do experience-learning agents and text or skill optimizers decide to keep, reject, or roll back
a learned change, and what should the `reflect` skill borrow for (a) grading earlier changes, (b)
narrower replacement before revert, (c) declined-proposal memory, and (d) gating edits to `reflect`
itself on its eval suites as SkillOpt/DSPy-style held-out score improvement?

## Verdict

1. **Scored optimizers keep on measured improvement; experience learners distill from judged
   success/failure; `reflect` already sits between them.** SkillOpt accepts a skill edit only when a
   held-out selection score strictly improves, otherwise rejects and records the failed edit (E01,
   E03). DSPy, MIPRO, and OPRO return the best-scoring candidate on a task metric, often scored on
   training data (E05, E07, E08); GEPA requires minibatch improvement over a parent and then ranks
   on a Pareto validation set (E06); TextGrad applies loss-feedback updates and, for prompts, keeps
   one only on validation improvement (E09). ExpeL keeps or removes insights via
   ADD/UPVOTE/DOWNVOTE/EDIT importance counts (E10). AWM online induces workflows only from
   trajectories an evaluator predicts successful (E11). ReasoningBank has no keep gate: it appends
   memory distilled from self-judged successes and failures (E12, E14). `reflect` already grades
   accepted changes as signal seen / contradicted / cannot be told yet from friction recurrence on
   occasions (E17), offers narrow-before-revert (E18), remembers declines (E19), and applies a
   skill-eval non-regression gate (E21).

2. **(a) Grading: keep R6's three-way occasion grades; borrow evidence discipline, not self-judge
   scores.** What to borrow: grade only when the situation arose; treat recurrence of the friction
   as contradiction even if guidance was loaded (E17, E20); prefer tool/check-grounded outcomes
   over self-praise (CRITIC, E15–E16). What not to borrow wholesale: SkillOpt/DSPy continuous
   held-out scores for every setup change (E28), or ReasoningBank-style self-judged success as the
   sole grade (E13 vs E16). R66 already encodes the CRITIC-aligned rule.

3. **(b) Narrow before revert: keep R7; bounded edits are consistent with it.** GUARD's
   trigger-condition repair (E25) and, more loosely, SkillOpt's bounded add/delete/replace under
   a textual learning-rate (E02) support offering a narrower replacement before a full revert when
   the signal held elsewhere—the behavior R7 and `run-grade-narrow` already specify (E18). ExpeL's
   EDIT is a loose insight-level analog (E10). No paper read here compares narrowing with reverting
   an accepted change; SkillOpt simply rejects a candidate that does not improve.

4. **(c) Declined proposals: keep R9/R19/R80; borrow SkillOpt's richer rejection payload.**
   `reflect` already suppresses re-raises without newer evidence (E19). SkillOpt's rejected-edit
   buffer stores the edits tried and the score drop, then shows them to later optimizer calls
   (E03). `reflect`'s rejection record keeps the friction, reason, form, and sources, but not the
   change that was declined (E19). A candidate owner proposal: store the proposed change text with
   a rejection so later runs avoid near-duplicates. Separately, an eval-gate failure records no
   decision and leaves the proposal waiting (E21); noting which criterion worsened on it is another
   option.

5. **(d) Gate `reflect` self-edits on its evals: yes for non-regression (already R50/R56); no for
   SkillOpt-style held-out score improvement on today's suites.** `reflect` ships cyber-agentkit
   fixture evals: binary criteria, normally 3 runs with threshold 2, no held-out split, and no score
   beyond each criterion's pass count (E22–E24, E27). R50 already blocks writes when a criterion is
   worse; `run-eval-worse` proves that path (E24). Saying "keep only when a held-out score improves"
   would invent a score and a split the suites do not have. Owner may still require non-decreasing
   pass shares for `reflect` self-edits (E29), which is stricter non-regression, not SkillOpt.

6. **Unit of change versus cheapest-form order.** AWM stores workflows, ExpeL stores insights,
   SkillOpt stores bounded skill-file edits (E02, E10, E11). `reflect` chooses among check →
   standard → skill → pointer → docs (facts) → workflow → always-loaded line (E26). The papers
   support keeping changes small and testable; they do not contradict the form order. Always-loaded
   lines remain the last resort, consistent with prior local research on stale promoted rules.

7. **Human approval stays out of scope of these papers.** Where the methods above gate at all, the
   gate is automatic (ReasoningBank, CRITIC, and offline AWM have none). None tests owner-per-change
   approval. Mapping is by analogy; `reflect`'s owner gate is not contradicted and is not replaced
   by these results.

## Reference material

### What to borrow for reflect (owner proposals only)

| Sub-angle | Already in reflect | Borrow from papers | Do not copy as-is |
| --- | --- | --- | --- |
| (a) Grading | R6 three-way; R66 no "followed it" | CRITIC: prefer tool/outcome evidence (E15–E16) | ReasoningBank self-judge as sole grade (E13); continuous score without a metric (E28) |
| (b) Narrow before revert | R7; `run-grade-narrow` | SkillOpt bounded edits (E02); GUARD trigger repair (E25); ExpeL EDIT (E10) | Full skill rewrite on first contradiction (E02) |
| (c) Declined memory | R9, R19, R80 | SkillOpt buffer: store failed edit + harm signal (E03) | A buffer scoped to one epoch |
| (d) Eval gate on reflect itself | R50/R56 non-regression | Optional: non-decreasing pass shares (E29) | SkillOpt "strict held-out score improves" on current fixture suites (E27) |

### Acceptance gates compared

| Method | Unit of change | Keep when | Reject / roll back when | Evidence required |
| --- | --- | --- | --- | --- |
| SkillOpt | Bounded skill edits | Held-out selection score strictly improves | Else reject; buffer edit + score drop | Scored rollouts + `D_sel` |
| DSPy / MIPRO | Demos (DSPy); instructions + demos (MIPRO) | Highest metric under teleprompter / BO | Inferior candidates discarded | Train/val metric |
| GEPA | Prompt candidate | Minibatch beats parent; best on `D_pareto` | Not added / not returned | Rollouts + Pareto scores |
| OPRO | Instruction solutions | Higher training accuracy in meta-prompt | Weaker solutions unused | Train scores (no val set by default) |
| TextGrad | Graph variables | Update applied; prompts: validation improves | Prompts: not updated | Loss (LLM, tests, sim); validation set for prompts |
| ExpeL | Insights | ADD starts at 2; UPVOTE/EDIT raise | DOWNVOTE to 0 removes | Fail/success pairs or success lists |
| AWM | Workflows | Offline: all canonical examples; online: predicted successful | Not induced from failed preds (online) | Evaluator / annotations |
| ReasoningBank | Memory items | Every extracted item | None; items are only appended | LLM-as-a-judge labels |
| reflect | Cheapest form + owner | Owner accepts; skill eval not worse (R50); later R6 grade | Owner declines (R19); R7 revert/narrow; R9/R80 | Sessions + owner + optional eval |

### Reflect eval scoring (for (d))

| Property | Value |
| --- | --- |
| Harness | cyber-agentkit `skill-design.aspects.verification` |
| Runs / threshold | 3 / 2 |
| Criterion result | Binary pass/fail per run (judge and/or script checks) |
| Held-out split | None (authored fixtures only) |
| Continuous score | None; `expected.json` stores `passed` of `ran` |
| R50 "worse" | A criterion worse than before the change (fixture: pass→fail) |

## Confidence

High on what SkillOpt, GEPA, ExpeL, AWM, CRITIC, and the reflect spec/evals state: those claims rest
on checked full-text or repository files (E01–E03, E06, E10–E12, E14–E24). Medium on how far
automatic gates transfer into an owner-approved repository loop (no paper tests that setting).
Medium on OPRO/TextGrad detail relative to SkillOpt for rejection memory (E08, E09). Low on how much
SkillOpt's gate itself contributes: the paper argues it but reports no gate ablation (E04).

## Strongest support

- SkillOpt §3.5: held-out gate plus rejected-edit buffer with score drop (E01, E03)
- GEPA: minibatch-then-Pareto keep rule from full text (E06)
- ExpeL: DOWNVOTE importance to zero removes insights (E10)
- CRITIC: tool critique vs self-correct without tools (E15, E16)
- reflect R6/R7/R9/R19/R50/R66 and `run-eval-worse` fixture (E17–E21, E24)

## Strongest counterevidence

- OPRO by default optimizes without a validation set (E08)
- ReasoningBank reports useful self-judging despite CRITIC's warnings (E12, E13)
- No paper tests human-per-change approval; transfer to reflect is by analogy only

## Not supported

- That `reflect`'s current eval suites implement SkillOpt/DSPy "keep only when a held-out score
  improves" (E27)
- That unaided self-judgment is a safe sole gate for keep/reject (E16, E20)
- That every contradicted change should revert without trying a narrower replacement (E18, E25)
- That training-time fine-tuning is required for these keep/reject patterns (out of scope; the
  patterns used here are in text/prompt/memory space, though DSPy also has a fine-tuning
  teleprompter)

## Thin evidence

- SkillOpt's gate has no reported ablation (E04)
- Whether storing full declined proposal text in reflect's record reduces duplicate proposals in
  practice (E03 analogy only)
- Long-horizon behavior of ReasoningBank consolidation versus reflect's prune pass (E14)

## Recheck triggers

- SkillOpt or GEPA releases that change the acceptance gate or publish a gate ablation
- cyber-agentkit changes to threshold, expected-update "worse" semantics, or held-out support
- Owner decision to add a continuous or held-out metric for `reflect` self-edits
- New paper that tests human-approved per-change gates with scored evals
