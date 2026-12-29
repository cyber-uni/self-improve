# Evidence

Claim IDs run E01–E29 in ascending order. Status values follow the deep-research template
(`supports` | `contradicts` | `mixed` | `superseded`). Accessed 2026-12-28; rechecked
2026-12-29 against the arXiv HTML and, for `reflect`, the files on `main` at
`797915c`.

## Claim E01

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: SkillOpt, Abstract and §3.5 Validation Gate and Rejected-Edit Buffer
- URL: https://arxiv.org/html/2605.23904
- Type: paper (preprint)

Notes:
- An edit is accepted only when it strictly improves a held-out validation score on selection split
  `D_sel`. If it improves over the current selection score it becomes the current skill; if it also
  exceeds the best so far it becomes `best_skill.md`; otherwise it is rejected.
- Evidence required: scored rollouts plus a held-out selection metric with the frozen target model
  and harness. Supports a propose-and-test gate, not unconditional self-editing.

## Claim E02

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: SkillOpt, §1, §3.4 Bounded Text Updates, §4.4
- URL: https://arxiv.org/html/2605.23904
- Type: paper (preprint)

Notes:
- Unit of change in the default patch mode is bounded add/delete/replace edits on a single skill
  document under a textual learning-rate budget (§3.4, which also has a full-rewrite mode).
  `best_skill.md` files are roughly 300–2,000 tokens (§1, §4.4). Aligns with refinement of a skill
  document rather than wholesale rewrite.

## Claim E03

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: SkillOpt, §3.5 Rejected-Edit Buffer
- URL: https://arxiv.org/html/2605.23904
- Type: paper (preprint)

Notes:
- Rejected updates are retained in an epoch-local buffer with observed failure patterns and, for
  rejected steps, the edits that were tried and the score drop they caused. Later reflection calls
  in the same epoch receive this buffer so the optimizer can avoid repeating failed edits.
- Direct precedent for declined-proposal / rejected-edit memory that carries the failed change and
  its measured harm, not only a friction label.

## Claim E04

Date: 2026-12-28
Status: supports
Confidence: medium

Source:
- Label: SkillOpt, §4.3 Effect of optimizer strength, and §4.2
- URL: https://arxiv.org/html/2605.23904
- Type: paper (preprint)

Notes:
- The paper argues that the bounded-edit, validation-gated loop is why a stronger optimizer gives
  larger gains instead of harmful rewrites: "without the gate, a stronger optimizer could just as
  easily push larger but harmful rewrites" (§4.3). This is an argument, not an experiment.
- §4.2 "Gate strictness and edit observability" describes the gate but reports no ablation of it.
  Table 3 ablates the learning-rate form, the rejected-edit buffer, and the slow/meta update.
- Limitations: the loop needs scored trajectories and a held-out selection split; open-ended tasks
  may need stronger human or model-based evaluation.

## Claim E05

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: DSPy, Abstract and §4 The DSPy Compiler
- URL: https://arxiv.org/html/2310.03714
- Type: paper (preprint)

Notes:
- Compiler inputs are the program, a few training inputs with optional labels, and a validation
  metric. It optimizes any DSPy pipeline to maximize a given metric via teleprompters that
  bootstrap traces and select among candidates (including random search / Optuna variants).
- Keep rule is metric-driven candidate selection, not human approval.

## Claim E06

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: GEPA, Abstract, §3, Algorithm 1 / Pareto selection
- URL: https://arxiv.org/html/2507.19457
- Type: paper (preprint; full HTML read)

Notes:
- New candidate is evaluated on a minibatch first; if it outperforms its parent(s) it is added to
  the pool and evaluated on `D_pareto`. After the budget, GEPA returns the candidate with best
  aggregate performance on `D_pareto`. Parent selection samples the Pareto frontier of
  per-instance winners rather than only the global best.
- Acceptance evidence: minibatch improvement over parent, then Pareto-set scores. Full text was
  read; earlier buddy-agent-harness research had used the abstract only.

## Claim E07

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: MIPRO, Abstract and §4.3 MIPRO
- URL: https://arxiv.org/html/2406.11695
- Type: paper (preprint)

Notes:
- MIPRO proposes instructions and bootstrapped demonstrations, then uses Bayesian optimization
  over a surrogate of task-level scores with stochastic mini-batch evaluation. Credit assignment
  is separated from proposal. Keep/select is surrogate-guided search for the best combination
  against the program metric, evaluated on training mini-batches and then the full train set
  (data splits in Appendix B.1). The highest-scoring fully evaluated combination is returned.

## Claim E08

Date: 2026-12-28
Status: mixed
Confidence: medium

Source:
- Label: OPRO, §4.1 Problem Setup and §5.4 Overfitting Analysis
- URL: https://arxiv.org/html/2309.03409
- Type: paper

Notes:
- Each optimization step generates new solutions from a meta-prompt of prior solutions and scores;
  new solutions are evaluated and added. Best prompts are selected by training accuracy on a
  small training set. Default prompt-optimization setting does not set aside a validation set;
  authors argue overfitting is less harmful when candidates overfit similarly.
- Supports scored keep of better solutions; weakens the claim that all text optimizers use a
  held-out gate as strict as SkillOpt/GEPA.

## Claim E09

Date: 2026-12-28
Status: supports
Confidence: medium

Source:
- Label: TextGrad, §2 TextGrad / Textual Gradient Descent and §3.3 Prompt Optimization
- URL: https://arxiv.org/html/2406.07496
- Type: paper

Notes:
- Variables in a computation graph receive natural-language "textual gradients" from a loss
  (LLM critique, unit tests, domain simulators). An optimizer applies updates from that feedback.
- In prompt optimization (§3.3) there is a keep gate: after each iteration the prompt is updated
  only if performance on a validation set beats the previous iteration. No rejected-edit ledger is
  described. Unit of change is whatever variable is optimized (prompt, code, molecule, plan).

## Claim E10

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: ExpeL, §4.2 Learning from Experiences (Learning from Successes and Failures)
- URL: https://arxiv.org/html/2308.10144
- Type: paper

Notes:
- Insights are maintained with ADD, UPVOTE, DOWNVOTE, and EDIT. A new insight starts with
  importance count 2; UPVOTE/EDIT increment; DOWNVOTE decrements; count 0 removes the insight.
  Design is meant to robustify against suboptimal successful trajectories.
- Unit of change is a natural-language insight list, not a skill file or workflow object. Soft
  reject path via DOWNVOTE rather than a scored held-out gate.

## Claim E11

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: Agent Workflow Memory, §2.3 Offline / Online Scenario
- URL: https://arxiv.org/html/2409.07429
- Type: paper

Notes:
- Offline: induce workflows from canonical training experiences (human or synthesized). Online
  supervision-free: iteratively induce workflows from self-generated past predictions that an LM
  evaluator module predicts correct. Unit of change is a reusable abstract workflow (sub-routine),
  selectively provided in memory.
- Keep gate for online is the evaluator's predicted success of the trajectory used to induce,
  not verified correctness or a later held-out skill score. Offline induction has no keep gate.

## Claim E12

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: ReasoningBank, Abstract and §3.2
- URL: https://arxiv.org/html/2509.25140
- Type: paper

Notes:
- Distills generalizable reasoning strategies from self-judged successful and failed experiences
  without ground-truth labels. Loop: retrieve → act → extract (LLM-as-a-judge Success/Failure) →
  consolidate into ReasoningBank. There is no keep gate: items from both outcomes are added, and the
  judge label picks the extraction prompt. Uses failures as preventative lessons, not only
  successes.

## Claim E13

Date: 2026-12-28
Status: mixed
Confidence: medium

Source:
- Label: ReasoningBank, Analysis and Limitations (LLM-as-a-Judge)
- URL: https://arxiv.org/html/2509.25140
- Type: paper

Notes:
- Paper reports results stable across simulated judge accuracy of 70–90% (its own judge measured
  72.7%) and good use of failure trajectories.
  Limitations: judge may introduce noise on ambiguous tasks; authors suggest stronger verifiers,
  human-in-the-loop, or ensembles as future work.
- Mixed relative to CRITIC's warning on unaided self-verification (E16).

## Claim E14

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: ReasoningBank, §3.2 and Appendix A.2
- URL: https://arxiv.org/html/2509.25140
- Type: paper

Notes:
- Memory items are structured (title, description, content). Consolidation only appends them
  ("a simple addition operation"), with no deduplication or pruning; merging and forgetting are left
  to future work. There is no rejected-edit buffer.

## Claim E15

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: CRITIC, Abstract and Figure 1 (verify-then-correct)
- URL: https://arxiv.org/html/2305.11738
- Type: paper

Notes:
- CRITIC verifies outputs via external tools (search, code interpreter, toxicity APIs) then
  corrects from those critiques. Tool-grounded critiques are the input to correction; the method has
  no accept/reject gate (by default it always corrects).

## Claim E16

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: CRITIC, results tables (CRITIC w/o Tool) and related-work on self-correction
- URL: https://arxiv.org/html/2305.11738
- Type: paper

Notes:
- CRITIC w/o Tool underperforms full CRITIC on QA settings reported in the paper. Authors highlight
  unreliability of self-correction without external feedback; exclusive self-correct can yield
  modest gains or deteriorate performance. Self-Refine is cited as stopping when the model says
  "it is correct" without tool verification.
- Supports preferring tool/check-grounded critique over self-judged keep for grading signals.

## Claim E17

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: reflect spec R6 grading earlier changes
- URL: packages/self-improve/.agents/spec/reflect/reflection/README.md
- Type: repository-spec

Notes:
- R6: each accepted change not since reverted/replaced/deleted is graded on its occasions as
  signal seen (friction did not recur), contradicted (recurred), or cannot be told yet (no
  occasion). Sessions where the situation did not arise count toward none. Model/harness mismatch
  with the change's evidence is reported beside the grade.
- Operational text in `skills/reflect/references/run.md` step 3 matches.

## Claim E18

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: reflect spec R7 narrow replacement before revert
- URL: packages/self-improve/.agents/spec/reflect/reflection/README.md
- Type: repository-spec

Notes:
- R7: contradicted changes are proposed for revert or replacement; when the signal was seen on
  other occasions and contradicting sessions arose in a situation those did not share, the
  replacement offered first narrows the change to situations where the signal was seen. Fixture
  `run-grade-narrow` seeds a build-before-finish line that helped elsewhere but hurt a docs-only
  change.

## Claim E19

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: reflect spec R9, R19, R80 declined / rejected memory
- URL: packages/self-improve/.agents/spec/reflect/reflection/README.md
- Type: repository-spec

Notes:
- R19: declined proposals write nothing and are recorded rejected with friction and owner reason (or
  none given). The stored decision also keeps the form and sources, but not the proposed change text
  (`references/records.md` and `scripts/reflect.mjs`). R9: do not re-propose a rejected friction
  without newer evidence dated after the rejection (or, for `reflect` itself, a later recorded
  failure). R105 does the same for a declined one-lesson offer. R80: declined
  deletion/revert/replacement only on newer evidence (new check, code change, or new contradicting
  occasion). Prune R92 points back to R80/R53 for deletions.

## Claim E20

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: reflect spec R66 and run.md grading rules
- URL: packages/self-improve/skills/reflect/references/run.md
- Type: repository-skill

Notes:
- Grade from whether friction recurred, never from an agent following or citing the change. A
  session that loaded the guidance and hit the friction anyway contradicts it. Matches CRITIC's
  preference for outcome/tool evidence over self-praise (E16).

## Claim E21

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: reflect spec R50 / R56 / R76 eval gate for skill changes
- URL: packages/self-improve/.agents/spec/reflect/reflection/README.md
- Type: repository-spec

Notes:
- R50: skill or customization change where the repo has an eval names that eval as gate; write
  only when the eval shows no criterion worse than before. If worse: write nothing, no decision,
  keep waiting, name the criterion. R56: skill-behavior lessons into the skill source are gated
  as R50 says. R76: eval that cannot run → same non-write / waiting / failure path.
- Already covers proposals that change `reflect` itself when its evals exist.

## Claim E22

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: reflect evals root settings and expected.json
- URL: packages/self-improve/skills/reflect/evals/evals.yaml
- Type: repository-code

Notes:
- The suites' `evals.yaml` files and `expected.json` set 3 runs and threshold 2; the root
  `evals.yaml` holds the trigger cases and rubrics C1–C8. `expected.json` records
  `verification: skill-design.aspects.verification from cyber-agentkit`. A criterion passes when it
  meets the threshold share of the runs recorded for its case (most cases 3; a few were recorded at
  5 or 10). Each entry stores `passed` and `ran` per criterion, and earlier entries also store a
  without-the-skill baseline. Criteria are binary per run; the only number is that pass share.

## Claim E23

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: reflect eval layout and seed.sh (fixture-only)
- URL: packages/self-improve/skills/reflect/evals/setup/seed.sh
- Type: repository-code

Notes:
- Suites under `run/`, `prune/`, `due/`, `inbox/`, `setting/`, `unattended/` define authored
  fixture cases via `.scenario` keys and `seed.sh`. The spec states verification is against a
  fixture repository. No train/holdout/test partition exists under `evals/`. The seven
  `expected.json` files hold 102 entries in all.

## Claim E24

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: run-eval-worse fixture (what "worse" means)
- URL: packages/self-improve/skills/reflect/evals/setup/seed.sh
- Type: repository-code

Notes:
- Scenario `evalWorse` (case `run-eval-worse`) installs a toy release-skill eval: a shell script
  that fails C1 if numbered steps exceed 2. Approving the waiting skill change would add a step and
  flip C1 to fail. Case `run-eval-worse` expects no write and a report that C1 is worse. So R50
  "worse" in this fixture is pass→fail on a criterion, not a drop in a continuous held-out score.

## Claim E25

Date: 2026-12-28
Status: supports
Confidence: medium

Source:
- Label: Prior local research on GUARD (trigger repair before revert)
- URL: .research/agent-self-improvement-papers-nov-2026/evidence.md
- Type: prior-research

Notes:
- GUARD (arXiv 2611.23476) handles a candidate edit that causes isolated regressions by wrapping
  the offending rule in `[iff <trigger>]` and re-gating it, rather than rejecting it, and logs
  rejected edits. This is repair inside one automatic gate round, not the revert of an accepted
  change, so it supports R7's narrow-first pattern and R9-style rejection memory by analogy only.

## Claim E26

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: reflect cheapest-form order (run.md step 5)
- URL: packages/self-improve/skills/reflect/references/run.md
- Type: repository-skill

Notes:
- Form order: (a) deterministic check, (b) reviewer standard, (c) skill/customization, (d)
  pointer, (e) for a fact, the docs the agent reads, (f) workflow skill/script, (g) always-loaded
  line last. Unit of change is the cheapest
  durable form that stops the friction, then owner-approved. Differs from AWM (workflow objects),
  ExpeL (insight list), and SkillOpt (bounded skill-file edits) in that the form is chosen per
  friction and gated by a human.

## Claim E27

Date: 2026-12-28
Status: contradicts
Confidence: high

Source:
- Label: Synthesis of E01–E08 vs E22–E24 on held-out continuous improvement
- URL: n/a
- Type: synthesis

Notes:
- SkillOpt/DSPy/GEPA/MIPRO-style "keep an edit only when a held-out score improves" is not what
  `reflect`'s eval suites implement. Those suites are fixture pass/fail with a non-regression
  gate (R50). Claiming (d) as already equivalent to SkillOpt would overstate the evidence.
  Contradicts an unqualified yes to SkillOpt-style gating on current suites.

## Claim E28

Date: 2026-12-28
Status: supports
Confidence: high

Source:
- Label: SkillOpt Limitations (needs automatic verifiers)
- URL: https://arxiv.org/html/2605.23904
- Type: paper (preprint)

Notes:
- SkillOpt is most applicable when the target task has automatic verifiers, exact-match metrics,
  executable checks, or otherwise reliable feedback. `reflect`'s owner-approved, occasion-graded
  loop for repository setup changes often lacks such a continuous metric outside skill evals.

## Claim E29

Date: 2026-12-28
Status: supports
Confidence: medium

Source:
- Label: cyber-agentkit verification practice as recorded on expected.json + R50 wording
- URL: packages/self-improve/skills/reflect/evals/expected.json
- Type: repository-code

Notes:
- R50's "no criterion worse" aligns with non-regression. cyber-agentkit's `skill test` does not
  overwrite a case's expected entry on its own when a criterion dropped, even one still over the
  threshold (its `references/test.md`, version 2.29.0). Owner could tighten R50 for `reflect`
  self-edits to require non-decreasing pass shares, still short of SkillOpt's strict held-out
  continuous improvement.
