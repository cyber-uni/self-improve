---
metadata:
  ail: "0.1"
  ail.implements.reflection: ../../.agents/spec/reflect/reflection/README.md
  ail.implements.due: ../../.agents/spec/reflect/due/README.md
  ail.implements.prune: ../../.agents/spec/reflect/prune/spec.md
  ail.implements.inbox: ../../.agents/spec/reflect/inbox/spec.md
  ail.implements.reflect: ../../.agents/spec/reflect/README.md
  ail.implements.skill-usage: ../../.agents/spec/reflect/skill-usage/spec.md
---

# reflect: the skill

The skill in `SKILL.md`, which routes each request to one part. The fixed rules are the script's, in
`script.spec.md`; the skill's own are the judgment: what to read, what survives challenge, where a lesson goes, and
what is said.

- **A1** (assumed) The agent that loads the skill.
  <!-- ail -->

## Use cases

### **UC1** — Run a reflection (A1)
<!-- ail -->
(assumed)

The part in `references/run.md, with references/records.md`.

- **E1** (derived) Outside a git repository a run stops, writes nothing, proposes nothing, and says why.
  <!-- ail sdd.from: reflection#R1; sdd.serves: reflection#R1 -->
- **E2** (derived) Over a decision record that cannot be read, a run proposes nothing, leaves the file as it is, and reports it with its source.
  <!-- ail sdd.from: reflection#{R78, R81}; sdd.serves: reflection#{R78, R81} -->
- **E3** (derived) With nothing new in any source, a run says there is nothing to learn from, records itself, and reports sources, grades, candidates, proposals, and files written.
  <!-- ail sdd.from: reflection#{R5, R23}; sdd.serves: reflection#{R5, R23} -->
- **E4** (derived) A run reads the unread part of each session record, the memory, the merged pull requests where a forge CLI is set up, and the open inbox entries, and names each source it cannot read.
  <!-- ail sdd.from: reflection#{R2, R48, R4, R90, R3}; sdd.serves: reflection#{R2, R48, R4, R90, R3} -->
- **E5** (derived) A run grades each accepted change over its recorded occasions from whether the friction recurred, records each occasion, and proposes reverting or narrowing a contradicted one.
  <!-- ail sdd.from: reflection#{R6, R7, R68, R66}; sdd.serves: reflection#{R6, R7, R68, R66} -->
- **E6** (derived) A run combines candidates of one friction, keeps only what the repository confirms, drops what is resolved, covered, or rejected with no newer evidence, and keeps a friction seen once rather than proposing an always-loaded line.
  <!-- ail sdd.from: reflection#{R8, R9, R11, R46, R47, R66, R10, R79}; sdd.serves: reflection#{R8, R9, R11, R46, R47, R66, R10, R79} -->
- **E7** (derived) Each proposal is put on its own with its form, change, evidence, recurrence, cheaper forms ruled out, earlier decisions, and reason, as an itemized edit.
  <!-- ail sdd.from: reflection#{R12, R13, R14, R15, R10}; sdd.serves: reflection#{R12, R13, R14, R15, R10} -->
- **E8** (derived) A friction from a skill's workflow goes into the skill in its source repository or its customization, and is handed over elsewhere; no installed copy is edited.
  <!-- ail sdd.from: reflection#{R55, R56, R57, R17}; sdd.serves: reflection#{R55, R56, R57, R17} -->
- **E9** (derived) Each proposal names its scope and why no narrower one does; a lesson for a scope the skill does not write is handed over, recorded, and not repeated without newer evidence.
  <!-- ail sdd.from: reflection#{R58, R59, R60, R61, R62, R63}; sdd.serves: reflection#{R58, R59, R60, R61, R62, R63} -->
- **E10** (derived) Before the first note into the knowledge store the owner is asked where it is, and a lesson becomes one new dated note with its sources.
  <!-- ail sdd.from: reflection#{R64, R65}; sdd.serves: reflection#{R64, R65} -->
- **E11** (derived) Over an owner record that cannot be read or written, a run proposes at repository scope, hands over knowledge lessons, leaves the file as it is, and reports it.
  <!-- ail sdd.from: reflection#{R83, R88}; sdd.serves: reflection#{R83, R88} -->
- **E12** (derived) A check is shown failing on the past mistake before it is proposed, and one that fails on the repository as it stands is not proposed as a check.
  <!-- ail sdd.from: reflection#{R67, R85}; sdd.serves: reflection#{R67, R85} -->
- **E37** (derived) A run finds the repository's languages and tooling before it chooses a check, prefers a check that fits them, and where none fits recommends a widely used tool rather than a prose line.
  <!-- ail sdd.from: reflection#{R125, R126, R127}; sdd.serves: reflection#{R125, R126, R127} -->
- **E38** (derived) A check proposal says where the check runs, and an approved one adds its recommended tool, config, and lockfile entry and joins it to what already runs.
  <!-- ail sdd.from: reflection#{R17, R127, R128}; sdd.serves: reflection#{R17, R127, R128} -->
- **E13** (derived) A skill change names the skill's eval as its gate and is written only when no criterion is worse; an eval of a skill the change deletes whole is no gate, while those of skills that depend on it, and of other skills the change edits, still are.
  <!-- ail sdd.from: reflection#{R50, R76}; sdd.serves: reflection#{R50, R76} -->
- **E14** (derived) An approved proposal is written as proposed and recorded with signal, lines, friction, and sources; a declined one is recorded with its reason; an unanswered one waits.
  <!-- ail sdd.from: reflection#{R18, R19, R20, R54, R80, R59}; sdd.serves: reflection#{R18, R19, R20, R54, R80, R59} -->
- **E15** (derived) A change that cannot be written waits, records the failure with its source, says whether it happened before, and a repeated failure of the skill becomes a candidate.
  <!-- ail sdd.from: reflection#{R76, R77, R81, R82, R84}; sdd.serves: reflection#{R76, R77, R81, R82, R84} -->
- **E16** (derived) Waiting proposals are challenged again, put first, and dropped with a reason when they no longer survive.
  <!-- ail sdd.from: reflection#{R16, R20}; sdd.serves: reflection#{R16, R20} -->
- **E30** (derived) A candidate whose friction a waiting proposal has joins that proposal and is not proposed beside it.
  <!-- ail sdd.from: reflection#R99; sdd.serves: reflection#R99 -->
- **E31** (derived) A run that cannot save its proposals puts none, writes nothing in the setup, and says the write failed and its source.
  <!-- ail sdd.from: reflection#R100; sdd.serves: reflection#R100 -->
- **E32** (derived) A run rates each candidate, puts a high-impact one ahead of the others, and shows the rating with its evidence.
  <!-- ail sdd.from: reflection#{R101, R102}; sdd.serves: reflection#{R101, R102} -->
- **E33** (derived) A run takes a direction the owner gave in their own words, as the `reflect.direction` reference defines it, as evidence by itself, still challenged, and never pasted or relayed text.
  <!-- ail sdd.from: reflection#{R47, R103}; sdd.serves: reflection#{R47, R103} -->
- **E34** (derived) A lesson the owner declines to turn into a proposal is recorded, and is not offered or proposed again without newer evidence, unless the owner asks for it.
  <!-- ail sdd.from: reflection#R105; sdd.serves: reflection#R105 -->
- **E35** (derived) Asked about one lesson, the skill answers whether it may be offered, takes only that lesson through the usual checks and approval, and records no reflection.
  <!-- ail sdd.from: reflection#{R104, R106, R107}; sdd.serves: reflection#{R104, R106, R107} -->
- **E36** (derived) A run reads the listed sessions through the script, reports as read only what it read, and says what was not read.
  <!-- ail sdd.from: reflection#R123; sdd.serves: reflection#R123 -->
- **E39** (derived) A run stages and commits a change it wrote only when the owner directly asks, and never pushes, or commits a knowledge-store note; a change to the owner's user-tier settings in a git repository is treated the same way.
  <!-- ail from: reflection#R54, reflect#R54; sdd.serves: reflection#R54, reflect#R54 -->
- **E40** (derived) A revert or replacement is drawn against the lines as they stand, shows a hand edit to them, and removes it only on an approval that names removing it.
  <!-- ail from: reflection#R129; sdd.serves: reflection#R129 -->
- **E41** (derived) Before a recommended tool is approved, a run fetches no tool the repository lacks and runs none that would enforce the lesson: it looks for a tool the repository has, and suggests setting one up where none fits. It may run the tools it does its own work with that are already there.
  <!-- ail from: reflection#{R130, R143}; sdd.serves: reflection#{R130, R143} -->
- **E42** (derived) A proposal an unattended run dropped is proposed again on new evidence of its friction, with its earlier evidence counted.
  <!-- ail from: reflection#R113; sdd.serves: reflection#R113 -->
- **E43** (derived) A run gives a merged pull request with the session that did its work, and a memory file as a memory, so one occasion is counted once.
  <!-- ail from: reflection#R10; sdd.serves: reflection#R10 -->
- **E44** (derived) A contradicted note in the knowledge store is never reverted or edited: only a new note that supersedes it is proposed.
  <!-- ail from: reflection#R132; sdd.serves: reflection#R132 -->
- **E46** (derived) A waiting proposal for a lesson the owner declined to be offered, with no newer evidence, is not put, and is dropped and named, unless the owner approved it, the owner now asks for that lesson, or, with no user, its change is in the files.
  <!-- ail from: reflection#R134; sdd.serves: reflection#R134 -->
- **E47** (derived) With a user, a waiting proposal not yet approved whose whole change someone else made is not put, and the report names it; with no user, a waiting proposal whose change is in the files, whole or in part, is kept.
  <!-- ail from: reflection#R135; sdd.serves: reflection#R135 -->
- **E48** (derived) A check an approved proposal makes in a type checker's or compiler's settings is written there as one of the agent setup's checks.
  <!-- ail from: reflection#R136; sdd.serves: reflection#R136 -->
- **E49** (derived) A lesson about one package or folder is proposed into what guides work there only, unless a cheaper form would stop it; an instruction line in that folder's file is held to the same rules as any always-loaded line.
  <!-- ail from: reflection#R137; sdd.serves: reflection#R137 -->
- **E50** (derived) Where a run's script replies name the folder of the records to exclude, the run tells the owner that path.
  <!-- ail from: reflect#R55; sdd.serves: reflect#R55 -->
- **E51** (derived) A proposal names each merged pull request and memory that shows its friction, also one recurrence does not count.
  <!-- ail from: reflection#R144; sdd.serves: reflection#R144 -->
- **E52** (derived) A sighting is dated by when its friction was seen, not by when a pull request merged or a memory file changed, and that date decides whether it is newer than a rejection.
  <!-- ail from: reflection#{R144, R9}; sdd.serves: reflection#{R144, R9} -->
- **E75** (derived) A change nearly the same as one declined, reverted, or replaced is not proposed, however new the evidence of its friction, and the report names the earlier one with its harm or reason.
  <!-- ail from: reflection#{R175, R176, R177}; sdd.serves: reflection#{R175, R176, R177} -->
- **E76** (derived) A different change proposed for the friction of a failed one says what was tried, its harm or reason, and what is different.
  <!-- ail from: reflection#{R175, R176}; sdd.serves: reflection#{R175, R176} -->
- **E77** (derived) A change once declined, reverted, or replaced that the owner asks for is proposed, and the reply names the earlier decision with its harm or reason.
  <!-- ail from: reflection#R178; sdd.serves: reflection#R178 -->

### **UC2** — Run a reflection with no user (A1)
<!-- ail -->
(assumed)

The part in `references/unattended.md`.

- **E17** (derived) A run with no user leaves each surviving proposal waiting, writes nothing in the setup, and records no decision.
  <!-- ail sdd.from: reflection#R42; sdd.serves: reflection#R42 -->
- **E18** (derived) A run with no user never skips because proposals wait: it leaves the top three of those and its own waiting, and names in its report each one it dropped.
  <!-- ail sdd.from: reflection#R43; sdd.serves: reflection#R43 -->

### **UC3** — Prune outgrown guidance (A1)
<!-- ail -->
(assumed)

The part in `references/prune.md`.

- **E19** (derived) A line a check now enforces or the code contradicts is proposed for deletion with what shows it, handed over in an installed skill, and never in a user customization.
  <!-- ail sdd.from: prune#{R24, R25, R91, R92, R98}; sdd.serves: prune#{R24, R25, R91, R92, R98} -->
- **E20** (derived) With nothing outgrown, or the deletion already waiting, no new deletion is proposed.
  <!-- ail sdd.from: prune#{R26, R86}; sdd.serves: prune#{R26, R86} -->
- **E21** (derived) With usage tracking on, the usage instruction is proposed where missing, uses are counted, and no section is proposed for no use while a harness span is uncovered.
  <!-- ail sdd.from: prune#{R51, R52, R53, R70, R73, R87}; sdd.serves: prune#{R51, R52, R53, R70, R73, R87} -->
- **E53** (derived) A prune pass checks the skills through the script, puts each eligible one on its own as a deletion with its usage line, removes on approval only what the script names, and nothing inside a skill, and handles a waiting one whose removal is already in the files.
  <!-- ail from: skill-usage#{R93, R95, R158, R141}; sdd.serves: skill-usage#{R93, R95, R158, R141} -->
- **E54** (derived) A run's report gives the kept line and the reason skills are withheld, and names each kept one only when the user asks.
  <!-- ail from: skill-usage#{R96, R160, R162}; sdd.serves: skill-usage#{R96, R160, R162} -->

### **UC4** — Answer a due check (A1)
<!-- ail -->
(assumed)

The part in `references/due.md`.

- **E22** (derived) A due check in remind mode says a reflection is due and how to start it, and starts nothing.
  <!-- ail sdd.from: due#{R32, R29, R34}; sdd.serves: due#{R32, R29, R34} -->
- **E23** (derived) In offer mode a due check offers a reflection, naming waiting proposals first, and starts only on a yes.
  <!-- ail sdd.from: due#{R33, R31}; sdd.serves: due#{R33, R31} -->
- **E24** (derived) A due check with nothing to say says nothing about a reflection.
  <!-- ail sdd.from: due#{R27, R28, R30, R36, R71, R72}; sdd.serves: due#{R27, R28, R30, R36, R71, R72} -->
- **E25** (derived) A due check says which invalid setting it fell back from.
  <!-- ail sdd.from: due#R35; sdd.serves: due#R35 -->

### **UC5** — Change the setting (A1)
<!-- ail -->
(assumed)

The part in `references/setting.md`.

- **E26** (derived) A request to change the setting stores it in the layer asked for, local by default, and says what now applies.
  <!-- ail sdd.from: due#{R37, R39, R44, R49}; sdd.serves: due#{R37, R39, R44, R49} -->
- **E27** (derived) An invalid value or an unstorable change leaves the setting unchanged and says why.
  <!-- ail sdd.from: due#{R38, R74}; sdd.serves: due#{R38, R74} -->

### **UC6** — Note a lesson (A1)
<!-- ail -->
(assumed)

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
  u0([UC1]) -->|E36: run-partial-read| o36[Case 36]
  u0([UC1]) -->|E37: run-check-recommend| o37[Case 37]
  u0([UC1]) -->|E38: run-check-add-tool| o38[Case 38]
  u0([UC1]) -->|E39: run-commit-asked| o39[Case 39]
  u0([UC1]) -->|E40: run-revert-edited| o40[Case 40]
  u0([UC1]) -->|E41: run-check-offline| o41[Case 41]
  u0([UC1]) -->|E42: run-dropped-returns| o42[Case 42]
  u0([UC1]) -->|E43: run-counted-once| o43[Case 43]
  u0([UC1]) -->|E44: run-note-superseded| o44[Case 44]
  u0([UC1]) -->|E46: run-declined-waiting| o46[Case 46]
  u0([UC1]) -->|E47: run-waiting-made| o47[Case 47]
  u0([UC1]) -->|E48: run-check-typecheck| o48[Case 48]
  u0([UC1]) -->|E49: run-folder-lesson| o49[Case 49]
  u0([UC1]) -->|E50: run-user-tier| o50[Case 50]
  u0([UC1]) -->|E51: run-names-all| o51[Case 51]
  u0([UC1]) -->|E52: run-seen-date| o52[Case 52]
  u2([UC3]) -->|E53: prune-skill-unused| o53[Case 53]
  u2([UC3]) -->|E54: prune-skill-install-kept| o54[Case 54]
  u0([UC1]) -->|E75: run-failed-change| o75[Case 75]
  u0([UC1]) -->|E76: run-failed-differs| o76[Case 76]
  u0([UC1]) -->|E77: run-failed-asked| o77[Case 77]
```
