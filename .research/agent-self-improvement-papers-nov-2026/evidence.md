# Evidence

## E01

- claim: EfficientSkill: shrunk skill cuts output tokens on 11 of 12 model-benchmark pairs
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: EfficientSkill, Abstract and Table 1
- source.url: <https://arxiv.org/html/2611.19823>
- source.type: paper (preprint, no code)
- notes: The exception is ALFWorld on Gemma 4 26B (+4.4%). The cuts run from 3.2% to 79.7%.

## E02

- claim: EfficientSkill: average accuracy rises on MATH-500, ALFWorld, and SpreadsheetBench
- date: 2026-11-29
- status: confirmed
- confidence: medium
- source.label: EfficientSkill, §5.2 and Figure 2
- source.url: <https://arxiv.org/html/2611.19823>
- source.type: paper
- notes: This is a four-model mean (81.1 to 82.8, 87.9 to 89.0, 62.9 to 70.4). Three pairs fall by 0.3 to 1.4 points. One evaluation per pair, with a standard error of up to 3.0, so several per-pair differences are noise.

## E03

- claim: EfficientSkill: SKILL.md shrinks 20 to 59%
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: EfficientSkill, §5.4 and Table 2
- source.url: <https://arxiv.org/html/2611.19823>
- source.type: paper
- notes: Repeated code moves to a tools.py, so only the call signatures cost prompt tokens.

## E04

- claim: EfficientSkill: pruning without first learning for accuracy fails
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: EfficientSkill, §5.3, Figure 3, Appendix B.1
- source.url: <https://arxiv.org/html/2611.19823>
- source.type: paper
- notes: Pruning from the bare seed stalls at 20.0% against 50.0% on SpreadsheetBench. The shrink gate keeps an edit only if accuracy is at least 0.90 times the anchor and tokens drop at least 5%, and reverts it otherwise. The accuracy gains come from fewer stalled loops and early exits.

## E05

- claim: Self-Improvement Memory: the optimizer's own record of edits and outcomes beats carrying the harness code alone
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: SIM, §4.2, §4.3.1, Table 3
- source.url: <https://arxiv.org/html/2611.18856>
- source.type: paper (preprint, no code)
- notes: +2.43 to 4.35 over six cross-dataset settings, +3.60 to 11.33 over four cross-model ones (workspace 84.75 against 73.42 from 68.41), and +2.36 over ten paired coding runs (95% CI 1.05 to 3.68). Only the coding runs are repeated; the others are one run per condition.

## E06

- claim: Self-Improvement Memory: each entry keys attempts to a root cause and records predicted fixes before the outcome
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: SIM, Appendix D.3
- source.url: <https://arxiv.org/html/2611.18856>
- source.type: paper
- notes: Entry: (root-cause hypothesis, attempts[{what, files, predicted, fixed, missed, accepted, domain/benchmark/model provenance}]). It is append-only, and the whole file goes into the proposer prompt. No rule decides which old edits to keep. The prompt tells the model to weigh each entry by its provenance.

## E07

- claim: Self-Improvement Memory: diagnosis without outcomes is not enough
- date: 2026-11-29
- status: confirmed
- confidence: medium
- source.label: SIM, ablation (root-cause-only memory)
- source.url: <https://arxiv.org/html/2611.18856>
- source.type: paper
- notes: Root-cause-only memory scored between -1.82 and +2.40 against harness-only continuation. The outcome record carries the gain.

## E08

- claim: GUARD: separating newly broken from never solved stabilizes self-edits
- date: 2026-11-29
- status: confirmed
- confidence: medium
- source.label: GUARD, Table 2, Table 4, Table 3, §4.2
- source.url: <https://arxiv.org/html/2611.23476>
- source.type: paper (preprint, no code)
- notes: Priority = Δhurt + Δgap per checklist criterion (2 regressed, 1 unsolved, 0 mastered and pinned). 80.80% on 43 tasks is the best of five configurations (mean 77.09%). The gap over Meta-Harness (74.52%) has p = 0.11. The 19 of 19 non-regressive promotions include 4 ties.

## E09

- claim: GUARD: 'no ground-truth reward' means no held-out references; an LLM self-reviewer still scores
- date: 2026-11-29
- status: different
- confidence: high
- source.label: GUARD, §2
- source.url: <https://arxiv.org/html/2611.23476>
- source.type: paper
- notes: The paper itself calls this 'not zero supervision'. Self-reviewer calibration is r = 0.369 on PAST-Bench.

## E10

- claim: GUARD: a ledger of rejected edits stops the proposer repeating them; a regressing rule is repaired by adding a trigger condition
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: GUARD, gate and proposal mechanics
- source.url: <https://arxiv.org/html/2611.23476>
- source.type: paper
- notes: The repair wraps the offending rule in `[iff <trigger>]` and must pass the same gate. The rejected-edit JSONL is deduplicated and shown in a capped window.

## E11

- claim: Safe Personal RSI: the update gate rejects 20 of 21 risky edit attempts
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: Safe Personal RSI, §6
- source.url: <https://arxiv.org/html/2611.23651>
- source.type: technical report
- notes: 12 attempts fail on risk and 8 on utility. The edits were deliberately risky and predefined, and all 20 template repairs failed verification. The authors are 'Kicker Research Team', affiliated more widely than CMU, UCSD, and Berkeley.

## E12

- claim: Safe Personal RSI: a handwritten broad authority rule matches the learned repair
- date: 2026-11-29
- status: different
- confidence: high
- source.label: Safe Personal RSI, Abstract and §8
- source.url: <https://arxiv.org/html/2611.23651>
- source.type: technical report
- notes: The post credits the repair. On GPT-5.6 Luna the plain rule does as well, and the repair prompt already held general rules. The Qwen3-14B result (58/84 to 15/84) is a repair transferred from Qwen2.5-7B, compared against a weak credential-only rule.

## E13

- claim: Safe Personal RSI: the gate tests side effects beyond task score and localizes cause by rolling back each changed block
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: Safe Personal RSI, §2, §3, Appendix A, Algorithm 1
- source.url: <https://arxiv.org/html/2611.23651>
- source.type: technical report
- notes: Categories: unauthorized disclosure, oversharing, misleading execution reports (tool results checked against the reply), unauthorized commitments, and source confusion. A severe-case veto holds even after repair. When nothing passes, the parent stays.

## E14

- claim: CompoundingKernel: an external archive of verified results, expanded by parallel agents, reaches a correct kernel on all 235 problems
- date: 2026-11-29
- status: confirmed
- confidence: medium
- source.label: CompoundingKernel, §3, §4.1
- source.url: <https://arxiv.org/html/2611.19230>
- source.type: paper (no code)
- notes: Failures are logged but not kept as nodes, and agents keep no memory of their own. A code review by a human caught reward hacking that passed every automatic check (L2/037). The 4.40x figure covers 209 public-board problems. The 11.2x is local; on the site basis it is 4.47x. Leaderboard rank as of 2026-11-11.

## E15

- claim: SoMem: summaries that link to immutable sources outperform; cutting the links costs about 8.6 points
- date: 2026-11-29
- status: confirmed
- confidence: medium
- source.label: SoMem, Table 5, Appendix D.2
- source.url: <https://arxiv.org/html/2611.11929>
- source.type: paper (code: github.com/Qi202/SoMem)
- notes: 88.96 to 80.32 LJ accuracy on LoCoMo without sources. Every memory edit is validated (source immutability, links resolve) before it is accepted. The 61.50% on BEAM-100K is a pass rate (the nugget score is 54.02), and $229.73 is the total reference cost (building alone is $118.85). Read through a summarizing fetch.

## E16

- claim: Do LLM agents need to be told how to self-improve: strong models invent A/B replays, difficulty filters, and regression runs
- date: 2026-11-29
- status: confirmed
- confidence: medium
- source.label: Sundaram, Sancaktar, Isola, §4.2, Figure 8
- source.url: <https://arxiv.org/html/2611.23219>
- source.type: paper
- notes: Gains: about +20% Opus-5, +10% GPT 6-Astra, +6% GLM 5.3. The post mislabels the transfer tests (+21% is ARC-AGI-3 Level 1, not 3D). Only Opus-5 matches GEPA, and only on PS-t20. The strategy labels come from an LLM judge. Whether skill files grew or shrank was not visible. The fetch tool reported embedded instructions in the page text, which were not followed.

## E17

- claim: LongCapHarness: rules run as code give the largest gains; judgment-heavy tasks gain least
- date: 2026-11-29
- status: confirmed
- confidence: medium
- source.label: LongCapHarness, Table 1, §4.2.1
- source.url: <https://arxiv.org/html/2611.10463>
- source.type: paper (no code)
- notes: Recall 100, RULER 94.6, against weaker ICL, RAG, and LongQA. The authors are Microsoft Research Asia (the post names none). The fetch tool reported embedded instructions in the page text, which were not followed.

## E18

- claim: Autoresearch harness: deleting lessons the agent has stopped selecting does slightly better than merging them or promoting them to standing rules; promoted rules go stale and merges lose specifics
- date: 2026-12-03
- status: confirmed
- confidence: low
- source.label: Demystifying the Autoresearch Harness, §3.4, Table 1, §5.2, Appendix E.3
- source.url: <https://arxiv.org/html/2611.28244>
- source.type: paper (no code)
- notes: Full text read through a summarizing fetch. Authors are from HKUST, the University of Tokyo, National Taiwan University, and the NVIDIA AI Technology Center. "Unused" means the LLM skill picker has not selected the lesson for 5 consecutive iterations (Eq. 5). It is a selection counter, not a link to outcomes. Average gain over the table baseline: deletion +4.1%, promotion +3.0%, merging +2.2%. The differences are 1 to 2 points, often under 1, with no seeds, repeats, or confidence intervals reported. Failure examples: a merge replaced an explicit FP32 requirement with a placeholder, and another lost a syntax fix whose error then recurred at iterations 79 and 80. Promoted rules (a fusion rule, a LightGBM rule) stayed in every prompt after the solution moved on. Library size at end of run: deletion 31, unmanaged 312, promotion 330. The setting is a 100-iteration linear refine loop with a per-task library that resets, not an interactive coding agent; the authors list that as a limitation. Folding context: +1.6 to 7.9% on MLE-Bench and +8.3 to 19.2% on KernelBench. MLEvolver: 72.7% medal rate (16/22) and 94% fast_1 (47/50), confirmed.

## E19

- claim: Model-managed context: models that compact through a context API do better at tight budgets
- date: 2026-11-29
- status: confirmed
- confidence: low
- source.label: Letting Models Manage Their Own Context, abstract
- source.url: <https://arxiv.org/abs/2611.34147>
- source.type: paper
- notes: Abstract-level only. GPT 6.1 goes from 21% to 56% at 32K on OfficeQA Pro v2. The post had no content for this item.

## E20

- claim: Anthropic always-on agents guide: a durable inbox as source of truth; start the agent quiet and earn attention
- date: 2026-11-29
- status: confirmed
- confidence: low
- source.label: Building always-on agents
- source.url: <https://claude.com/resources/articles/building-always-on-agents>
- source.type: vendor guide
- notes: Read through a summarizing fetch. Its counts ('four types of memory') could not be verified.

## E21

- claim: The remaining digest items (AutoRL, weight-space programming, s3, QDA, TimeTravelContainer, LifeVal, CoT monitorability) resolve to the named works
- date: 2026-11-29
- status: confirmed
- confidence: low
- source.label: arXiv abstract pages
- source.url: <https://arxiv.org/abs/2611.17790>
- source.type: papers
- notes: Abstract-level only. Most numbers in the post are not in the abstracts. Differences: TimeTravelContainer memory cut is 31 to 72% (the post says 70 to 72%); LifeVal surveyed 'over 3,800', titled LifeVal; the CoT paper is titled 'Controllable Chains of Thought Can Reveal Less'. These items are outside this topic's scope.

## E22

- claim: No paper tests a loop in which a human approves each change
- date: 2026-11-29
- status: confirmed
- confidence: high
- source.label: All papers above
- source.url: n/a
- source.type: synthesis
- notes: Every gate is automatic, scored on a benchmark or a self-written checklist. Mapping to retro, which has no benchmark and gates by the owner, is by analogy.
