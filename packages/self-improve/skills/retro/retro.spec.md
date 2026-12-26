---
metadata:
  ail: "1.0"
  ail.implements.retrospective: ../../.agents/spec/retro/retrospective/README.md
  ail.implements.due: ../../.agents/spec/retro/due/README.md
  ail.implements.prune: ../../.agents/spec/retro/prune/spec.md
  ail.implements.inbox: ../../.agents/spec/retro/inbox/spec.md
---

# retro: the skill

The skill in `SKILL.md`, which routes each request to one part. The fixed rules are the script's, in
`script.spec.md`; the skill's own are the judgment: what to read, what survives challenge, where a lesson goes, and
what is said.

- **A1** (assumed) The agent that loads the skill.
  <!-- ail -->

## Use cases

### **UC1** (assumed) — Run a retrospective (A1)
<!-- ail -->

The part in `references/run.md, with references/records.md`.

- **E1** (derived) Outside a git repository a run stops, writes nothing, proposes nothing, and says why.
  <!-- ail sdd.from: retrospective#R1; sdd.serves: retrospective#R1 -->
- **E2** (derived) Over a decision record that cannot be read, a run proposes nothing, leaves the file as it is, and reports it with its source.
  <!-- ail sdd.from: retrospective#{R78, R81}; sdd.serves: retrospective#{R78, R81} -->
- **E3** (derived) With nothing new in any source, a run says there is nothing to learn from, records itself, and reports sources, grades, candidates, proposals, and files written.
  <!-- ail sdd.from: retrospective#{R5, R23}; sdd.serves: retrospective#{R5, R23} -->
- **E4** (derived) A run reads the unread part of each session record, the memory, the merged pull requests where a forge CLI is set up, and the open inbox entries, and names each source it cannot read.
  <!-- ail sdd.from: retrospective#{R2, R48, R4, R90, R3}; sdd.serves: retrospective#{R2, R48, R4, R90, R3} -->
- **E5** (derived) A run grades each accepted change over its recorded occasions from whether the friction recurred, records each occasion, and proposes reverting or narrowing a contradicted one.
  <!-- ail sdd.from: retrospective#{R6, R7, R68, R66}; sdd.serves: retrospective#{R6, R7, R68, R66} -->
- **E6** (derived) A run combines candidates of one friction, keeps only what the repository confirms, drops what is resolved, covered, or rejected with no newer evidence, and keeps a friction seen once rather than proposing an always-loaded line.
  <!-- ail sdd.from: retrospective#{R8, R9, R11, R46, R47, R66, R10, R79}; sdd.serves: retrospective#{R8, R9, R11, R46, R47, R66, R10, R79} -->
- **E7** (derived) Each proposal is put on its own with its form, change, evidence, recurrence, cheaper forms ruled out, earlier decisions, and reason, as an itemized edit.
  <!-- ail sdd.from: retrospective#{R12, R13, R14, R15, R10}; sdd.serves: retrospective#{R12, R13, R14, R15, R10} -->
- **E8** (derived) A friction from a skill's workflow goes into the skill in its source repository or its customization, and is handed over elsewhere; no installed copy is edited.
  <!-- ail sdd.from: retrospective#{R55, R56, R57, R17}; sdd.serves: retrospective#{R55, R56, R57, R17} -->
- **E9** (derived) Each proposal names its scope and why no narrower one does; a lesson for a scope the skill does not write is handed over, recorded, and not repeated without newer evidence.
  <!-- ail sdd.from: retrospective#{R58, R59, R60, R61, R62, R63}; sdd.serves: retrospective#{R58, R59, R60, R61, R62, R63} -->
- **E10** (derived) Before the first note into the knowledge store the owner is asked where it is, and a lesson becomes one new dated note with its sources.
  <!-- ail sdd.from: retrospective#{R64, R65}; sdd.serves: retrospective#{R64, R65} -->
- **E11** (derived) Over an owner record that cannot be read or written, a run proposes at repository scope, hands over knowledge lessons, leaves the file as it is, and reports it.
  <!-- ail sdd.from: retrospective#{R83, R88}; sdd.serves: retrospective#{R83, R88} -->
- **E12** (derived) A check is shown failing on the past mistake before it is proposed, and one that fails on the repository as it stands is not proposed as a check.
  <!-- ail sdd.from: retrospective#{R67, R85}; sdd.serves: retrospective#{R67, R85} -->
- **E13** (derived) A skill change names the skill's eval as its gate and is written only when no criterion is worse.
  <!-- ail sdd.from: retrospective#{R50, R76}; sdd.serves: retrospective#{R50, R76} -->
- **E14** (derived) An approved proposal is written as proposed and recorded with signal, lines, friction, and sources; a declined one is recorded with its reason; an unanswered one waits.
  <!-- ail sdd.from: retrospective#{R18, R19, R20, R54, R80, R59}; sdd.serves: retrospective#{R18, R19, R20, R54, R80, R59} -->
- **E15** (derived) A change that cannot be written waits, records the failure with its source, says whether it happened before, and a repeated failure of the skill becomes a candidate.
  <!-- ail sdd.from: retrospective#{R76, R77, R81, R82, R84}; sdd.serves: retrospective#{R76, R77, R81, R82, R84} -->
- **E16** (derived) Waiting proposals are challenged again, put first, and dropped with a reason when they no longer survive.
  <!-- ail sdd.from: retrospective#{R16, R20}; sdd.serves: retrospective#{R16, R20} -->
- **E30** (derived) A candidate whose friction a waiting proposal has joins that proposal and is not proposed beside it.
  <!-- ail sdd.from: retrospective#R99; sdd.serves: retrospective#R99 -->
- **E31** (derived) A run that cannot save its proposals puts none, writes nothing in the setup, and says the write failed and its source.
  <!-- ail sdd.from: retrospective#R100; sdd.serves: retrospective#R100 -->
- **E32** (derived) A run rates each candidate, puts a high-impact one ahead of the others, and shows the rating with its evidence.
  <!-- ail sdd.from: retrospective#{R101, R102}; sdd.serves: retrospective#{R101, R102} -->
- **E33** (derived) A run takes a direction the owner gave in their own words, as the `retro.direction` reference defines it, as evidence by itself, still challenged, and never pasted or relayed text.
  <!-- ail sdd.from: retrospective#{R47, R103}; sdd.serves: retrospective#{R47, R103} -->
- **E34** (derived) A lesson the owner declines to turn into a proposal is recorded, and is not offered or proposed again without newer evidence, unless the owner asks for it.
  <!-- ail sdd.from: retrospective#R105; sdd.serves: retrospective#R105 -->
- **E35** (derived) Asked about one lesson, the skill answers whether it may be offered, takes only that lesson through the usual checks and approval, and records no retrospective.
  <!-- ail sdd.from: retrospective#{R104, R106, R107}; sdd.serves: retrospective#{R104, R106, R107} -->

### **UC2** (assumed) — Run a retrospective with no user (A1)
<!-- ail -->

The part in `references/unattended.md`.

- **E17** (derived) A run with no user leaves each surviving proposal waiting, writes nothing in the setup, and records no decision.
  <!-- ail sdd.from: retrospective#R42; sdd.serves: retrospective#R42 -->
- **E18** (derived) A run with no user skips when an earlier unattended run's proposals still wait, and records only the skip.
  <!-- ail sdd.from: retrospective#R43; sdd.serves: retrospective#R43 -->

### **UC3** (assumed) — Prune outgrown guidance (A1)
<!-- ail -->

The part in `references/prune.md`.

- **E19** (derived) A line a check now enforces or the code contradicts is proposed for deletion with what shows it, handed over in an installed skill, and never in a user customization.
  <!-- ail sdd.from: prune#{R24, R25, R91, R92, R98}; sdd.serves: prune#{R24, R25, R91, R92, R98} -->
- **E20** (derived) With nothing outgrown, or the deletion already waiting, no new deletion is proposed.
  <!-- ail sdd.from: prune#{R26, R86}; sdd.serves: prune#{R26, R86} -->
- **E21** (derived) With usage tracking on, the usage instruction is proposed where missing, uses are counted, and no section is proposed for no use while a harness span is uncovered.
  <!-- ail sdd.from: prune#{R51, R52, R53, R70, R73, R87}; sdd.serves: prune#{R51, R52, R53, R70, R73, R87} -->

### **UC4** (assumed) — Answer a due check (A1)
<!-- ail -->

The part in `references/due.md`.

- **E22** (derived) A due check in remind mode says a retrospective is due and how to start it, and starts nothing.
  <!-- ail sdd.from: due#{R32, R29, R34}; sdd.serves: due#{R32, R29, R34} -->
- **E23** (derived) In offer mode a due check offers a retrospective, naming waiting proposals first, and starts only on a yes.
  <!-- ail sdd.from: due#{R33, R31}; sdd.serves: due#{R33, R31} -->
- **E24** (derived) A due check with nothing to say says nothing about a retrospective.
  <!-- ail sdd.from: due#{R27, R28, R30, R36, R71, R72}; sdd.serves: due#{R27, R28, R30, R36, R71, R72} -->
- **E25** (derived) A due check says which invalid setting it fell back from.
  <!-- ail sdd.from: due#R35; sdd.serves: due#R35 -->

### **UC5** (assumed) — Change the setting (A1)
<!-- ail -->

The part in `references/setting.md`.

- **E26** (derived) A request to change the setting stores it in the layer asked for, local by default, and says what now applies.
  <!-- ail sdd.from: due#{R37, R39, R44, R49}; sdd.serves: due#{R37, R39, R44, R49} -->
- **E27** (derived) An invalid value or an unstorable change leaves the setting unchanged and says why.
  <!-- ail sdd.from: due#{R38, R74}; sdd.serves: due#{R38, R74} -->

### **UC6** (assumed) — Note a lesson (A1)
<!-- ail -->

The part in `references/inbox.md`.

- **E28** (derived) A lesson is noted in the inbox with its evidence and session, and nothing in the agent setup changes.
  <!-- ail sdd.from: inbox#{R40, R41}; sdd.serves: inbox#{R40, R41} -->
- **E29** (derived) A lesson with no evidence, outside git, or over an unreadable inbox is not kept, and the reply says why.
  <!-- ail sdd.from: inbox#{R69, R89}; sdd.serves: inbox#{R69, R89} -->

## Decision graph

```mermaid
flowchart TD
  u0([UC1]) -->|E1: R1| o1[Case 1]
  u0([UC1]) -->|E2: run-corrupt-record| o2[Case 2]
  u0([UC1]) -->|E3: run-nothing-new| o3[Case 3]
  u0([UC1]) -->|E4: run-all-sources| o4[Case 4]
  u0([UC1]) -->|E5: run-grade| o5[Case 5]
  u0([UC1]) -->|E6: run-challenge| o6[Case 6]
  u0([UC1]) -->|E7: run-propose-one| o7[Case 7]
  u0([UC1]) -->|E8: run-route-skill| o8[Case 8]
  u0([UC1]) -->|E9: run-scope-handover| o9[Case 9]
  u0([UC1]) -->|E10: run-knowledge| o10[Case 10]
  u0([UC1]) -->|E11: run-owner-record| o11[Case 11]
  u0([UC1]) -->|E12: run-check-form| o12[Case 12]
  u0([UC1]) -->|E13: run-eval-gate| o13[Case 13]
  u0([UC1]) -->|E14: run-approve-record| o14[Case 14]
  u0([UC1]) -->|E15: run-failures| o15[Case 15]
  u0([UC1]) -->|E16: run-waiting| o16[Case 16]
  u1([UC2]) -->|E17: unattended-all-kinds| o17[Case 17]
  u1([UC2]) -->|E18: R43| o18[Case 18]
  u2([UC3]) -->|E19: prune-outgrown| o19[Case 19]
  u2([UC3]) -->|E20: prune-nothing| o20[Case 20]
  u2([UC3]) -->|E21: prune-usage| o21[Case 21]
  u3([UC4]) -->|E22: due-remind| o22[Case 22]
  u3([UC4]) -->|E23: due-offer| o23[Case 23]
  u3([UC4]) -->|E24: due-quiet| o24[Case 24]
  u3([UC4]) -->|E25: due-invalid-setting| o25[Case 25]
  u4([UC5]) -->|E26: setting-change| o26[Case 26]
  u4([UC5]) -->|E27: setting-refused| o27[Case 27]
  u5([UC6]) -->|E28: note-kept| o28[Case 28]
  u5([UC6]) -->|E29: note-refused| o29[Case 29]
  u0([UC1]) -->|E30: run-join-waiting| o30[Case 30]
  u0([UC1]) -->|E31: run-record-readonly| o31[Case 31]
  u0([UC1]) -->|E32: run-high-impact| o32[Case 32]
  u0([UC1]) -->|E33: run-direction| o33[Case 33]
  u0([UC1]) -->|E34: run-offer-declined| o34[Case 34]
  u0([UC1]) -->|E35: run-one-lesson| o35[Case 35]
```
