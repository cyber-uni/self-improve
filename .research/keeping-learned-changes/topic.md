# Keeping Learned Changes (December 2026)

## Question

How do experience-learning agents and text or skill optimizers decide to keep, reject, or roll back
a learned change, and what should the `reflect` skill borrow for (a) grading earlier changes (signal
seen / contradicted / cannot be told yet), (b) trying a narrower replacement before a revert, and
(c) handling declined proposals so they are not re-raised? Also: (d) could proposed changes to
`reflect` itself be gated on `reflect`'s own scored eval suites in
`packages/self-improve/skills/reflect/evals/` (SkillOpt / DSPy-style: keep an edit only when a
held-out score improves)?

## Scope

Status: assumed

- **Question:** How experience learners and text/skill optimizers keep, reject, or roll back a
  learned change, and what `reflect` should borrow for grading (a), narrow-before-revert (b),
  declined-proposal memory (c), and whether edits to `reflect` itself can be gated on its eval
  suites as a held-out score improvement (d).
- **In scope:** Acceptance gates and the evidence each method requires; rejection memory
  (SkillOpt's rejected-edit buffer); rollback versus refinement; unit of change (AWM workflows,
  ExpeL insights, SkillOpt bounded edits) versus `reflect`'s cheapest-form order; tool-grounded
  versus self-judged critique (CRITIC versus Self-Refine / ReasoningBank self-judging); how
  `reflect` evals run and score before answering (d). Primary sources are the listed arXiv papers
  (full text) and the repo's `reflect` spec and skill.
- **Out of scope:** Training-time methods and fine-tuning; editing the spec or the skill; answering
  the reflect spec's open questions (they belong to the owner). The conclusion may only propose
  changes for the owner to consider.
- **Time window:** The cited papers as published on arXiv (2023–2026) and the current `reflect`
  spec and eval suites in this repository as of December 2026.
- **Source kinds:** arXiv full text (HTML); the repository's `reflect` specification and skill
  references; the cyber-agentkit verification harness as recorded in `expected.json`; prior local
  research on related gates (GUARD, EfficientSkill) only as cross-check.
- **Answer:** A verdict on what to borrow for (a)–(d), with a comparison table of gates and units
  of change, confidence, and owner-facing proposed spec changes (not decisions).

## Source angles

- A1. Experience-learning agents: ExpeL, Agent Workflow Memory, ReasoningBank
- A2. Text and skill optimizers: SkillOpt, DSPy, MIPRO, GEPA, TextGrad, OPRO
- A3. Critique grounding: CRITIC versus self-judged critique (Self-Refine as CRITIC reports it;
  ReasoningBank's LLM-as-a-judge)
- A4. Repository `reflect` spec (`reflection/`, `prune/`), `references/run.md`, and
  `skills/reflect/evals/` scoring mechanics

## Findings

### Acceptance gates require scored or judged evidence

SkillOpt keeps an edit only on strict held-out improvement; GEPA admits a candidate on training-
minibatch improvement and selects on a Pareto validation set; DSPy, MIPRO, and OPRO return the
best-scoring candidate, often scored on training data; TextGrad keeps a prompt update only on
validation improvement. Experience learners distill insights or workflows from success/failure
comparison (ExpeL) or predicted success (AWM online); ReasoningBank appends memory from
self-judged outcomes with no keep gate. `reflect` already gates writes by owner approval,
grades accepted changes by whether the friction recurred on occasions (R6), and for skill edits
applies a non-regression eval gate (R50). See E01–E12, E17–E21.

### Rejection memory and refine-before-revert

SkillOpt retains an epoch-local rejected-edit buffer (edits tried and the score drop) for later
optimizer calls (E03). ExpeL removes an insight when its importance count reaches zero after
DOWNVOTEs (E10). `reflect` already records rejections with reason (R19) and re-raises only on newer
evidence (R9, R80) (E19); R7 already offers a narrowed replacement before a full revert when the
signal held in other situations (E18). Bounded SkillOpt edits and ExpeL EDIT align with refining
rather than rewriting wholesale (E02, E10).

### Tool-grounded critique corrects better than unaided self-judgment

CRITIC shows tool-interactive verification improves outputs, and self-correction without external
feedback can fail or worsen results (E15, E16). CRITIC tests correcting outputs, not keep/reject
decisions, so its bearing on grading is by analogy. ReasoningBank still uses an LLM-as-a-judge for
success/failure labels and reports robustness, while naming judge noise as a limitation (E12,
E13). For `reflect`, R66 already forbids grading by the agent following guidance; occasion-based
friction recurrence is the stronger signal (E17, E20).

### Reflect evals are fixture pass/fail, not held-out continuous scores (d)

`reflect` evals are cyber-agentkit suites: authored fixtures, binary criteria, normally 3 runs with
threshold 2. There is no held-out split and no score to maximize beyond pass counts (E22, E23). R50
already gates skill edits as "no criterion worse" (non-regression). That is not SkillOpt/DSPy-style
"keep only when a held-out score improves" (E21, E27). Edits to `reflect` itself are already in
scope for R50/R56; treating them as strict held-out improvement would overclaim what these suites
measure.

## Contradictions

- ReasoningBank relies on self-judged success/failure and reports robustness to judge noise; CRITIC
  finds self-correction without tools can deteriorate performance (E12, E13, E16).
- OPRO's default prompt optimization does not set aside a validation set; SkillOpt gates each edit
  on held-out improvement and GEPA selects on a Pareto validation set (E08, E01, E06).
- AWM offline induces from canonical training examples; online induces only from trajectories an
  evaluator predicts correct (E11).

## Open questions

- How much SkillOpt's validation gate itself contributes; the paper reports no ablation of it (E04).
- Whether R50 should name cyber-agentkit's expected-update rule (pass share must not fall) for
  `reflect` self-edits (E29).
- How an owner-approved change with no eval and no later occasion should leave "cannot be told yet"
  without a schedule (raised by this study; the reflection spec lists no open question).

## Sources consulted

- SkillOpt — https://arxiv.org/html/2605.23904
- ExpeL — https://arxiv.org/html/2308.10144
- Agent Workflow Memory — https://arxiv.org/html/2409.07429
- DSPy — https://arxiv.org/html/2310.03714
- MIPRO — https://arxiv.org/html/2406.11695
- GEPA — https://arxiv.org/html/2507.19457
- ReasoningBank — https://arxiv.org/html/2509.25140
- TextGrad — https://arxiv.org/html/2406.07496
- OPRO — https://arxiv.org/html/2309.03409
- CRITIC — https://arxiv.org/html/2305.11738
- `packages/self-improve/.agents/spec/reflect/reflection/README.md` (R6, R7, R9, R19, R50, R66, R80)
- `packages/self-improve/skills/reflect/references/run.md`
- `packages/self-improve/skills/reflect/evals/` (`evals.yaml`, `expected.json`, `setup/seed.sh`)
- `packages/self-improve/skills/reflect/references/records.md` and `scripts/reflect.mjs` (what a
  rejection stores)
- GUARD — https://arxiv.org/html/2611.23476
- Prior local research: `.research/agent-self-improvement-papers-nov-2026/` (GUARD trigger repair)
