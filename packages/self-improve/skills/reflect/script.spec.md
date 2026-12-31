---
tests:
  - ../../tests/reflect-script.test.ts
metadata:
  ail: "0.1"
  ail.implements.reflection: ../../.agents/spec/reflect/reflection/README.md
  ail.implements.due: ../../.agents/spec/reflect/due/README.md
  ail.implements.prune: ../../.agents/spec/reflect/prune/spec.md
  ail.implements.inbox: ../../.agents/spec/reflect/inbox/spec.md
  ail.implements.reflect: ../../.agents/spec/reflect/README.md
  ail.implements.skill-usage: ../../.agents/spec/reflect/skill-usage/spec.md
---

# reflect: the script

The code spec of `scripts/reflect.mjs`, which holds the rules that need no judgment, so that the skill does not work
them out in prose. Node with no dependencies; it prints one JSON object and keeps every record outside the
repository.

- **A1** (assumed) The agent that loads the skill.
  <!-- ail -->

## Use cases

**How these statements are verified.** Each by a deterministic test in `tests/reflect-script.test.ts`, named by its ID; E40 to E42 and E44 to E47 by the test named for the criterion each serves: R1, R3, R14, R68, R70, R73, and R78. E57 to E61 are verified by the tests named E56. E43 and E54 by the tests named R43 and R114, E68 by R91, E69 by R92, E70 by R113, E71 by R121, and E72 by R99.

### **UC1** — Answer a due check (A1)
<!-- ail -->
(assumed)

The `reflect.mjs` commands for this.

- **E1** (derived) A due check outside a git repository says nothing and writes nothing.
  <!-- ail sdd.from: due#R71; sdd.serves: due#R71 -->
- **E2** (derived) A due check whose decision record cannot be read or written says nothing and writes nothing.
  <!-- ail sdd.from: due#R72; sdd.serves: due#R72 -->
- **E3** (derived) The first due check where no run is recorded, with the mode not off, records when it ran and raises no reflection, with or without a user or the opt-out; with a user and no opt-out it still names waiting proposals, as E9 says.
  <!-- ail sdd.from: due#R30; sdd.serves: due#R30 -->
- **E4** (derived) A due check with the mode off says nothing and writes nothing.
  <!-- ail sdd.from: due#{R28, R36}; sdd.serves: due#{R28, R36} -->
- **E5** (derived) The opt-out `REFLECT_OFF` silences a due check when its value is not empty, `0`, or `false`.
  <!-- ail sdd.from: due#R28; sdd.serves: due#R28 -->
- **E6** (derived) A due check with no user raises nothing.
  <!-- ail sdd.from: due#{R27, R36}; sdd.serves: due#{R27, R36} -->
- **E7** (derived) A reflection is due once the frequency has passed since the last run, or since the first due check where none has run; the check records the raise and says whether to offer.
  <!-- ail sdd.from: due#{R29, R32, R33}; sdd.serves: due#{R29, R32, R33} -->
- **E8** (derived) Nothing is raised within the frequency of the last raise.
  <!-- ail sdd.from: due#R34; sdd.serves: due#R34 -->
- **E9** (derived) Waiting proposals are named instead of a new reflection, even before one is due.
  <!-- ail sdd.from: due#R31; sdd.serves: due#R31 -->
- **E10** (derived) An invalid value or unreadable layer falls back to the next layer and then the default, and is reported unless the mode is off or the check is silenced.
  <!-- ail from: due#R35, prune#R87, skill-usage#R157; sdd.serves: due#R35, prune#R87, skill-usage#R157 -->

### **UC2** — Read and store the setting (A1)
<!-- ail -->
(assumed)

The `reflect.mjs` commands for this.

- **E11** (derived) Each value comes from the local, then user, then repository layer, then the default, and a change with no layer named is stored in the local one.
  <!-- ail from: due#{R44, R49}, skill-usage#R154; sdd.serves: due#{R44, R49}, skill-usage#R154 -->
- **E12** (derived) With no layer set the mode is remind, the frequency 7 days, and usage tracking and skill tracking off.
  <!-- ail sdd.from: due#R39; sdd.serves: due#R39 -->
- **E13** (derived) A mode, frequency, usage tracking, or skill tracking value outside the allowed ones is refused and changes nothing.
  <!-- ail sdd.from: due#R38; sdd.serves: due#R38 -->
- **E14** (derived) A change that cannot be stored says why and leaves the file as it is.
  <!-- ail sdd.from: due#R74; sdd.serves: due#R74 -->
- **E63** (derived) What 0.1.0 wrote outside a repository as `retro`, the state folder and the user setting, is moved to the new name once, by the first command that finds it and nothing under the new name, and never over what is there; a due check and an offer check move nothing and use the old names where they are.
  <!-- ail sdd.from: due#R114, reflection#R109; sdd.serves: due#R114, reflection#R109 -->
- **E64** (derived) Where 0.1.0's state folder or user setting cannot be moved, the old one stays in use.
  <!-- ail sdd.from: due#R114, reflection#R109; sdd.serves: due#R114, reflection#R109 -->
- **E65** (derived) The checked-in `.agents/retro.json` is read as the repository layer while there is no `.agents/reflect.json`, is never moved or changed, and a first write to the repository layer carries its values over.
  <!-- ail sdd.from: due#R115; sdd.serves: due#R115 -->

### **UC3** — Keep the inbox (A1)
<!-- ail -->
(assumed)

The `reflect.mjs` commands for this.

- **E15** (derived) A lesson is kept in a file of its own, under a name no other has, with its evidence and its session, or its date and harness, and nothing else is written, so lessons left at the same moment are all kept.
  <!-- ail sdd.from: inbox#R40; sdd.serves: inbox#R40 -->
- **E16** (accepted) An entry the run proposed, dropped, or joined to a waiting proposal is closed once the run reaches its report, and is not listed again.
  <!-- ail sdd.from: reflection#R3; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R3 -->
- **E17** (derived) A lesson outside git, with no evidence (none given, only a statement that there is none, or the lesson again), or over an inbox that cannot be read or written is refused with the reason, and the inbox is left as it is.
  <!-- ail sdd.from: inbox#{R69, R89}; sdd.serves: inbox#{R69, R89} -->
- **E41** (accepted) In a reflection, nothing is saved until every open inbox entry is cited by a candidate or dropped.
  <!-- ail sdd.from: reflection#R3; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R3 -->
- **E61** (derived) An inbox entry that only retold, and supports nothing else, is dropped, and closed at the report.
  <!-- ail sdd.from: reflection#R108; sdd.serves: reflection#R108 -->
- **E68** (derived) An open lesson an earlier version kept in the one shared file is listed and closed like any other.
  <!-- ail sdd.from: inbox#R91; sdd.serves: inbox#R91 -->
- **E69** (derived) One lesson that cannot be read or is not recognized is named and left as it is, and stops neither the others from being listed nor a new one from being kept.
  <!-- ail sdd.from: inbox#R92; sdd.serves: inbox#R92 -->
- **E93** (derived) Once records are kept under the new name, only the open lessons written under `retro` are read, a lesson closed there is closed under the new name, nothing old is changed, and the run start and the report name the other old records as not read.
  <!-- ail from: reflection#R131; sdd.serves: reflection#R131 -->

### **UC4** — Keep the records (A1)
<!-- ail -->
(assumed)

The `reflect.mjs` commands for this.

- **E18** (derived) A record write replaces the keys it is given and keeps the others.
  <!-- ail sdd.from: reflection#R18; sdd.serves: reflection#R18 -->
- **E19** (derived) A record that exists and cannot be read is reported and never written over.
  <!-- ail sdd.from: reflection#R78; sdd.serves: reflection#R78 -->
- **E20** (accepted) Every worktree of a repository reads one record, outside the repository and all its worktrees, which no run stages or commits.
  <!-- ail sdd.from: reflection#R18; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R18 -->
- **E21** (derived) The owner record is one for every repository.
  <!-- ail sdd.from: reflection#R58; sdd.serves: reflection#R58 -->
- **E30** (accepted) An attended run's proposals are all saved as waiting before the first is put.
  <!-- ail sdd.from: reflection#R20; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R20 -->
- **E31** (accepted) A reflection records when it ran, and marks the sessions and merged pull requests it read as read, only once it reaches its report; one that ends before records neither.
  <!-- ail sdd.from: reflection#R23; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R23 -->
- **E32** (accepted) A candidate kept as seen once is stored in the decision record with its friction, date, and source, and its friction and repository are added to the owner record, except when that record cannot be read.
  <!-- ail sdd.from: reflection#R79; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R79 -->
- **E33** (accepted) Each lesson proposed at a repository scope is added to the owner record, except when that record cannot be read.
  <!-- ail sdd.from: reflection#R58; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R58 -->
- **E34** (accepted) A candidate joining a waiting proposal adds its evidence, counting no session or inbox entry twice.
  <!-- ail sdd.from: reflection#R99; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R99 -->
- **E35** (accepted) A run that cannot save its proposals is not recorded and marks nothing read, so the next run that is not skipped reads it all again; any proposal already saved stays waiting.
  <!-- ail sdd.from: reflection#R100; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R100 -->
- **E37** (accepted) Recurrence is counted as K16 says, from the sightings the agent says show one friction: those kept from earlier runs count; one session counts once, also when read again; an entry and its session count once, as do a failure and its session; an entry with no identifiable session adds nothing beside a counted session of its date and harness with the same friction; another repository's sighting counts for user scope only.
  <!-- ail sdd.from: reflection#R10; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R10 -->
- **E38** (accepted) From a candidate's recurrence (E37) and its rating, one rule decides whether it may take an always-loaded line, is kept as seen once, or is put first: below a recurrence of two, one that is not high impact and needs such a line is kept; a high-impact one, whatever its recurrence, is ordered ahead of every proposal that is not high impact, waiting ones first among high-impact ones. The threshold of two is held in that one place.
  <!-- ail sdd.from: reflection#R102; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R102 -->
- **E39** (accepted) A waiting proposal keeps its rating and the evidence for it, raised when joined evidence makes it high impact, so a later run that puts it shows both and orders it as E38 says.
  <!-- ail sdd.from: reflection#R101; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R101 -->
- **E40** (derived) A run started outside a git repository stops with the text to report, and writes nothing.
  <!-- ail sdd.from: reflection#R1; sdd.serves: reflection#R1 -->
- **E42** (derived) A proposal in the always-loaded form that does not carry its reason is refused.
  <!-- ail sdd.from: reflection#R14; sdd.serves: reflection#R14 -->
- **E43** (derived) An unattended run never skips. At its report it ranks every waiting proposal, those of other runs included, keeps the top three, names the ones it dropped, and keeps each of those with its evidence and rating outside the waiting ones; an attended run drops none for a limit.
  <!-- ail sdd.from: reflection#R43; sdd.serves: reflection#R43 -->
- **E44** (derived) Each accepted change is graded over every occasion recorded, by this run or an earlier one.
  <!-- ail sdd.from: reflection#R68; sdd.serves: reflection#R68 -->
- **E47** (derived) A run over a decision record that cannot be read stops, names the file, and leaves it as it is.
  <!-- ail sdd.from: reflection#R78; sdd.serves: reflection#R78 -->
- **E48** (accepted) Whether a one-lesson offer may be made is no with no user, where the mode is off or the opt-out is set, outside a git repository, or over a decision record that cannot be read, and answering writes nothing.
  <!-- ail sdd.from: reflection#R104; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R104 -->
- **E49** (accepted) A declined one-lesson offer is kept in the decision record with its friction, date, and source.
  <!-- ail sdd.from: reflection#R105; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R105 -->
- **E50** (accepted) A one-lesson run saves and puts only the proposal of that lesson, needs no other open inbox entry cited or dropped, records no time of a last run, and marks no session, pull request, or other inbox entry read.
  <!-- ail sdd.from: reflection#R107; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R107 -->
- **E51** (accepted) The owner record names a repository by its origin URL with any login details removed, or by its path where it has no origin URL. Two clones are the same repository when the origin URL's host and repository path match, ignoring the URL form, such as SSH or HTTPS, any port, the case of the host, and a trailing `.git` or slash; a name already recorded in either form compares the same.
  <!-- ail sdd.from: reflection#R58; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R58 -->
- **E52** (derived) The script gives a decision the id of its proposal, so a later answer never overwrites an earlier one, and refuses an answer that names no proposal it holds.
  <!-- ail sdd.from: reflection#{R18, R54}; sdd.serves: reflection#{R18, R54} -->
- **E53** (derived) The mark for merged pull requests moves only when the run says their read succeeded.
  <!-- ail sdd.from: reflection#R2; sdd.serves: reflection#R2 -->
- **E54** (derived) That ranking puts high-impact proposals first, then the higher recurrence, for a revert or replacement the occasions that contradicted the change, then the one that waited longer; a deletion and the usage instruction come last. One marked as held, because the owner approved it, is neither dropped nor counted, and so is one the unattended run's save names in `inFiles`, its change found in the files: that holds for that run only and marks nothing on the proposal.
  <!-- ail sdd.from: reflection#{R43, R50, R76}; sdd.serves: reflection#{R43, R50, R76} -->
- **E55** (derived) A run's drops and joins take effect only at its report, so one that ends before leaves every waiting proposal and kept candidate as it was; an answer to a joined proposal counts the evidence joined to it.
  <!-- ail sdd.from: reflection#R20; sdd.serves: reflection#R20 -->
- **E56** (accepted) A sighting marked as a reflection's retelling adds nothing to recurrence or to a proposal's evidence, does not count as newer than a rejection, hand-over, or decline, and alone gives no candidate to put or keep; one marked as the owner's new direction counts.
  <!-- ail sdd.from: reflection#R108; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R108 -->
- **E58** (derived) A cited line inside such a span is a retelling unless marked as the owner's new direction or as a friction that happened afresh; one outside it counts.
  <!-- ail sdd.from: reflection#R108; sdd.serves: reflection#R108 -->
- **E59** (derived) A citation of a session that had a reflection in it, with neither a line nor a mark, is refused.
  <!-- ail sdd.from: reflection#R108; sdd.serves: reflection#R108 -->
- **E60** (derived) A grading occasion follows the same rule: a retelling is no occasion, and one with neither a line nor a mark is refused.
  <!-- ail sdd.from: reflection#R108; sdd.serves: reflection#R108 -->
- **E62** (derived) Drops and joins are held per run, so one run's save never erases another's, and two runs' joins on one proposal add up (extends E55).
  <!-- ail sdd.from: reflection#R20; sdd.serves: reflection#R20 -->
- **E70** (derived) A candidate that names a proposal an unattended run dropped takes its evidence into its recurrence, and its high-impact rating.
  <!-- ail sdd.from: reflection#R113; sdd.serves: reflection#R113 -->
- **E71** (derived) Commands that write the decision or owner record at the same moment run one after the other, so neither loses what the other wrote, and an answer to a proposal another run dropped meanwhile is recorded.
  <!-- ail sdd.from: reflection#R121; sdd.serves: reflection#R121 -->
- **E84** (accepted) With usage tracking on, a save that neither proposes the usage instruction nor has it waiting, attended or not, is refused with what to do, saves nothing, and does not use up the run's one save.
  <!-- ail sdd.from: prune#R52; sdd.decided-by: Council 2026-12-29; sdd.serves: prune#R52 -->
- **E85** (accepted) The save is taken where the usage instruction waits and this save does not drop it, the input states it is loaded or declined, or the decision record holds a rejection of it.
  <!-- ail sdd.from: prune#R52; sdd.decided-by: Council 2026-12-29; sdd.serves: prune#R52 -->
- **E86** (accepted) Neither usage tracking off nor a run for one lesson is refused for the usage instruction.
  <!-- ail sdd.from: prune#{R52, R99}, reflection#R106; sdd.decided-by: Council 2026-12-29; sdd.serves: prune#R52 -->
- **E90** (derived) A sighting of a merged pull request counts once with the session named as doing its work, also in recurrence, and on its own where none is named, except as E96 says.
  <!-- ail from: reflection#R10; sdd.serves: reflection#R10 -->
- **E91** (derived) A memory file adds nothing to recurrence beside a counted session, and the memory files of one harness count once where no session shows the friction.
  <!-- ail from: reflection#R10; sdd.serves: reflection#R10 -->
- **E94** (derived) A different repository at the same path, sharing no first commit with the one recorded there, gets a new record folder, and the old one is left on disk; a shallow clone is taken to share it.
  <!-- ail from: reflect#K11; sdd.serves: reflect#K11 -->
- **E95** (derived) Where a git repository holds the folder of the skill's records, such as a home folder that is one, the save and the report of a run and a declined offer give the path of that one folder, which holds the decision record, the learnings inbox, and the owner record, and the records stay there.
  <!-- ail from: reflect#R55; sdd.serves: reflect#R55 -->
- **E96** (derived) A merged pull request with no session named adds nothing to recurrence beside a counted session that ran on any day from its first commit's to its merge's, both included; a session ran from its `started` to its `ended` where given, and otherwise on its date.
  <!-- ail from: reflect#K30; sdd.serves: reflect#K30 -->
- **E97** (derived) A memory or a merged pull request that adds nothing to recurrence is still kept in the evidence of its proposal and in the sources of the decision.
  <!-- ail from: reflection#R144; sdd.serves: reflection#R144 -->
- **E110** (derived) The decision that records a proposal as rejected keeps the text of its change.
  <!-- ail from: reflection#R175; sdd.serves: reflection#R175 -->
- **E111** (derived) An answer that marks a change reverted or replaced is refused unless the decision holds its harm.
  <!-- ail from: reflection#R175; sdd.serves: reflection#R175 -->

### **UC5** — List unread sessions (A1)
<!-- ail -->
(assumed)

The `reflect.mjs` commands for this.

- **E22** (accepted) Only sessions of this repository are listed: a session read to its end is not listed again, and one that went on is listed from where the last marked run stopped.
  <!-- ail sdd.from: reflection#R2; sdd.decided-by: Council 2026-12-25; sdd.serves: reflection#R2 -->
- **E23** (derived) A session file that cannot be read is named as not read, and the others are still listed.
  <!-- ail sdd.from: reflection#R4; sdd.serves: reflection#R4 -->
- **E57** (derived) Listing the sessions gives the lines in which a reflection ran, from the marker its run start prints to the marker its report prints, or to the end where it never reported; a marker quoted inside such a span opens nothing.
  <!-- ail sdd.from: reflection#R108; sdd.serves: reflection#R108 -->
- **E67** (derived) The session markers `self-improve:retro-run` and `self-improve:retro-end` still mark the lines in which a reflection ran (extends E57).
  <!-- ail sdd.from: reflection#R111; sdd.serves: reflection#R111 -->

- **E74** (derived) Reading what a run listed hands out the next unread lines a page at a time, from where the position stands, with the owner's own words cut far later than other long texts, and each cut saying how much was left out.
  <!-- ail sdd.from: reflection#R123; sdd.serves: reflection#R123 -->
- **E75** (derived) A report moves a read position no further than the lines that run confirmed, nor past what it claims, and not at all where the position was reset below where the run's reading began; it gives what stays unread and each claim cut back.
  <!-- ail sdd.from: reflection#R123; sdd.serves: reflection#R123 -->
- **E76** (derived) A memory file is marked read only once every line of it was confirmed, and starts over if it changed during the run.
  <!-- ail sdd.from: reflection#R123; sdd.serves: reflection#R123 -->
- **E77** (derived) A decision record 0.3.0 wrote loads as it is, its read positions included.
  <!-- ail sdd.from: reflection#R123; sdd.serves: reflection#R123 -->
- **E78** (derived) `sessions reset` forgets every read position, or with `--since <date>` those of files that went on since that date, and changes nothing else in the record.
  <!-- ail sdd.from: reflection#R124; sdd.serves: reflection#R124 -->
- **E79** (derived) A reset with a date that is not one, an argument it does not know, or a record that cannot be read is refused with the reason and changes nothing.
  <!-- ail sdd.from: reflection#R124; sdd.serves: reflection#R124 -->
- **E80** (derived) A session read again after a reset adds nothing to the recurrence it already counts in, and no rejection or decline is lifted.
  <!-- ail sdd.from: reflection#R124; sdd.serves: reflection#R124 -->

- **E81** (derived) A page's lines count as confirmed only once the run gives back the receipt that ends its output; until then the page is printed again, and every page is short enough for a harness to show whole, a very long line cut.
  <!-- ail sdd.from: reflection#R123; sdd.serves: reflection#R123 -->

- **E82** (derived) Listing for a run stops a session before the line where that run started, so the run is not handed its own lines, and a later run lists them.
  <!-- ail sdd.from: reflection#R123; sdd.serves: reflection#R123 -->

- **E83** (derived) A page gives a Claude Code attachment only as its kind and size, except what the owner queued and a hook's output.
  <!-- ail sdd.from: reflection#R123; sdd.serves: reflection#R123 -->

### **UC6** — Count uses (A1)
<!-- ail -->
(assumed)

The `reflect.mjs` commands for this.

- **E24** (derived) A section unused over 90 days and 20 counted sessions is eligible.
  <!-- ail sdd.from: prune#R53; sdd.serves: prune#R53 -->
- **E25** (derived) A section first seen under 90 days ago, available in under 20 sessions, or used in the window is not eligible.
  <!-- ail sdd.from: prune#R53; sdd.serves: prune#R53 -->
- **E26** (derived) While a harness leaves any of the 90 days uncovered, no section is eligible, and the harness is named.
  <!-- ail sdd.from: prune#R70; sdd.serves: prune#R70 -->
- **E27** (derived) After a declined deletion, only days and sessions after the decline count.
  <!-- ail sdd.from: prune#R53; sdd.serves: prune#R53 -->
- **E28** (derived) A covered span starts where the last ended only when the record still reaches back that far.
  <!-- ail sdd.from: prune#R73; sdd.serves: prune#R73 -->
- **E29** (derived) Uses are counted only on days the usage instruction was loaded, and not at all with usage tracking off.
  <!-- ail sdd.from: prune#R51; sdd.serves: prune#R51 -->
- **E36** (accepted) Uses, counted sessions, and covered spans are stored only once the run reaches its report, and the run's own eligibility still counts them.
  <!-- ail sdd.from: prune#R51; sdd.decided-by: Council 2026-12-25; sdd.serves: prune#R51 -->
- **E45** (derived) No section is eligible while a harness whose session record was found has no coverage, and that harness is named.
  <!-- ail sdd.from: prune#R70; sdd.serves: prune#R70 -->
- **E46** (derived) Whether a harness's record would show a use follows from whether it keeps what the agent said.
  <!-- ail sdd.from: prune#R73; sdd.serves: prune#R73 -->
- **E72** (derived) The report of every run with usage tracking off gives the line that says unused sections were not checked.
  <!-- ail sdd.from: prune#R99; sdd.serves: prune#R99 -->
- **E73** (derived) An answer that accepts a proposal, or changes an accepted decision's lines, is refused unless `replaced` and `wrote` are lists of text, not both empty, and no entry only names a file.
  <!-- ail sdd.from: reflection#R18; sdd.serves: reflection#R18 -->
- **E167** (derived) A new rejection sent with `replaced` and `wrote` that are both absent or empty lists is recorded.
  <!-- ail sdd.from: reflection#R175; sdd.serves: reflection#R175 -->
- **E168** (derived) After `run record` refuses an answer and `run report` follows, `run record` with the same `--run` still takes the corrected answer, and the run is reported only once.
  <!-- ail sdd.from: reflection#R175; sdd.serves: reflection#R175 -->
- **E169** (derived) A run with no refused answer closes at its report, and a refused answer never corrected holds up no later run.
  <!-- ail sdd.from: reflection#R175; sdd.serves: reflection#R175 -->
- **E87** (accepted) The save of a run, other than one for one lesson, is refused while an accepted change whose grade is contradicted has no revert or replacement that names it, proposed by that save or waiting, or declined or approved in the decision record. The refusal names each such change, and the proposal and its decision keep the changes named.
  <!-- ail sdd.from: reflection#R7; sdd.decided-by: Council 2026-12-29; sdd.serves: reflection#R7 -->
- **E88** (accepted) A revert or replacement an unattended run dropped, or one the same save drops, does not count. One saved with no change named counts, while waiting or once declined, for the change with the same friction.
  <!-- ail sdd.from: reflection#R7; sdd.decided-by: Council 2026-12-29; sdd.serves: reflection#R7 -->
- **E89** (accepted) Nothing is refused for a change whose signal was seen or cannot be told yet, one already reverted, replaced, or deleted, or in a run for one lesson.
  <!-- ail sdd.from: reflection#R7; sdd.decided-by: Council 2026-12-29; sdd.serves: reflection#R7 -->
- **E98** (derived) A skill use is counted from the session record alone, in each shape it shows a load, a failed attempt included; a list of the skills on offer and what the running reflection or one that reported reads count none, and with skill tracking off none is counted.
  <!-- ail from: skill-usage#{R94, R75, R148, R152, R203}; sdd.serves: skill-usage#{R94, R75, R148, R152, R203} -->
- **E99** (derived) A name a harness shows, plugin-qualified or not, counts for every skill it fits.
  <!-- ail from: skill-usage#{R138, R149}; sdd.serves: skill-usage#{R138, R149} -->
- **E100** (derived) A skill is eligible only after 90 days and 20 counted sessions with no use, a save that deletes any other skill is refused, and after a declined deletion only what follows the decline counts.
  <!-- ail from: skill-usage#R95; sdd.serves: skill-usage#R95 -->
- **E101** (derived) No skill is eligible while a harness's record does not show every load or leaves any of the 90 days uncovered, and time read with skill tracking off is covered once a run with it on reads it again.
  <!-- ail from: skill-usage#{R96, R97, R153}; sdd.serves: skill-usage#{R96, R97, R153} -->
- **E102** (derived) With skill tracking on, a save before the skills were checked is refused; a waiting skill deletion that no longer qualifies is dropped, unless the run found its removal in the files.
  <!-- ail from: skill-usage#R158; sdd.serves: skill-usage#R158 -->
- **E103** (derived) A plugin that brings only skills is eligible as its whole install, once all of them are unused; one that brings anything else, or cannot be looked into, is kept.
  <!-- ail from: skill-usage#{R93, R155, R156}; sdd.serves: skill-usage#{R93, R155, R156} -->
- **E104** (derived) A skill or install is kept when another skill or plugin of the repository, or one a harness loads for it, declares it as a dependency, in any form a declaration takes, or an agent definition preloads it, one a plugin manifest names included.
  <!-- ail from: skill-usage#{R139, R161, R146, R145}; sdd.serves: skill-usage#{R139, R161, R146, R145} -->
- **E105** (derived) Of the repository's own skills, only a link to or exact copy of one kept elsewhere, one `npx skills` installed and unedited, or a committed internal one is eligible.
  <!-- ail from: skill-usage#{R142, R150}; sdd.serves: skill-usage#{R142, R150} -->
- **E106** (derived) One line counts each kept unused skill once, under one reason, and the list gives every reason an item is kept.
  <!-- ail from: skill-usage#{R160, R151, R162, R147}; sdd.serves: skill-usage#{R160, R151, R162, R147} -->
- **E107** (derived) Each eligible item's evidence says it covers only the sessions read into this clone's record.
  <!-- ail from: skill-usage#R140; sdd.serves: skill-usage#R140 -->
- **E108** (derived) The report of every run with skill tracking off gives the line that says unused skills were not checked.
  <!-- ail from: skill-usage#R159; sdd.serves: skill-usage#R159 -->
- **E155** (derived) What follows the start of a reflection that never reported is counted, and what the running reflection reads stays uncounted.
  <!-- ail from: skill-usage#R203; sdd.serves: skill-usage#R203 -->
- **E156** (derived) A counted session makes a skill available only where its harness loads the folder the skill was found in.
  <!-- ail from: skill-usage#R200; sdd.serves: skill-usage#R200 -->
- **E157** (derived) A plugin that holds a skill file in a layout whose uses are not counted is kept.
  <!-- ail from: skill-usage#R207; sdd.serves: skill-usage#R207 -->
- **E158** (derived) A use under any name a skill's folder goes by counts for every name of that folder.
  <!-- ail from: skill-usage#R202; sdd.serves: skill-usage#R202 -->
- **E159** (derived) A name a session loaded is kept, so it counts once a skill of that name is here.
  <!-- ail from: skill-usage#R204; sdd.serves: skill-usage#R204 -->
- **E160** (derived) A dependency the user's own skill declares is read, and every part of a form such as `owner/repo@skill` is a name that may be meant.
  <!-- ail from: skill-usage#R208; sdd.serves: skill-usage#R208 -->
- **E161** (derived) A harness's record reaches back only to the earliest time any of its sessions still on record last went on, subagent files aside.
  <!-- ail from: skill-usage#R201; sdd.serves: skill-usage#R201 -->
- **E162** (derived) A plugin with `experimental` components is kept, since their use is not counted.
  <!-- ail from: skill-usage#R156; sdd.serves: skill-usage#R156 -->
- **E163** (derived) A read of skill files by a pattern counts as a use of every skill the pattern can name.
  <!-- ail from: skill-usage#R206; sdd.serves: skill-usage#R206 -->
- **E164** (derived) A skill that a run found gone is first seen anew by the run that finds it again, and no session from before it was first seen counts toward its 20.
  <!-- ail from: skill-usage#R205; sdd.serves: skill-usage#R205 -->
- **E165** (derived) An eligible install names each of the repository's settings files that enables it.
  <!-- ail from: skill-usage#R209; sdd.serves: skill-usage#R209 -->
- **E166** (derived) A skill or plugin that a script, hook, or CI file of the repository names is kept and counted as named by a script or CI job; a mention in its own folders, in a document, or inside a longer name does not count.
  <!-- ail from: skill-usage#R210; sdd.serves: skill-usage#R210 -->

## Decision graph

```mermaid
flowchart TD
  s0([UC1]) -->|E1| t1[Test 1]
  s0([UC1]) -->|E2| t2[Test 2]
  s0([UC1]) -->|E3| t3[Test 3]
  s0([UC1]) -->|E4| t4[Test 4]
  s0([UC1]) -->|E5| t5[Test 5]
  s0([UC1]) -->|E6| t6[Test 6]
  s0([UC1]) -->|E7| t7[Test 7]
  s0([UC1]) -->|E8| t8[Test 8]
  s0([UC1]) -->|E9| t9[Test 9]
  s0([UC1]) -->|E10| t10[Test 10]
  s1([UC2]) -->|E11| t11[Test 11]
  s1([UC2]) -->|E12| t12[Test 12]
  s1([UC2]) -->|E13| t13[Test 13]
  s1([UC2]) -->|E14| t14[Test 14]
  s2([UC3]) -->|E15| t15[Test 15]
  s2([UC3]) -->|E16| t16[Test 16]
  s2([UC3]) -->|E17| t17[Test 17]
  s3([UC4]) -->|E18| t18[Test 18]
  s3([UC4]) -->|E19| t19[Test 19]
  s3([UC4]) -->|E20| t20[Test 20]
  s3([UC4]) -->|E21| t21[Test 21]
  s4([UC5]) -->|E22| t22[Test 22]
  s4([UC5]) -->|E23| t23[Test 23]
  s5([UC6]) -->|E24| t24[Test 24]
  s5([UC6]) -->|E25| t25[Test 25]
  s5([UC6]) -->|E26| t26[Test 26]
  s5([UC6]) -->|E27| t27[Test 27]
  s5([UC6]) -->|E28| t28[Test 28]
  s5([UC6]) -->|E29| t29[Test 29]
  s3([UC4]) -->|E30| t30[Test 30]
  s3([UC4]) -->|E31| t31[Test 31]
  s3([UC4]) -->|E32| t32[Test 32]
  s3([UC4]) -->|E33| t33[Test 33]
  s3([UC4]) -->|E34| t34[Test 34]
  s3([UC4]) -->|E35| t35[Test 35]
  s3([UC4]) -->|E36| t36[Test 36]
  s3([UC4]) -->|E37| t37[Test 37]
  s3([UC4]) -->|E38| t38[Test 38]
  s3([UC4]) -->|E39| t39[Test 39]
  s3([UC4]) -->|E40| t40[Test 40]
  s2([UC3]) -->|E41| t41[Test 41]
  s3([UC4]) -->|E42| t42[Test 42]
  s3([UC4]) -->|E43| t43[Test 43]
  s3([UC4]) -->|E44| t44[Test 44]
  s5([UC6]) -->|E45| t45[Test 45]
  s5([UC6]) -->|E46| t46[Test 46]
  s3([UC4]) -->|E47| t47[Test 47]
  s3([UC4]) -->|E48| t48[Test 48]
  s3([UC4]) -->|E49| t49[Test 49]
  s3([UC4]) -->|E50| t50[Test 50]
  s3([UC4]) -->|E51| t51[Test 51]
  s3([UC4]) -->|E52| t52[Test 52]
  s3([UC4]) -->|E53| t53[Test 53]
  s3([UC4]) -->|E54| t54[Test 54]
  s3([UC4]) -->|E55| t55[Test 55]
  s3([UC4]) -->|E56| t56[Test 56]
  s4([UC5]) -->|E57| t57[Test 57]
  s3([UC4]) -->|E58| t58[Test 58]
  s3([UC4]) -->|E59| t59[Test 59]
  s3([UC4]) -->|E60| t60[Test 60]
  s2([UC3]) -->|E61| t61[Test 61]
  s3([UC4]) -->|E62| t62[Test 62]
  s1([UC2]) -->|E63| t63[Test 63]
  s1([UC2]) -->|E64| t64[Test 64]
  s1([UC2]) -->|E65| t65[Test 65]
  s4([UC5]) -->|E67| t67[Test 67]
  s2([UC3]) -->|E68| t68[Test 68]
  s2([UC3]) -->|E69| t69[Test 69]
  s3([UC4]) -->|E70| t70[Test 70]
  s3([UC4]) -->|E71| t71[Test 71]
  s5([UC6]) -->|E72| t72[Test 72]
  s3([UC4]) -->|E73| t73[Test 73]
  s3([UC4]) -->|E167| t167[Test 167]
  s3([UC4]) -->|E168| t168[Test 168]
  s3([UC4]) -->|E169| t169[Test 169]
  s4([UC5]) -->|E74| t74[Test 74]
  s4([UC5]) -->|E75| t75[Test 75]
  s4([UC5]) -->|E76| t76[Test 76]
  s4([UC5]) -->|E77| t77[Test 77]
  s4([UC5]) -->|E78| t78[Test 78]
  s4([UC5]) -->|E79| t79[Test 79]
  s4([UC5]) -->|E80| t80[Test 80]
  s4([UC5]) -->|E81| t81[Test 81]
  s4([UC5]) -->|E82| t82[Test 82]
  s4([UC5]) -->|E83| t83[Test 83]
  s3([UC4]) -->|E84| t84[Test 84]
  s3([UC4]) -->|E85| t85[Test 85]
  s3([UC4]) -->|E86| t86[Test 86]
  s3([UC4]) -->|E87| t87[Test 87]
  s3([UC4]) -->|E88| t88[Test 88]
  s3([UC4]) -->|E89| t89[Test 89]
  s3([UC4]) -->|E90| t90[Test 90]
  s3([UC4]) -->|E91| t91[Test 91]
  s2([UC3]) -->|E93| t93[Test 93]
  s3([UC4]) -->|E94| t94[Test 94]
  s3([UC4]) -->|E95| t95[Test 95]
  s3([UC4]) -->|E96| t96[Test 96]
  s3([UC4]) -->|E97| t97[Test 97]
  s5([UC6]) -->|E98| t98[Test 98]
  s5([UC6]) -->|E99| t99[Test 99]
  s5([UC6]) -->|E100| t100[Test 100]
  s5([UC6]) -->|E101| t101[Test 101]
  s5([UC6]) -->|E102| t102[Test 102]
  s5([UC6]) -->|E103| t103[Test 103]
  s5([UC6]) -->|E104| t104[Test 104]
  s5([UC6]) -->|E105| t105[Test 105]
  s5([UC6]) -->|E106| t106[Test 106]
  s5([UC6]) -->|E107| t107[Test 107]
  s5([UC6]) -->|E108| t108[Test 108]
  s3([UC4]) -->|E110| t110[Test 110]
  s3([UC4]) -->|E111| t111[Test 111]
  s5([UC6]) -->|E155| t155[Test 155]
  s5([UC6]) -->|E156| t156[Test 156]
  s5([UC6]) -->|E157| t157[Test 157]
  s5([UC6]) -->|E158| t158[Test 158]
  s5([UC6]) -->|E159| t159[Test 159]
  s5([UC6]) -->|E160| t160[Test 160]
  s5([UC6]) -->|E161| t161[Test 161]
  s5([UC6]) -->|E162| t162[Test 162]
  s5([UC6]) -->|E163| t163[Test 163]
  s5([UC6]) -->|E164| t164[Test 164]
  s5([UC6]) -->|E165| t165[Test 165]
  s5([UC6]) -->|E166| t166[Test 166]
```
