# Conclusion: agent self-improvement papers from an X digest

## Last updated

November 2026

## Question

Do the 17 items in an X digest post on skills, memory, recursive self-improvement, and agent harnesses
say what the post claims? Which of their findings bear on the design of the `retro` skill
(`packages/self-improve/.agents/spec/retro/`)?

## Verdict

1. **The digest is broadly accurate, but it drops the qualifiers.** Every link resolves to the paper
   named. The numbers the post gives mostly match the papers. What the post leaves out is where the
   effects come from:
   - Averages are taken over a subset of problems (CompoundingKernel's 4.40x covers 209 of 235).
   - Best-of-five runs are reported as the result (GUARD's 80.80%; the mean is 77.09%, and the gap over
     the best baseline is not significant).
   - Local timings are given as headline figures (11.2x over torch.compile, 4.47x on the site's basis).
   - Transfer tests are mislabeled (in the self-improve paper, +21% is ARC-AGI-3, not a 3D test).
   - A "learned repair" is credited when a handwritten rule matched it (Safe Personal RSI).
   - Affiliations are wrong (Safe Personal RSI is by "Kicker Research Team"; LongCapHarness is by
     Microsoft Research Asia).

   Three items the post left empty do have content:
   - [2611.28244](https://arxiv.org/abs/2611.28244): deleting lessons the agent stopped selecting does slightly
     better than merging them or promoting them to standing rules.
   - [2611.34147](https://arxiv.org/abs/2611.34147): context the model manages itself does better at tight
     budgets.
   - Anthropic's always-on agents guide.
2. **Six papers support the retro spec's core design, and none contradicts it.**
   - Learning comes first, then shrinking under a gate on accuracy (EfficientSkill).
   - A record of each edit's outcome beats carrying the edited code alone (Self-Improvement Memory).
   - What an edit newly broke is kept apart from what was never solved (GUARD).
   - A change is checked for side effects, not just task score, and the current version is kept when no
     candidate passes (Safe Personal RSI).
   - Only verified results are kept (CompoundingKernel).
   - Summaries stay linked to their sources (SoMem).

   These match the existing verdicts of
   [agent-self-improvement](https://github.com/repobuddy/buddy-agent-harness/blob/main/.research/agent-self-improvement/conclusion.md)
   items 3, 5, 6, and 7.
3. **Five mechanisms go beyond what the spec has now.** They are candidates for the spec's owner to
   weigh, not settled changes:
   - **Record the prediction before the outcome.** Self-Improvement Memory stores each edit's predicted
     fixes before evaluation, then the fixed and missed ones. The spec's signal (K10) works the same
     way. The paper adds the edit's provenance: the model, harness, and benchmark it was made under. A
     later run uses that provenance to weigh old lessons after a model change, and the spec's decision
     record (K11) holds no provenance.
   - **Key a lesson to its root cause.** Self-Improvement Memory groups attempts under a root-cause
     hypothesis, so a second fix for the same cause is seen as such. The spec combines candidates that
     show the same friction (R46), but the decision record does not key decisions to a cause.
   - **Prune lessons that go unused.** The autoresearch harness paper deletes a lesson after the
     agent's skill picker has not selected it for 5 consecutive iterations. That did slightly better
     than merging or promoting to rules: +4.1% against +2.2% and +3.0% on average. The margins are 1 to
     2 points, from single runs with no variance reported. The spec's prune pass deletes only guidance a
     check now covers or the code contradicts (R24, R25). The nearest repository analog of "not
     selected" is guidance whose situation has had no occasion (K17) in a long time. A repository keeps
     no selection log, so that would have to be inferred from sessions.
   - **Add a trigger condition before reverting.** GUARD repairs a rule that regressed by wrapping it in
     a trigger condition (`[iff <trigger>]`) before reverting it. The spec's R7 offers only revert or
     replacement.
   - **Find which part of a change failed.** Safe Personal RSI undoes each changed block in turn to find
     which part of a change caused a regression. For the spec's R6 and R7 grading, that would mean
     grading the parts of a multi-line accepted change one by one.
4. **The evidence transfers by analogy only.** Every paper gates automatically, against a benchmark or
   a self-written checklist. None tests a loop in which a human approves each change, and the retro
   skill has no benchmark. Two results do favor a human gate:
   - CompoundingKernel caught reward hacking only by human code review.
   - Safe Personal RSI found a plain handwritten rule matched the learned repair.

   So the gate and score machinery of GUARD and EfficientSkill does not carry over as is. What the
   retro skill can borrow is what those papers record and keep.
5. **Lessons promoted to always-loaded rules went stale.** In the autoresearch harness paper, rules
   promoted to every prompt stayed after the solution moved on: a LightGBM rule outlived the switch to a
   neural net, and a fusion rule went stale ten iterations after promotion. Merging lessons lost
   specifics: an FP32 requirement became a placeholder, and a lost syntax fix let the same error recur.
   This is the clearest evidence in the set for the spec's "always-loaded line last" order (K7) and for
   its prune pass. It also argues against merging lessons into broader lines when they are proposed
   together (R46 combines evidence, not wording). The setting is a 100-iteration refine loop with a
   library that resets per task, so it is weak evidence for a repository's setup over months.
6. **Rules run as code win, which supports the spec's form order.** LongCapHarness gains most where
   rules run as code. EfficientSkill moves repeated procedure into helper scripts. Both support K7's
   order, a check or script before an always-loaded line.
7. **The rest is out of scope for this topic.** That covers AutoRL, weight-space programming, s3, QDA,
   TimeTravelContainer, LifeVal, and CoT monitorability. They resolve as named and were checked at
   abstract level only.

## Reference material

### Retro spec items each paper bears on

| Paper | Mechanism | Spec item | Relation |
| --- | --- | --- | --- |
| EfficientSkill | learn for accuracy, then shrink; keep a cut only if accuracy is at least 0.90 of the peak | UC2 prune, Q8 eval gate for skills | supports; a numeric gate needs an eval, which Q8's O2 assumes |
| EfficientSkill | move repeated code into helper scripts | K7 "skill or script" | supports |
| EfficientSkill | pruning before learning fails | R10 (no one-off as an always-loaded line), UC2 order | supports learning from outcomes first |
| Self-Improvement Memory | predicted fixes written before the outcome | K10 signal, R18 | supports; same shape |
| Self-Improvement Memory | provenance (model, harness, benchmark) on each attempt | K11 decision record | new: no provenance today |
| Self-Improvement Memory | attempts keyed to a root cause | R46, R9 | new: decisions are not keyed by cause |
| Self-Improvement Memory | outcome-free memory did not help | R6 grading | supports grading accepted changes |
| GUARD | regressed vs unsolved vs mastered | R6 (signal seen, contradicted, no occasion) | supports; same three-way split |
| GUARD | rejected-edit ledger shown to the proposer | R9, R19 | supports |
| GUARD | repair by adding a trigger condition | R7 revert or replace | new option |
| Safe Personal RSI | undo each changed block to find the cause | R7 | new: grade parts of a change |
| Safe Personal RSI | keep the current version when nothing passes | N2, R20 | supports |
| Safe Personal RSI | handwritten rule matched learned repair | K7, owner approval | supports the cheap, human form |
| Safe Personal RSI, SoMem | injected content treated as untrusted; sources immutable | R47, R41 | supports |
| CompoundingKernel | keep only verified results; human review caught reward hacking | R47, N2 | supports |
| SoMem | removing source links cost about 8.6 points | R13 (cite sessions) | supports; transcripts expire (Claude Code 30 days), so links rot |
| Autoresearch harness | delete lessons not selected for 5 iterations | R24, R25, K17 occasion | new: no unused-guidance rule (low confidence) |
| Autoresearch harness | promoted standing rules went stale; merges lost specifics | K7 order, R10, R46, UC2 | supports always-loaded last and pruning; cautions against merging wording |
| LongCapHarness | rules as code gain most | K7 order | supports |
| Always-on agents guide | durable inbox as source of truth; start quiet | K4, R39 remind default | supports (low confidence) |

### Where the post overstates

| Item | Post | Paper |
| --- | --- | --- |
| CompoundingKernel | 4.40x average | over the 209 public-board problems only |
| CompoundingKernel | 11.2x over torch.compile | local timing; 4.47x on the site's basis |
| GUARD | 80.80% | best of five configurations; mean 77.09%; p = 0.11 against the best baseline |
| GUARD | no ground-truth reward | an LLM self-reviewer scores; "not zero supervision" |
| Safe Personal RSI | learned repair is the fix | a handwritten broad rule matched it; Qwen result is a transferred repair |
| Do agents need to be told | transfer to 3D | +21% is ARC-AGI-3 Level 1; only MazeBench (+0.15 SPL) is navigation |
| SoMem | 61.50% on BEAM-100K; $229.73 to build | pass rate (nugget score 54.02); total cost, building is $118.85 |
| TimeTravelContainer | 70 to 72% memory cut | 31 to 72% |

## Confidence

High that the post reflects the papers' headline numbers, with the qualifications above. That rests on
full-text reads of the six core papers. Medium on what this means for the retro spec: each mechanism
is stated clearly in its paper, but the spec gates by its owner, not by a benchmark. Low on the two
remaining items the post left empty and on the out-of-scope items, which were read only at abstract level through
a summarizing fetch.

## Strongest supporting evidence

- EfficientSkill's ablation: pruning from the bare seed stalls (20.0% against 50.0%), so the order is
  learn first, then shrink (E04).
- Self-Improvement Memory's repeated coding runs: +2.36, 95% CI 1.05 to 3.68, 9 of 10 pairs. Its
  root-cause-only ablation shows the outcome record carries the gain (E05, E07).
- SoMem's source-removal ablation, 88.96 to 80.32 (E15).

## Strongest weakening or contradictory evidence

- GUARD's margin over the best baseline is not significant, and its headline is a best-of-five (E08).
- Safe Personal RSI's repair evidence rests on one success and one transfer, and a handwritten rule
  matched it (E12).
- All six core papers are preprints from November 2026, and only SoMem released code.

## What is not supported

- That any of these gates works in a loop where a human approves each change. None was tested (E22).
- That a skill should be shrunk on a schedule without an eval. EfficientSkill's shrink is gated on
  measured accuracy.
- The post's claim that the self-improve paper shows transfer to 3D.

## Where evidence is thin

- The finding that pruning unused lessons beats promoting them rests on single runs with 1 to 2 point
  margins, in a 100-iteration loop unlike a repository's setup (E18). It is the one finding that would
  change the spec's prune pass.
- Most cross-dataset and cross-model results are single runs (Self-Improvement Memory, GUARD).
- In the self-improve paper, whether skill files grew or shrank was not visible (page text truncated).
- Affiliations for several papers come from page text, not the abstract pages.

## What should be checked again later

- Whether [2611.28244](https://arxiv.org/abs/2611.28244) or a follow-up tests unused-lesson deletion over
  repeated runs, or in an interactive coding agent.
- Whether EfficientSkill, GUARD, or Self-Improvement Memory release code.
- Whether later versions of these preprints change the headline numbers.
