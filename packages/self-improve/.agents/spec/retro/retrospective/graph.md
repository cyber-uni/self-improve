# retro: decision graph

The decisions the [retrospective spec](./README.md) makes, as an observer sees them. Double-bordered nodes are outcomes.

## A retrospective

`start` is shared by an attended run (UC1) and an unattended one (UC6). The candidate steps repeat per candidate.

```mermaid
flowchart TD
  start([A run starts]) -->|E1 not inside a git repository| stopped[[Stopped, nothing written]]
  start -->|E19 no user, and an unattended run's proposals are not yet put to the owner| skipped[[Skipped, the skip recorded]]
  start -->|E54 the decision record exists and cannot be read| corrupt[[Stopped before proposing, the file kept]]
  start -->|E2 otherwise: read what no earlier run read| grade{Earlier accepted changes: signal seen?}
  start -->|E60 the owner record exists and cannot be read: the run goes on at repository scopes only, knowledge lessons handed over, the file kept and reported| grade
  grade -->|E4 seen, or cannot be told yet| graded[Graded in the report]
  grade -->|E5 contradicted| cand
  graded --> found{Did any source hold anything?}
  found -->|E3 no| report
  found -->|E34 yes| merge[Combine candidates that show the same friction]
  merge -->|E39 one candidate per friction, with all its evidence| cand{Challenge the candidate}
  cand -->|E7 resolved, covered, or changes nothing| dropped[[Dropped, counted with its reason]]
  cand -->|E8 matches a rejection or an earlier hand-over, no newer evidence| dropped
  cand -->|E9 survives| form[Pick the cheapest durable form; recurrence one rules out an always-loaded line]
  form -->|E45 a check that cannot be shown failing on its past mistake, or that fails on the repository as it stands: the next form| form
  form -->|E57 seen once, and only an always-loaded line would stop it| dropped
  form -->|E10 proposal built| who{Is there a user?}
  who -->|E18 no| waiting[[Left as a waiting proposal]]
  who -->|E6 yes, waiting proposals first| route{Does the skill write at this lesson's scope and owner?}
  route -->|E43 no| handed[[Handed over, recorded with where it was sent]]
  route -->|E44 a knowledge lesson, and no knowledge store named| where{Does the owner name the knowledge store?}
  where -->|E47 named, the location recorded| ask
  where -->|E48 not named| handed
  route -->|E46 yes| ask{The owner's answer to this proposal}
  ask -->|E12 approved| accepted[[Written, recorded accepted with its signal]]
  ask -->|E13 declined| rejected[[Nothing written, recorded rejected with its reason]]
  ask -->|E14 no answer| undecided[[Nothing written, no decision recorded, kept waiting]]
  ask -->|E55 approved, but the write fails, the eval cannot run, or the eval shows a criterion worse| failed[[Nothing written, no decision recorded, kept waiting; a failed write or an eval that cannot run is recorded as a failure, and one the retro skill caused that was recorded before becomes a candidate about the retro skill]]
  accepted --> report
  rejected --> report
  undecided --> report
  failed --> report
  dropped --> report
  waiting --> report
  handed --> report
  report[[Run recorded, report given]]
```

## The prune pass

Part of every run (UC2), before the report. An unattended run leaves its deletions and the usage instruction as waiting
proposals.

```mermaid
flowchart TD
  prune([The prune pass starts]) -->|E61 usage tracking on: the uses in the sessions read are counted, with the span each harness's record covers| scan
  prune -->|E62 usage tracking off: nothing counted| scan{Read the instruction lines, standards, skills, and counted uses}
  scan -->|E16 a check enforces it, or the code contradicts it| del[Proposed for deletion, then answered as in E12 to E14 and E55]
  scan -->|E41 usage tracking on, and a skill or section unused as R53 says| del
  scan -->|E42 usage tracking on, and the usage instruction is missing and was never declined| usage[Usage instruction proposed, then answered as in E12 to E14 and E55]
  scan -->|E52 uses cannot be traced for a harness, or the 90 days are not fully covered| none
  scan -->|E17 nothing outgrown| none[[No deletion proposed]]
```

## Leaving a lesson

```mermaid
flowchart TD
  inbox([An agent leaves a lesson]) -->|E33| noted[[In the learnings inbox; nothing in the setup written]]
  inbox -->|E49 no git repository, no evidence, or an inbox that cannot be written| refused[[Not kept, the reason said]]
```
