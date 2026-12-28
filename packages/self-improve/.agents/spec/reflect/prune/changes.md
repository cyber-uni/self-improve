# Changes

The record of the statements of `spec.md`.

## Section: prune

Created through the command (assumed), from the agent.

Round-14 cold judge (claude-sonnet-5-6), finding F134 (C2): the outcome covers instruction sections only for having no use, since P31 split skill usage into skill-usage.

## UC1

Record before 2026-12-24: Trigger (assumed, from a482967)

Record before 2026-12-24: Entry node (assumed, from a482967)

Record before 2026-12-24: Entry points (assumed, from a482967)

Record before 2026-12-24: Inputs (assumed, from c3c3899)

Record before 2026-12-24: Success (assumed, from c3c3899)

Record before 2026-12-24: Extensions (assumed, from a482967)

Revised by a subagent on 2026-12-24 from the Council's words: "a lot of the harnesses already report that. So we might not need to include that in the retro skill, but maybe not. Maybe it's still valuable to keep that, but keep it optional." and "agree with your recommendation", the recommendation being P15: usage tracking (R51, R52) and proposing deletion for disuse (R53) are optional, off unless the retro setting turns them on; R70 still applies when on. The wording is the agent's. Updated through the command: text; added sdd.decided-by Council 2026-12-24.

Revised by a subagent on 2026-12-24 from the Council's words "keep it optional": usage tracking is a choice of the retro setting, so the prune pass reads it. The wording is the agent's. Updated through the command: text; added sdd.decided-by Council 2026-12-24.

Moved through the command from .agents/spec/retro/retrospective/README.md#UC2 to .agents/spec/retro/prune/spec.md#UC1.

Council 2026-12-24, round-2 card F49 O1 (split): the prune pass moved to the prune spec, so the text names that spec in place of the use case ID it had here. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, Q48 O1, carried through: round-8 cold judge (claude-sonnet-5-6), finding F113 (C6): UC1 Success names the hand-over outcome.

Round-13 cold judge (claude-sonnet-5-6), finding F131 (C7): Success names the shared-install exception that card F127 O1 settled.

Council 2026-12-25, P31 ("yes to both"): the skill half moves to skill-usage UC1; this keeps the instruction-section half, the words divided and not changed in meaning, its state kept.

Council 2026-12-25, round-15 card F138 O1 ("ok" to the recommended option): Inputs name what R24 and R25 now cover.

Council 2026-12-25, round-16 card F139 O1 and P34 ("ok" to both): Inputs name the tiers R24 and R25 cover.

## UC1.1

Record before 2026-12-24: (assumed, from a482967)

## UC1.2

Record before 2026-12-24: (assumed, from a482967)

Revised by a subagent on 2026-12-24 from the Council's answer to Q21 (O2: propose again only on evidence newer than the decline, such as a new check, a code change, or a new contradicting occasion): the Council said "ok with others", accepting the recommended option. The wording is the agent's. Updated through the command: text; added sdd.decided-by Council 2026-12-24.

Council 2026-12-24, round-3 card F72 O1: a declined no-use deletion waits another full span. Updated through the command: text. Updated through the command: text.

## UC1.3

Record before 2026-12-24: (assumed, from c3c3899)

Revised by a subagent on 2026-12-24 from the Council's words: on the gap the Council found in R51/R53, "What if the harness itself is sparsely used? In that case, you may flag all the skills has no one used in 90 days." and "agree with your recommendation", the recommendation being P14: a skill counts as unused only when it has had no load in 90 days and no load in its last 20 sessions where it was available to load (20 is a starting number), combined with the per-item counting of Q24 (O1). The wording is the agent's. Updated through the command: text; added sdd.decided-by Council 2026-12-24.

Council 2026-12-24 answered Q35 with O1: P14's 20-session condition applies to instruction sections as well as skills. The wording is the agent's. Updated through the command: text.

Round-11 cold judge (claude-sonnet-5-6), finding F125: Council 2026-12-25, Q46 O1 (a statement takes the state of its weakest part): every part of this extension rests on the Council's answers above (P14, in its own words with "agree with your recommendation"; Q24 and Q35), the weakest being a bare ok, so the state is accepted.

Council 2026-12-25, P31 ("yes to both"): the skill half moves to skill-usage UC1.1; this keeps the instruction-section half, the words divided and not changed in meaning, its state kept.

## UC1.4

Record before 2026-12-24: (assumed, from c3c3899)

Round-15 cold judge (claude-sonnet-5-6), finding F136 (C7): "never" contradicted R51 and R53 where the owner later adds the instruction by hand.

## UC1.5

Added by a subagent on 2026-12-24 to settle round-1 readiness finding F17 (verdicts.md); assumed, with no owner words behind it.

Revised by a subagent on 2026-12-24 to settle round-2 judge finding F23 (verdicts.md); the wording is the agent's, not the owner's. Updated through the command: text.

Council 2026-12-25, P31 ("yes to both"): the skill half moves to skill-usage UC1.2; this keeps the instruction-section half, the words divided and not changed in meaning, its state kept.

## R24

Record before 2026-12-24: (assumed, from a482967, serves UC2)

Council 2026-12-24, Q30 O2 with P18 ("yes"): the statement records an answer the Council gave in self-improve#8 and its text is unchanged since (compared against b3d292a), so its state is raised to approved. Updated through the command: state assumed to approved.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.serves UC2 became prune#UC1.

Moved through the command from .agents/spec/retro/retrospective/README.md#R24 to .agents/spec/retro/prune/spec.md#R1; sdd.serves prune#UC1 became UC1.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R1 to R24.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, Q48 O1 (the owner answered "yes" to P29 and the recommended option on Q45 to Q48): a skill's lines are in scope where the skill's source is in this repository; for an installed skill the deletion is handed over as R56 routes skill lessons (finding F110). The wording is now the agent's and rests on a bare yes, so the state is accepted.

Council 2026-12-25, Q48 O1, carried through: Round-8 cold judge (claude-sonnet-5-6), finding F113 (C6): cites the graph branch E69 for the hand-over of a deletion in an installed skill.

Round-9 cold judge (claude-sonnet-5-6), finding F115 (C7): the earlier citation was left beside the new one; one is kept.

Council 2026-12-25, round-15 card F138 O1 ("ok" to the recommended option): docs the agent reads and customizations kept in this repository are pruned by the same rules.

Council 2026-12-25, round-16 card F139 O1 and P34 ("ok" to both): the tiers that apply only in this repository are pruned.

## R25

Record before 2026-12-24: (assumed, from a482967, serves UC2)

Council 2026-12-24, Q30 O2 with P18 ("yes"): the statement records an answer the Council gave in self-improve#8 and its text is unchanged since (compared against b3d292a), so its state is raised to approved. Updated through the command: state assumed to approved.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.serves UC2 became prune#UC1.

Moved through the command from .agents/spec/retro/retrospective/README.md#R25 to .agents/spec/retro/prune/spec.md#R2; sdd.serves prune#UC1 became UC1.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R2 to R25.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, Q48 O1 (the owner answered "yes" to P29 and the recommended option on Q45 to Q48): a skill's lines are in scope where the skill's source is in this repository; for an installed skill the deletion is handed over as R56 routes skill lessons (finding F110). The wording is now the agent's and rests on a bare yes, so the state is accepted.

Council 2026-12-25, Q48 O1, carried through: Round-8 cold judge (claude-sonnet-5-6), finding F113 (C6): cites the graph branch E69 for the hand-over of a deletion in an installed skill.

Round-9 cold judge (claude-sonnet-5-6), finding F115 (C7): the earlier citation was left beside the new one; one is kept.

Council 2026-12-25, round-15 card F138 O1 ("ok" to the recommended option): docs the agent reads and customizations kept in this repository are pruned by the same rules.

Council 2026-12-25, round-16 card F139 O1 and P34 ("ok" to both): the tiers that apply only in this repository are pruned.

## R26

Record before 2026-12-24: (assumed, from a482967, serves UC2.1)

Council 2026-12-24, Q30 O2 with P18 ("yes"): the statement records an answer the Council gave in self-improve#8 and its text is unchanged since (compared against b3d292a), so its state is raised to approved. Updated through the command: state assumed to approved.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.serves UC2.1 became prune#UC1.1.

Moved through the command from .agents/spec/retro/retrospective/README.md#R26 to .agents/spec/retro/prune/spec.md#R3; sdd.serves prune#UC1.1 became UC1.1.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R3 to R26.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, Q45 O1 (the owner answered "yes" to P29 and the recommended option on Q45 to Q48): the Council's "yes" to P18 approved the wording of each self-improve#8 statement whose text was unchanged; that is the approval this state rests on (finding F100).

## R51

Record before 2026-12-24: (assumed, from c3c3899, serves UC2)

Source, moved from the retro spec's References on 2026-12-24 (finding F19): research topic .research/agent-self-improvement-papers-nov-2026/conclusion.md, verdict items 3 and 5.

Revised by a subagent on 2026-12-24 from the Council's words: "a lot of the harnesses already report that. So we might not need to include that in the retro skill, but maybe not. Maybe it's still valuable to keep that, but keep it optional." and "agree with your recommendation", the recommendation being P15: usage tracking (R51, R52) and proposing deletion for disuse (R53) are optional, off unless the retro setting turns them on; R70 still applies when on. The wording is the agent's. Updated through the command: text; added sdd.decided-by Council 2026-12-24.

Council 2026-12-24 answered Q35 with O1: P14's 20-session condition applies to instruction sections as well as skills. The wording is the agent's. The read-counts-as-load and section sentences are the agent's, from the research: counting a plain read errs toward keeping a skill. Source (outside the project root, so it cannot be an sdd.from item): research topic .research/skill-usage-records/conclusion.md: a skill load is recorded, inferred from a read of the skill's file, or unknown, and no harness records which instruction section was read. Updated through the command: text.

Council 2026-12-24, Q30 O2 with P17 ("yes"): the statement carries the Council's answers given this session (see its earlier paragraphs), so its state is raised to directed. Updated through the command: state assumed to directed.

Council 2026-12-24, P22 ("ok"): apply the judge's round-2 fixes that change no behavior, listed for review afterwards. Finding F37 (V8): the reason clause "so a use stays counted after..." is restated as the requirement it implies. Updated through the command: text.

Council 2026-12-24, round-2 card F49 O1 (split the usage tracking out of the retrospective spec): cites the prune pass's counting edge E61 in place of the shared read edge E2, so the criterion moves with its use case; no behavior changes. Updated through the command: text. Updated through the command: text.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.serves UC2 became prune#UC1.

Moved through the command from .agents/spec/retro/retrospective/README.md#R51 to .agents/spec/retro/prune/spec.md#R4; sdd.serves prune#UC1 became UC1.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R4 to R51.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-24, round-3 card F69 O1 (the owner answered "ok" to P23 and the recommended option on all nine round-3 cards): "first seen" is when a tracking run first saw the skill or section, recorded then, not taken from git history. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, P27 ("yes"): close the holes between the decision graph and the criteria; the criterion now cites E62. No behavior changes.

Council 2026-12-25, Q44 O1 ("yes"): under sdd 0.10.0, a statement whose record shows only the Council's bare ok to a proposal is accepted. Part of this statement's behavior rests only on an "ok", "yes", or "approve" to a recommended option (see the paragraphs above), so its state goes from decided to accepted.

Council 2026-12-25, Q47 O1 (the owner answered "yes" to P29 and the recommended option on Q45 to Q48): days on which the usage instruction is missing do not count toward an instruction section being unused (finding F109).

Council 2026-12-25, Q47 O1 ("yes" to the recommended option), carried through: Round-8 cold judge (claude-sonnet-5-6), finding F112 (C5): a session on a day without the usage instruction is not a counted session for any instruction section either, so it cannot count toward R53's 20 sessions.

Council 2026-12-25, P31 ("yes to both"): the skill half moves to skill-usage R94; this keeps the instruction-section half, the words divided and not changed in meaning, its state kept.

## R52

Record before 2026-12-24: (assumed, from c3c3899, serves UC2, UC2.4)

Source, moved from the retro spec's References on 2026-12-24 (finding F19): research topic .research/agent-self-improvement-papers-nov-2026/conclusion.md, verdict items 3 and 5.

Revised by a subagent on 2026-12-24 from the Council's words: "a lot of the harnesses already report that. So we might not need to include that in the retro skill, but maybe not. Maybe it's still valuable to keep that, but keep it optional." and "agree with your recommendation", the recommendation being P15: usage tracking (R51, R52) and proposing deletion for disuse (R53) are optional, off unless the retro setting turns them on; R70 still applies when on. The wording is the agent's. Updated through the command: text; added sdd.decided-by Council 2026-12-24.

Council 2026-12-24, Q30 O2 with P17 ("yes"): the statement carries the Council's answers given this session (see its earlier paragraphs), so its state is raised to directed. Updated through the command: state assumed to directed.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.from UC2.4 became prune#UC1.4; sdd.serves UC2 became prune#UC1.

Moved through the command from .agents/spec/retro/retrospective/README.md#R52 to .agents/spec/retro/prune/spec.md#R5; sdd.from prune#UC1.4 became UC1.4; sdd.serves prune#UC1 became UC1.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R5 to R52.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Round-11 cold judge (claude-sonnet-5-6), finding F121 (C6): cites E73, a declined usage instruction that is not proposed again whatever the evidence. And F124: Council 2026-12-25, Q46 O1 (a statement takes the state of its weakest part): the proposal and the never-again parts rest on the agent's wording confirmed only by a bare yes (P17), so the state is accepted.

## R53

Record before 2026-12-24: (assumed, from c3c3899, serves UC2, UC2.3)

Revised by a subagent on 2026-12-24 to settle round-1 readiness finding F17 (verdicts.md); the wording is the agent's, not the owner's. Updated through the command: text.

Source, moved from the retro spec's References on 2026-12-24 (finding F19): research topic .research/agent-self-improvement-papers-nov-2026/conclusion.md, verdict items 3 and 5.

Revised by a subagent on 2026-12-24 from the Council's words: on the gap the Council found in R51/R53, "What if the harness itself is sparsely used? In that case, you may flag all the skills has no one used in 90 days." and "agree with your recommendation", the recommendation being P14: a skill counts as unused only when it has had no load in 90 days and no load in its last 20 sessions where it was available to load (20 is a starting number), combined with the per-item counting of Q24 (O1). The wording is the agent's. Also from the Council's answer to Q24 (O1: count the 90 days from when each item was first seen): the Council said "ok with others", accepting the recommended option. The wording is the agent's. Updated through the command: text; added sdd.decided-by Council 2026-12-24.

Council 2026-12-24 answered Q35 with O1: P14's 20-session condition applies to instruction sections as well as skills. The wording is the agent's. Updated through the command: text.

Council 2026-12-24, Q30 O2 with P17 ("yes"): the statement carries the Council's answers given this session (see its earlier paragraphs), so its state is raised to directed. Updated through the command: state assumed to directed.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.from UC2.3 became prune#UC1.3; sdd.serves UC2 became prune#UC1.

Moved through the command from .agents/spec/retro/retrospective/README.md#R53 to .agents/spec/retro/prune/spec.md#R6; sdd.from prune#UC1.3 became UC1.3; sdd.serves prune#UC1 became UC1.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R6 to R53.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-24, round-3 card F71 O1 and F72 O1 (the owner answered "ok" to P23 and the recommended option on all nine round-3 cards): unused only after 90 days of tracking from its first run, not from old transcripts; a declined deletion comes back only after another 90 days and 20 sessions with no use, counted after the decline. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, Q44 O1 ("yes"): under sdd 0.10.0, a statement whose record shows only the Council's bare ok to a proposal is accepted. Part of this statement's behavior rests only on an "ok", "yes", or "approve" to a recommended option (see the paragraphs above), so its state goes from decided to accepted.

Round-11 cold judge (claude-sonnet-5-6), finding F120 (C5): cites E72, a declined no-use deletion whose span has not passed again.

Council 2026-12-25, P31 ("yes to both"): the skill half moves to skill-usage R95; this keeps the instruction-section half, the words divided and not changed in meaning, its state kept.

Round-15 cold judge (claude-sonnet-5-6), finding F137 (C6): cites E80, a section not yet unused.

## R70

Added by a subagent on 2026-12-24 to settle round-1 readiness finding F17 (verdicts.md); assumed, with no owner words behind it.

Revised by a subagent on 2026-12-24 to settle round-2 judge finding F23 (verdicts.md); the wording is the agent's, not the owner's. Updated through the command: text.

Revised by a subagent on 2026-12-24 to settle round-3 judge finding F30 (verdicts.md); the wording is the agent's, not the owner's. Updated through the command: text.

Decision by the Council on 2026-12-24, Q31 (O1, generalized): the Council said "check transcript, generalize to all harnesses, not only claude code", and of the option's "before the build" asked "\"before the build\"? Not following." Before the skill is built, real session transcripts of each harness the spec supports are checked for whether they record skill loads, and the result is linked from the retro spec's References; a separate research task produces it. The statement itself is unchanged: it stays the runtime guard. Updated through the command: added sdd.decided-by Council 2026-12-24.

Revised by a subagent on 2026-12-24 as an agent's decision: an inferred record covers nothing, because the research does not support reading the absence of a load record in Codex or Cursor as non-use, and a wrong deletion costs more than a withheld one. Consequence: where such a harness has sessions in the repository, no skill is proposed for having no use. Source (outside the project root, so it cannot be an sdd.from item): research topic .research/skill-usage-records/conclusion.md: a skill load is recorded, inferred from a read of the skill's file, or unknown, and no harness records which instruction section was read. Updated through the command: text.

Council 2026-12-24, Q43 O1 ("yes" to the recommended option): keep that a harness whose record shows skill loads only as inferred or unknown covers none of the 90 days, so a repository with such sessions gets no skill proposed for having no use. Text unchanged; state raised to directed (P17). Updated through the command: state assumed to directed.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.serves UC2.5 became prune#UC1.5.

Moved through the command from .agents/spec/retro/retrospective/README.md#R70 to .agents/spec/retro/prune/spec.md#R7; sdd.serves prune#UC1.5 became UC1.5.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R7 to R70.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, Q44 O1 ("yes"): under sdd 0.10.0, a statement whose record shows only the Council's bare ok to a proposal is accepted. Part of this statement's behavior rests only on an "ok", "yes", or "approve" to a recommended option (see the paragraphs above), so its state goes from decided to accepted.

Council 2026-12-25, P31 ("yes to both"): the skill half moves to skill-usage R96; this keeps the instruction-section half, the words divided and not changed in meaning, its state kept.

Council 2026-12-25: asked "Do you accept O1 for Q58, Q59 and Q60, and may the pod settle further edge cases itself within the D2 limits?", answered "yes, accept all, and let the pod settle edge cases." and "start splitting up between feature spec versus implementation spec", with mechanics extracted "into scripts" and "captured in test". R73 moved to the script spec (E28).

Council 2026-12-25: asked "Do you accept O1 for Q58, Q59 and Q60, and may the pod settle further edge cases itself within the D2 limits?", answered "yes, accept all, and let the pod settle edge cases." and "start splitting up between feature spec versus implementation spec", with mechanics extracted "into scripts" and "captured in test". R73 stays in the feature spec: the skill-usage spec, which is out of bounds, cites it.

Council 2026-12-28, prune Q61: asked whether this applies only with usage tracking on, the owner answered "If we can detect it, yes, mention it." The case with tracking off is a criterion of its own.

## R73

Added by a subagent on 2026-12-24 to settle round-2 judge finding F23; assumed, with no owner words behind it.

Renumbered through the command from R71 to R73.

Revised by a subagent on 2026-12-24 to settle round-3 judge finding F30 (verdicts.md); the wording is the agent's, not the owner's. Updated through the command: text.

Revised by a subagent on 2026-12-24 from the Council's words: "a lot of the harnesses already report that. So we might not need to include that in the retro skill, but maybe not. Maybe it's still valuable to keep that, but keep it optional." and "agree with your recommendation", the recommendation being P15: usage tracking (R51, R52) and proposing deletion for disuse (R53) are optional, off unless the retro setting turns them on; R70 still applies when on. The wording is the agent's. Updated through the command: text; added sdd.decided-by Council 2026-12-24.

Decision by the Council on 2026-12-24, Q31 (O1, generalized): the Council said "check transcript, generalize to all harnesses, not only claude code", and of the option's "before the build" asked "\"before the build\"? Not following." Before the skill is built, real session transcripts of each harness the spec supports are checked for whether they record skill loads, and the result is linked from the retro spec's References; a separate research task produces it. The statement itself is unchanged: it stays the runtime guard.

Revised by a subagent on 2026-12-24 as an agent's decision: three values replace a yes or no, and no statement implies a harness records which section was read. Source (outside the project root, so it cannot be an sdd.from item): research topic .research/skill-usage-records/conclusion.md: a skill load is recorded, inferred from a read of the skill's file, or unknown, and no harness records which instruction section was read. Updated through the command: text.

Council 2026-12-24, Q30 O2 with P17 ("yes"): the statement carries the Council's answers given this session (see its earlier paragraphs), so its state is raised to directed. Updated through the command: state assumed to directed.

Council 2026-12-24, round-2 card F49 O1 (split the usage tracking out of the retrospective spec): cites the prune pass's counting edge E61 in place of the shared read edge E2, so the criterion moves with its use case; no behavior changes. Updated through the command: text. Updated through the command: text.

UC2 was moved through the command to .agents/spec/retro/prune/spec.md#UC1: sdd.serves UC2 became prune#UC1.

Moved through the command from .agents/spec/retro/retrospective/README.md#R73 to .agents/spec/retro/prune/spec.md#R8; sdd.serves prune#UC1 became UC1.

Council 2026-12-24, round-2 card F49 O1 (split): IDs are shared across the retro family and never reused (self-improve#8 Q10), so the moved statement takes back its ID from the retrospective spec. Renumbered through the command from R8 to R73.

Council 2026-12-24, round-2 card F49 O1 (split): the use case this criterion cites was renumbered by the move to its child spec; the citation in the text follows. No behavior changes. Updated through the command: text. Updated through the command: text.

Council 2026-12-24, P23 (the owner answered "ok" to P23 and the recommended option on all nine round-3 cards): apply the round-3 judge's wording fixes to settled statements, which change no behavior. Finding F77 (V8): inline rationale removed. Updated through the command: text. Updated through the command: text.

Council 2026-12-25, Q46 O1 (the owner answered "yes" to P29 and the recommended option on Q45 to Q48): a statement takes the state of its weakest part. Finding F108: its three record values were the agent's, confirmed only by the bare P17 yes, so it is accepted.

Council 2026-12-25, P31 ("yes to both"): the skill half moves to skill-usage R97; this keeps the instruction-section half, the words divided and not changed in meaning, its state kept.

## R86

Round-3 cold judge (claude-sonnet-5-6), finding F74 (C6): an unanswered deletion or usage instruction kept waiting could be put twice, once waiting and once found anew. Assumed by the agent; no Council words.

IDs are shared across the retro family and never reused (self-improve#8 Q10); the file's next ID, R76, is the retrospective spec's, so it takes the family's next. Renumbered through the command from R76 to R86.

Round-4 cold judge (claude-sonnet-5-6), finding F86 (C7): the graph now has the branch E63 for a proposal already waiting, and the criterion cites it. Updated through the command: text. Updated through the command: text.

Round-5 cold judge (claude-sonnet-5-6), finding F93 (C5): "put once" could not hold in an unattended run and read as overriding R16. Updated through the command: text. Updated through the command: text.

## R87

Round-3 cold judge (claude-sonnet-5-6), finding F76 (C6): only a due check (due R35) handled an invalid or unreadable usage-tracking layer; a run now follows the same fallback. Assumed by the agent, by analogy with R35.

Council 2026-12-25, P27 ("yes"): close the holes between the decision graph and the criteria; the criterion now cites E67. No behavior changes.

## R91

Council 2026-12-25, round-8 card F113 O1 ("ok" to the recommended option): a handed-over deletion comes back only on newer evidence, as R63 and R80 treat other hand-overs and declined deletions.

Round-9 cold judge (claude-sonnet-5-6), finding F117 (C6): cites the graph branch E70 for a deletion handed over before with no newer evidence.

## R92

Round-10 cold judge (claude-sonnet-5-6), finding F118 (C7): UC1.2 had no criterion in this spec and the graph no edge for a declined deletion; this points to R80 and R53, which settle it, without restating them. Assumed: the wording is the agent's.

Round-11 cold judge (claude-sonnet-5-6), finding F120 (C5): cites E72 for the no-use case it points to.

## R98

Council 2026-12-25, round-15 card F138 O1 ("ok" to the recommended option): one repository's code or checks cannot show that a line is wrong everywhere.

Council 2026-12-25, round-16 card F139 O1 and P34 ("ok" to both): only the user tier is left alone, and the rule is limited to the prune pass, so a revert (R7) is not barred (finding F140).

Council 2026-12-25, P35 ("yes", shown both wordings in full): the clause restating the user tier is dropped, since K22 defines it (finding F141).

## R24.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R25.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R26.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R51.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R51.2

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R52.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R53.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R53.2

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R70.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R70.2

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R73.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R73.2

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R86.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R87.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R91.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R92.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R98.1

Derived from how the retro skill was split into the skill and its script, by the code-controller Write of 2026-12-25.

## R51.3

Added by the code-controller Write of 2026-12-25 for the run commands the script gained.

## R70.3

Added by the code-controller Write of 2026-12-25 for what moved into the script.

## R73.3

Added by the code-controller Write of 2026-12-25 for what moved into the script.

## R87.2

Added by the code-controller Write of 2026-12-25 for what moved into the script.

## R99

Council 2026-12-28, prune Q61: "If we can detect it, yes, mention it." The run reads usage tracking from the setting, so it can detect it; which sections went unused it cannot, since uses are counted only while tracking is on.

Council 2026-12-28, Q62 (put as Q11 in the session): asked "When usage tracking is off, should every report include the line 'Unused sections were not checked: usage tracking is off'?", the owner answered "q11 o1", O1 being "yes, so nobody takes silence to mean every section is in use".

Reworded 2026-12-28 to the line the owner chose in Q11.

## R100

Written 2026-12-28 by an agent on the judge's last round: R99 says every run's report, and two readers differed on a run for one lesson. The options were to include it or leave it out; included, since the owner answered yes to every report.

Council 2026-12-28: asked "Do you confirm G1 to G9 and S1 to S13, or want any changed?", answered "q2 agree". S10 (Q63), confirming all recommended; the owner saw a one-line summary of each.

## R99.1

- Written 2026-12-28 with the change that added or first built R99.

## R100.1

- Written 2026-12-28 with the change that added or first built R100.
