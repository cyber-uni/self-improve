# Changes

The record of the statements of `spec.md`.

## Section: skill-usage

Created through the command (assumed), from the agent.

## UC1

Council 2026-12-25, P31 ("yes to both"): the skill half of prune UC1, split out.

## UC1.1

Council 2026-12-25, P31 ("yes to both"): the skill half of prune UC1.3, its state kept. Replaced the line of UC1: "- Extensions (assumed) none, added next".

## UC1.2

Council 2026-12-25, P31 ("yes to both"): the skill half of prune UC1.5, its state kept.

## UC1.3

Council 2026-12-25, P31 ("yes to both"): the skill half of prune UC1.2, its state kept.

## K28

Council 2026-12-25, P31 ("yes to both"): the skill half of K19, its state kept.

## R94

Council 2026-12-25, P31 ("yes to both"): the skill half of prune R51, the words divided and not changed in meaning, its state kept; the history before the split is in the record of prune R51.

## R95

Council 2026-12-25, P31 ("yes to both"): the skill half of prune R53, the words divided and not changed in meaning, its state kept; the history before the split is in the record of prune R53.

## R96

Council 2026-12-25, P31 ("yes to both"): the skill half of prune R70, the words divided and not changed in meaning, its state kept; the history before the split is in the record of prune R70.

## R97

Council 2026-12-25, P31 ("yes to both"): the skill half of prune R73, the words divided and not changed in meaning, its state kept; the history before the split is in the record of prune R73.

## R75

Added by a subagent on 2026-12-24 from the Council's words: "a lot of the harnesses already report that" and "agree with your recommendation", the recommendation being P16: where a harness already reports skill usage itself, a run reads that report instead of counting loads. The wording is the agent's.

Council 2026-12-24 answered Q36 with O1 (where a harness's own usage report lacks what R53 and R70 need, loads are counted from its session record) and Q41 with O1, which revises P16: a harness's own usage report only adds uses, is never evidence that a skill was not used, and loads are still counted from the session record. Reason: the research found that only Claude Code reports unused skills, and its skillUsage counter counted fewer calls than the transcripts for 15 of 46 skills. The wording is the agent's. Research: .research/skill-usage-records/conclusion.md, verdict items 3 and 4. Updated through the command: text.

Council 2026-12-24, Q42 O1 ("yes" to the recommended option): "only a use the report dates within that span, in this repository, counts." Added the condition that a reported use counts only where the report dates it and ties it to this repository; state raised to directed (P17). Updated through the command: state assumed to directed; text.

Council 2026-12-24, P22 ("ok"): apply the judge's round-2 fixes that change no behavior, listed for review afterwards. Finding F45 (C5): a use both the session record and the report show was counted twice. Updated through the command: text.

Council 2026-12-24, round-2 card F49 O1 (split the usage tracking out of the retrospective spec): cites the prune pass's counting edge E61 in place of the shared read edge E2, so the criterion moves with its use case; no behavior changes. Updated through the command: text. Updated through the command: text.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.serves UC2 became prune#UC1.

Moved through the command from .agents/spec/retro/retrospective/README.md#R75 to .agents/spec/retro/prune/spec.md#R9; sdd.serves prune#UC1 became UC1.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R9 to R75.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-24, round-3 card F70 O1 (the owner answered "ok" to P23 and the recommended option on all nine round-3 cards): a reported use that names no session is not counted. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, Q44 O1 ("yes"): under sdd 0.10.0, a statement whose record shows only the Council's bare ok to a proposal is accepted. Part of this statement's behavior rests only on an "ok", "yes", or "approve" to a recommended option (see the paragraphs above), so its state goes from decided to accepted.

Council 2026-12-25, P31 ("yes to both"): references follow the split; no other word changed.

## R93

Council 2026-12-25, round-11 card F122 O1 ("ok" to the recommended option): an unused installed skill is proposed for removal as an ordinary deletion of its install; the wording is the agent's, so the state is accepted.

Council 2026-12-25, round-12 card F127 O1 ("Agree." to the recommended option): a shared install is proposed for removal only when every skill it brings is unused. The wording is the agent's and rests on agreement with a proposal, so it stays accepted.

Agent self-check before round 13: cites the graph branch E74 for a skill whose shared install still brings a skill in use, which F127 O1 settled; E41 now excludes that case.

Round-13 cold judge (claude-sonnet-5-6), finding F130 (C7): the earlier citation was left beside the new one; one is kept.

Council 2026-12-25, P31 ("yes to both"): references follow the split; no other word changed.
