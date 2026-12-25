---
metadata:
  ail: "1.0"
---

# prune

(assumed) A retrospective proposes deleting guidance that a check now enforces, that the code contradicts, or that no session has used over a long tracked span.
<!-- ail -->

The terms of the parent project spec, [retro](../README.md), hold here.

How a proposal is put, answered, written, and recorded, a write that fails, and a run with no user follow the [retrospective spec](../retrospective/README.md): R12, R16, R18 to R20, R42, R76, and R80.

## Use cases

The decision graph is in [graph.md](./graph.md).

### **UC1** (assumed) — Prune outgrown guidance (A1.4, A4.1)
<!-- ail -->

- Trigger (assumed) a retrospective runs.
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `prune`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Skill (primary): `/self-improve:retro`, as part of each run.
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) the repository's instruction files, skills, and the standards a reviewer reads, its checks, its code, the retro setting's usage tracking, and the uses the decision record has counted.
  <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24 -->
- Success (assumed) each instruction that a check now enforces, or that the code contradicts, is proposed for deletion on its own, with the check or the code that shows it, or handed over where it is in a skill installed from elsewhere; with usage tracking on, so is each skill or instruction section unused over a long tracked span, with the usage that shows it, except that a skill installed with others is proposed only as the removal of that whole install once every skill it brings is unused (R93); and where the usage instruction is missing, it is proposed.
  <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24 -->
- Extensions (assumed):
  - **UC1.1** (assumed) Nothing is outgrown: no deletion proposed.
    <!-- ail sdd.from: a482967 -->
  - **UC1.2** (assumed) The owner declines a deletion: the instruction is kept, the rejection recorded with its reason, and the deletion proposed again only on evidence newer than the decline; for one for having no use, only once its 90 days and 20 sessions with no use have passed again after the decline.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
  - **UC1.3** (accepted) A skill or instruction section was first seen, or uses of its kind have been counted, less than 90 days ago, or it has been available in fewer than 20 counted sessions: it is not proposed for having no use.
    <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24 -->
  - **UC1.4** (assumed) The owner declined the usage instruction in an earlier run: it is not proposed again, and instruction
    sections are never proposed for having no use.
    <!-- ail sdd.from: c3c3899 -->
  - **UC1.5** (assumed) The counted span is not fully covered for a harness, by uses that can be traced: nothing of that kind is proposed for having no use.
    <!-- ail -->
  <!-- ail sdd.from: a482967 -->

## Criteria

- **R24** (accepted) An instruction line, in an instruction file, a standard a reviewer reads, or a skill whose source is in this repository, whose rule a check in the repository now enforces is proposed for deletion, with that check named; in a skill installed from elsewhere, the deletion is handed over as R56 says. (UC1, E16, E69)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R25** (accepted) An instruction line, in an instruction file, a standard a reviewer reads, or a skill whose source is in this repository, that the repository's code contradicts, such as one naming a file or command that no longer exists, is proposed for deletion, with what contradicts it named; in a skill installed from elsewhere, the deletion is handed over as R56 says. (UC1, E16, E69)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R26** (approved) A run that finds no outgrown guidance proposes no deletion. (UC1.1, E17)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.1 -->
- **R51** (accepted) With usage tracking on, a run counts each use (K19) in the sessions it reads and adds it to the decision record, with the counted sessions each skill and instruction section was available to load in, and records when a run with usage tracking on first saw each skill and instruction section; a counted use stays counted after the harness's transcript of it expires. A read of a skill's file counts as a load where the harness's record shows that load no other way. A use of an instruction section is counted only from what the agent names under the usage instruction (K20). Counting of skill uses begins with the first run that counts them; instruction-section uses, and the sessions an instruction section counts as available to load in, are counted only on days the usage instruction is in the always-loaded instructions, and other days are not counted. With usage tracking off, a run counts no use. (UC1, E61, E62)
  <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R52** (accepted) A run with usage tracking on, whose repository's always-loaded instructions lack the usage instruction, proposes adding it, on its own and with its reason, unless the owner declined it in an earlier run; once declined, it is not proposed again. With usage tracking off, it is not proposed. (UC1, UC1.4, E42, E73)
  <!-- ail sdd.from: c3c3899, UC1.4; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R53** (accepted) With usage tracking on, a skill or instruction section of the repository is proposed for deletion on its own for having no use only when it was first seen at least 90 days ago, the first run that counted uses of its kind ran at least 90 days ago, uses of its kind have been counted for all of the last 90 days with at least one session in them read, no use of it was counted in those days, it has been available to load in at least 20 counted sessions, and no use of it was counted in the last 20 of them. Once the owner declined its deletion, it is proposed again only when all of this holds over days and sessions counted after the decline. R70 can still withhold it. The proposal gives its count and the span it covers, and describes it as not cited rather than as not followed. (UC1, UC1.2, UC1.3, E41, E72)
  <!-- ail sdd.from: c3c3899, UC1.3; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R70** (accepted) A run proposes no deletion of a skill, or of an instruction section, for having no use unless, for every harness whose session record for this repository a run has found, readable or not, the whole 90 days is covered (R73) by a record that would show a use of that kind (R51) had there been one. For a skill, that is a record that shows skill loads as recorded: one where they are inferred or unknown covers none of the span, though a use it does show is counted. For an instruction section, it is a record that shows what the agent named under the usage instruction (K20). The report names the harness or the uncovered span as the reason. (UC1.5, E52)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.5 -->
- **R73** (accepted) A run with usage tracking on records in the decision record, for each harness, the span of time whose sessions it read, whether that harness's record would show a skill load had there been one, as recorded (every load shows as a load), inferred (some or all loads show only as a read of the skill's file), or unknown, and whether it would show what the agent named under the usage instruction (K20). The span starts where the last covered one ended only when the record still reaches back that far, and otherwise at the oldest session still there, leaving a gap that is not covered. Time whose sessions were read with usage tracking off is not covered. (UC1, E61)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R75** (accepted) With usage tracking on, a run counts each harness's skill loads from its session record, whether or not the harness also reports its skill usage. A use such a report shows is added where the report names a session of this repository whose record does not already show that use; a use it ties to no session, gives no date, or counts across repositories, is not counted. A report is never evidence that a skill was not used: what it leaves out, or lists as unused, removes no use and covers no span (R73). (UC1, E61)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R86** (assumed) A prune pass does not propose again a deletion, or the usage instruction, that is already a waiting proposal; it stays the one waiting proposal, handled as R16 says. (UC1, E63)
  <!-- ail sdd.serves: UC1 -->
- **R87** (assumed) A run that finds the retro setting's usage tracking invalid, or a layer of it it cannot read, takes it from the next layer and then the default, as a due check does, and its report says so. (UC1, E67)
  <!-- ail sdd.serves: UC1 -->
- **R91** (accepted) A deletion handed over for a skill installed from elsewhere (R24, R25) is not handed over again unless evidence dated after the hand-over, such as a new check or a code change, shows it. (UC1, E69, E70)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R92** (assumed) A deletion the owner declined is proposed again only as retrospective R80 says, and a deletion for having no use only as R53 says. (UC1.2, E71, E72)
  <!-- ail sdd.serves: UC1.2 -->
- **R93** (accepted) For a skill installed in this repository from elsewhere that is unused as R53 says, the deletion proposed is the removal of the repository's install of it, its entry or its copy; nothing inside the skill is edited (R56). Where the skill was installed as part of a plugin or package that brings other skills, its removal is proposed only when every skill that install brings is unused as R53 says, and then as the removal of the whole install. (UC1, E41, E74)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->

## Open questions

None yet.
