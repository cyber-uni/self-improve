# reflect: decision graph

The decisions the [reflection spec](./README.md) makes, as an observer sees them. Double-bordered nodes are outcomes.

## A reflection

`start` is shared by an attended run (UC1) and an unattended one (UC6). A run for one lesson (UC7) stops where `start` would (E1, E54) and reads the owner record as E60 says, then joins at the challenge. The candidate steps repeat per candidate.

```mermaid
flowchart TD
  start([A run starts]) -->|E1 not inside a git repository| stopped[[Stopped, nothing written]]
  start -->|E54 the decision record exists and cannot be read| corrupt[[Stopped before proposing, the file kept]]
  start -->|E2 otherwise: read what no earlier run read| grade{Earlier accepted changes: signal seen?}
  start -->|E60 the owner record exists and cannot be read: the run reads as E2 does and goes on at repository scopes only, knowledge lessons handed over, the file kept and reported| grade
  grade -->|E4 seen, or cannot be told yet| graded[Graded in the report]
  grade -->|E5 contradicted| cand
  graded --> found{Did any source hold anything?}
  found -->|E3 no, and no repeated failure of the reflect skill pending (R84)| leftover[The prune pass runs and its proposals are kept; waiting proposals put, as in E6 or E84]
  leftover --> report
  found -->|E34 yes, or a repeated failure of the reflect skill is pending (R84)| merge[Combine candidates that show the same friction]
  merge -->|E39 one candidate per friction, with all its evidence| cand{Challenge the candidate}
  cand -->|E7 resolved, covered, or changes nothing| dropped[[Dropped, counted with its reason]]
  cand -->|E8 matches a rejection or an earlier hand-over, no newer evidence| dropped
  cand -->|E107 a waiting proposal the owner did not approve: with a user, its whole change is in the files, or the owner declined its lesson with no newer evidence and does not now ask for it; with no user, such a decline, unless the run must keep it (R114, R122)| dropped
  cand -->|E83 matches a waiting proposal| joined[[Joined to that waiting proposal, not proposed beside it]]
  cand -->|E91 no evidence but a reflection retelling the friction: not counted, not kept| dropped
  cand -->|E9 survives| form[Pick the cheapest durable form; recurrence one for its scope rules out an always-loaded line unless high impact]
  form -->|E98 the lesson can be checked: a check that fits the languages and tooling the repository has, before prose| form
  form -->|E99 no tool there fits: a check, suggesting a widely used tool for the stack, nothing lacking fetched or run before approval| form
  form -->|E100 a check: the proposal says where it runs, joined to a command, hook, or workflow already there| form
  form -->|E45 a check that cannot be shown failing on its past mistake, or that fails on the repository as it stands: the next form| form
  form -->|E57 not high impact, recurrence one for its scope (K16), and only an always-loaded line would stop it: kept in the decision record and the owner record, or as R83 and R88 say where the owner record cannot be read or written| dropped
  form -->|E85 high impact: proposed ahead of the others, whatever its recurrence| who
  form -->|E131 proposed for the friction of a change declined, reverted, or replaced: it names that one and its harm or reason, and says what is different| who
  form -->|E132 the change drawn is one declined, reverted, or replaced that the owner asks for, by a direction given after that decision or by asking for that lesson: proposed, the earlier one and its harm or reason named| who
  form -->|E130 the change drawn, not one the owner asks for, a deletion or a revert, nor a replacement the owner declined before, is nearly the same as one declined, reverted, or replaced: not proposed, the earlier one and its harm or reason named; a different one may be drawn, and with none the candidate is dropped| form
  form -->|E10 proposal built| who{Is there a user?}
  who -->|E84 the proposals cannot be saved, with or without a user| unsaved[[Stopped with nothing put, the failed write and its source reported]]
  who -->|E18 no, and among the top three with those already waiting| waiting[[Left as a waiting proposal]]
  who -->|E95 no, and below the top three| ranked[[Dropped, its evidence kept, named in the report]]
  who -->|E6 yes, all of the run's proposals kept as waiting first, earlier waiting proposals put first, high-impact ones ahead of all| route{Does the skill write at this lesson's scope and owner?}
  route -->|E43 no| handed[[Handed over, recorded with where it was sent]]
  route -->|E44 a knowledge lesson, and no knowledge store named| where{Does the owner name the knowledge store?}
  where -->|E47 named, the location recorded| ask
  where -->|E64 named, but the location or a friction cannot be saved in the owner record: the failure recorded and reported| ask
  where -->|E48 not named| handed
  route -->|E46 yes| ask{The owner's answer to this proposal}
  route -->|E68 yes, but the lesson's friction cannot be saved in the owner record: the failure recorded and reported| ask
  ask -->|E101 the owner gives their own wording: it becomes the proposal and is checked like any| ask
  ask -->|E102 approved, but its named lines were edited since it was drawn: shown again as it would now be| ask
  who -->|E103 yes, and an approved change is already in the files, whole or in part, and not recorded: what is there and what is missing is shown| ask
  ask -->|E82 the owner leaves before the report| left[[Run not recorded, nothing it read counted as read, proposed, or dropped, every unanswered proposal kept waiting]]
  ask -->|E12 approved| accepted[[Written, recorded accepted with its signal]]
  ask -->|E13 declined| rejected[[Nothing written, recorded rejected with its reason and the text of the change]]
  ask -->|E14 no answer| undecided[[Nothing written, no decision recorded, kept waiting]]
  ask -->|E55 approved, but the write fails, the eval cannot run, or the eval shows a criterion worse| failed[[Nothing written, no decision recorded, kept waiting; a failed write or an eval that cannot run is recorded as a failure, and one the reflect skill caused that was recorded before becomes a candidate of the next run that draws candidates, about the reflect skill]]
  accepted --> report
  rejected --> report
  undecided --> report
  failed --> report
  dropped --> report
  joined --> report
  waiting --> report
  ranked --> report
  handed --> report
  offered([The owner gives a high-impact direction]) -->|E86 reminders off| quiet[[No offer]]
  offered -->|E87 declined before, and no newer evidence| quiet
  offered -->|E88 offered, and the owner says no| refused[[Recorded as declined]]
  offered -->|E96 offered, and not answered| unheard[[Nothing recorded; can be offered again]]
  offered -->|E89 the owner says yes, or asks for one lesson| one[Take only that lesson]
  one -->|E1 not inside a git repository| stopped
  one -->|E54 the decision record exists and cannot be read| corrupt
  one -->|E60 the owner record cannot be read: repository scopes only| cand
  one -->|E89 otherwise| cand
  report -->|E90 a run for one lesson| single[[Report given, the reflection not recorded, nothing else marked read]]
  report{Record the run} -->|E65 recorded| reported[[Run recorded, report given]]
  report -->|E97 only part of what was listed read| partial[[Recorded; only what was read marked, the rest named and listed again]]
  report -->|E66 the decision record cannot be written| unrecorded[[Report given, with the failed write and its source]]
```
