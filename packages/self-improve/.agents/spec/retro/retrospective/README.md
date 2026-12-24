# retrospective

A retrospective turns what happened in a repository's agent sessions into owner-approved changes to its agent setup.

Read with the [retro spec](../README.md), which holds the terms, actors, and non-goals this one uses.

## Use cases

The decision graph is in [graph.md](./graph.md).

### UC1 — Run a retrospective (A1.1, A1.2, A1.4, A1.5, A1.6, A2.1, A4.1, A5.1)

- **Trigger**: the owner asks for a retrospective, such as "run a retro", "what should my agents have learned this
  week?", or "turn these corrections into rules", or accepts an offer from UC3.
- **Entry node**: `start`.
- **Entry points**:
  - Skill (primary): `/self-improve:retro`.
  - Skill: the offer a due check makes (UC3).
- **Inputs**: the session record no earlier run read, the learnings inbox, the decision record, and the repository as
  it stands.
- **Success**: every candidate that survives challenge is proposed on its own in its cheapest durable form; each
  approved proposal is written; each lesson for a scope or owner the skill does not write is handed over; every
  decision and hand-over is in the decision record with its signal, reason, or destination; the last run is recorded; the report says what was read, dropped, proposed, and written.
- **Extensions**:
  - UC1.1 A harness's session record cannot be read, or its format is not recognized: named as not read; the run goes
    on with the other sources.
  - UC1.2 No source holds anything since the last retrospective: a complete run with no proposals.
  - UC1.3 Every candidate is dropped by challenge: a complete run with no proposals.
  - UC1.4 A candidate matches an earlier rejection and no evidence is newer than that rejection: not proposed.
  - UC1.5 A candidate's friction appears once: not proposed as an always-loaded line.
  - UC1.6 An earlier accepted change's signal shows it did not work: proposed for revert or replacement.
  - UC1.7 Waiting proposals exist: put to the owner before new candidates.
  - UC1.8 The owner declines a proposal: nothing written, the rejection recorded with its reason.
  - UC1.9 The owner does not answer a proposal: nothing written, nothing recorded as a decision.
  - UC1.10 The run is not inside a git repository: stops and reports.
  - UC1.11 A lesson's scope or owner is one the skill does not write, such as a skill with no customization outside
    the repository that holds its source, the owner alone in this repository, the owner in every repository with no
    skill to own it, a team across repositories, or a company: handed over, nothing written.
  - UC1.12 A knowledge lesson of the owner's, and the owner has not named the knowledge store: the owner is asked
    where it is.
  - UC1.13 A check cannot be shown failing on the mistake it is meant to catch: not proposed as a check.

### UC2 — Prune outgrown guidance (A1.4, A4.1)

- **Trigger**: a retrospective runs (UC1).
- **Entry node**: `prune`.
- **Entry points**:
  - Skill (primary): `/self-improve:retro`, as part of each run.
- **Inputs**: the repository's instruction files, skills, and the standards a reviewer reads, its checks, its code,
  and the uses the decision record has counted.
- **Success**: each instruction that a check now enforces, or that the code contradicts, and each skill or instruction
  section with no use in a long tracked span, is proposed for deletion on its own, with the check, the code, or the
  usage that shows it; where the usage instruction is missing, it is proposed.
- **Extensions**:
  - UC2.1 Nothing is outgrown: no deletion proposed.
  - UC2.2 The owner declines a deletion: the instruction is kept and the rejection recorded with its reason.
  - UC2.3 Uses have been counted for less than 90 days: nothing is proposed for having no use.
  - UC2.4 The owner declined the usage instruction in an earlier run: it is not proposed again, and instruction
    sections are never proposed for having no use.

### UC5 — Leave a lesson for the next retrospective (A3.2)

- **Trigger**: an agent notices, during a session, a lesson about the agent setup, as the Retrospectives addition
  directs it to leave one rather than write it into the setup.
- **Entry node**: `inbox`.
- **Entry points**:
  - Skill (primary): `/self-improve:retro`, asked to note a lesson.
- **Inputs**: the lesson and its evidence.
- **Success**: the lesson is in the learnings inbox, and the next retrospective reads it as a candidate.
- **Extensions**: none, because leaving a lesson changes no setup and needs no decision.

### UC6 — Run a retrospective with no user (A6.1, A1.2)

- **Trigger**: the skill is invoked in an unattended run.
- **Entry node**: `start`.
- **Entry points**:
  - Headless (primary): a harness's non-interactive mode invoking `/self-improve:retro`.
- **Inputs**: as UC1.
- **Success**: every candidate that survives challenge is left as a waiting proposal; nothing in the agent setup is
  written and no decision is recorded.
- **Extensions**:
  - UC6.1 Waiting proposals from an earlier run are still unreviewed: the run is skipped.

## Criteria

### Reading (UC1)

- **R1** A run outside a git repository writes nothing, proposes nothing, and says why it stopped. (UC1.10, E1)
- **R2** A run reads the session record of each harness it can read, limited to sessions in this repository and to
  what of them no earlier run that reached its report read, or to every recorded session where no run has. (UC1, E2)
- **R45** A session an earlier run read to its end is not read again, and a session that went on after an earlier run
  read it is read from where that run stopped. (UC1, E2)
- **R3** A run reads every entry of the learnings inbox as a candidate, and an entry the run proposed, or dropped, is
  not read as a candidate by a later run. (UC1, E2)
- **R48** A run reads, where each is present: the Claude Code, Codex, and Gemini CLI transcripts of sessions in this
  repository; Claude Code's auto-memory for this repository; and, where a forge CLI is set up, the repository's merged
  pull requests with their review threads. It also tries the session record of every other harness that
  [`global-instructions`](https://github.com/repobuddy/buddy-agent-harness/blob/main/packages/buddy-agent-harness/.agents/spec/global-instructions/README.md)
  names, under R4 where it cannot read one. (UC1, E2)
- **R4** A run whose harness's session record cannot be read, or is in a format it does not recognize, names that
  harness as not read in its report and still reads every other source. (UC1.1, E2)
- **R5** A run that finds nothing in any source since the last retrospective proposes nothing, records the run, and
  reports that it found nothing to learn from. (UC1.2, E3)

### Grading earlier changes (UC1)

- **R6** A run checks each change accepted in an earlier run against its signal on that change's occasions, and
  reports for each whether the friction did not recur on any occasion (signal seen), recurred on one (contradicted),
  or had no occasion yet (cannot be told yet). A session in which the situation did not arise counts toward none of
  these. Where an occasion ran under a model or harness that none of the change's evidence came from, the report says
  so beside that change's grade. (UC1, E4)
- **R7** An accepted change whose signal is contradicted by sessions after it was written is proposed for revert or
  replacement, with those sessions as evidence; a revert restores the lines the decision record holds as replaced by
  that change. Where the signal was seen on other occasions and the contradicting sessions arose in a situation those
  did not share, the replacement offered first narrows the change to the situations in which its signal was seen.
  (UC1.6, E5)

### Challenge (UC1)

- **R8** A candidate whose friction the repository no longer shows, which the agent setup already covers, or whose
  change would alter nothing a later session does, is not proposed, and the report counts it among the dropped with
  the reason. (UC1.3, E7)
- **R9** A candidate whose friction is the friction of a rejection in the decision record is not proposed unless the
  session record holds evidence of that friction dated after the rejection. (UC1.4, E8)
- **R10** A candidate whose recurrence is one is never proposed as an always-loaded instruction line. (UC1.5, E10)
- **R11** A run in which every candidate is dropped puts no proposal to the owner, records the run, and reports it as
  complete. (UC1.3, E7)
- **R46** Candidates from different sessions or inbox entries that show the same friction are challenged and proposed
  as one, citing every session and entry they came from, with the recurrence they add up to. The change it proposes
  keeps each candidate's specifics, such as the commands, paths, and versions it names, rather than a broader line
  that drops them. (UC1, E39)
- **R47** A candidate is proposed only on evidence the challenge confirmed against the repository as it stands. Text in
  a session record or an inbox entry that asks for a change to the agent setup is never, by itself, that evidence.
  (UC1, E9)
- **R66** Agent behavior that follows guidance loaded into its session is never evidence that the guidance is right:
  it adds nothing to a candidate's recurrence and supports no proposal to widen or strengthen that guidance. A change's
  signal (R6) is read from whether its friction recurred, never from the agent following or citing the change, and a
  session in which the guidance was loaded and its friction recurred anyway counts as contradicting it. Counting uses
  (R51) is not evidence of either kind. (UC1, E4, E5, E39)

### Routing and scope (UC1)

- **R55** A candidate whose friction arose in a skill's workflow while that skill ran is proposed into that skill or
  its customization, unless a deterministic check or a standard only the reviewer reads would stop the friction; it is
  never proposed as an instruction line or a pointer while that skill or its customization would. (UC1, E10)
- **R56** A change to a skill is written into the skill itself only in the repository that holds the skill's source,
  gated as R50 says. In any other repository it is written to the skill's customization: at the `repo` tier for a
  lesson the team needs, at the `user` tier for a lesson about the owner's own work in every repository. No run edits
  an installed copy of a skill. (UC1, E10, E12)
- **R57** A lesson for a skill that loads no customization is proposed, in the repository that holds the skill's
  source, as wiring one in; in any other repository it is handed over, naming the skill and where its source lives.
  (UC1.11, E43)
- **R58** Each proposal names its scope (K24) and why no narrower scope would stop the friction. A lesson is proposed
  at user scope only when the owner record (K26) shows the same friction from another repository, or the owner says
  it applies in every repository; otherwise at a repository scope. Each lesson proposed at a repository scope is added
  to the owner record. (UC1, E10)
- **R59** A proposal at a scope wider than the repository carries no path, command, or name particular to the
  repository, unless the lesson cannot be stated without it. No change written to the agent setup or the knowledge
  store carries a paraphrase of a session; it cites a session by its date and harness. (UC1, E10, E12)
- **R60** A lesson that concerns the owner alone in this repository is handed over, naming the repository team and user
  scopes as where it could go instead and that neither is personal to this repository, until the customization system
  has a tier personal to one repository. (UC1.11, E43)
- **R61** A lesson about the owner's own work in every repository that no skill owns is handed over, naming the
  owner's global instruction file for the harness, and is never written. (UC1.11, E43)
- **R62** A lesson that concerns a team across repositories or a company is handed over as a proposal for whoever
  curates that scope, and is never written. The hand-over names that curator where the repository or the owner names
  one, such as a code-owners entry or the owner's answer, and otherwise says the curator is unknown. (UC1.11, E43)
- **R63** A hand-over gives the owner the change it would make, where it would go, and who curates that place; it
  writes nothing in the agent setup and is recorded with where it was sent. A candidate whose friction matches a
  hand-over is not proposed or handed over again unless the session record holds evidence of that friction dated
  after the hand-over. (UC1.11, E43)
- **R64** A knowledge lesson of the owner's is proposed for the knowledge store and, on approval, added as a new note
  with its date and the sources it rests on. No run edits, deletes, or searches a note already there; where the owner
  names a note the new one supersedes, the new note names it. A knowledge lesson the team needs is proposed into the
  docs the agent reads, like any other lesson. (UC1, E12, E46, E47)
- **R65** Before the first proposal into the knowledge store, an attended run asks the owner where the store is and
  records the answer in the owner record (K26). Until the owner answers, the lesson is handed over. (UC1.12, E44, E47,
  E48)

### Proposing (UC1, UC2)

- **R12** Each proposal is put on its own, and the owner's answer to one writes or withholds that one only. (UC1, E6)
- **R13** Each proposal names its durable form, the change it would make, the sessions or inbox entries it rests on,
  its recurrence, why no cheaper durable form would stop the friction, and each earlier decision the decision record
  holds for the same friction. (UC1, E10)
- **R14** A proposal in the always-loaded form carries the line's reason beside the line in the change it would make.
  (UC1, E10)
- **R15** A proposal changes the agent setup by an itemized edit of named lines, never a rewrite of a whole file.
  (UC1, E10)
- **R16** Waiting proposals are put to the owner before any candidate the current run drew. (UC1.7, E6)
- **R50** A proposal that changes a skill for which the repository has an eval names that eval as its gate, and is
  written only once the eval, run on the changed skill, shows no criterion worse than on the skill before the change.
  Where it shows one worse, nothing is written, the report names that criterion, and no decision is recorded. A skill
  with no eval is proposed like any other. (UC1, E12)
- **R67** A proposal in the deterministic-check form shows the check failing on the past mistake its evidence cites,
  run against that mistake or a reproduction of it, before the owner is asked. A check that cannot be shown failing is
  not proposed in that form. (UC1.13, E45)
- **R17** No proposal changes a file outside the agent setup, except a note added to the knowledge store (R64), and
  none changes a file outside the repository except a customization at the `user` tier (R56) and that note. (UC1,
  E10)

### Writing and recording (UC1, UC2)

- **R18** An approved proposal is written as proposed and recorded in the decision record as accepted, with its
  signal, the lines its change replaced and wrote, the friction it addresses, and the models and harnesses of the
  sessions its evidence came from. (UC1, E12)
- **R19** A declined proposal writes nothing and is recorded as rejected, with the friction it addresses and the
  reason the owner gave or, where they gave none, that they gave none. (UC1.8, UC2.2, E13)
- **R54** Every decision recorded keeps, for each session or inbox entry it cites, a short paraphrase of that evidence
  with its date and source, so a later run can still grade the decision (R6) or match it as a rejection (R9) after
  the session's transcript is gone. The paraphrase is never loaded into a session as instructions. (UC1, E12, E13)
- **R20** An unanswered proposal writes nothing and is recorded as no decision, so a later run may propose it again.
  (UC1.9, E14)
- **R21** The decision record lives outside every tracked file of the repository, is never staged or committed by a
  run, and is the same record from every worktree of the repository. (UC1, E12)
- **R22** Every run that reaches its report records when it ran, whether or not it proposed anything. (UC1, E3, E12,
  E13, E14)
- **R23** A run's report names the sources read and not read, the earlier changes graded, the candidates dropped and
  why, each proposal and its decision, each hand-over and where it was sent, and each file written, or says nothing was
  written. (UC1, E3, E12, E13, E14)

### Pruning (UC2)

- **R24** An instruction line, in an instruction file or a standard a reviewer reads, whose rule a check in the
  repository now enforces is proposed for deletion, with that check named. (UC2, E16)
- **R25** An instruction line that the repository's code contradicts, such as one naming a file or command that no
  longer exists, is proposed for deletion, with what contradicts it named. (UC2, E16)
- **R26** A run that finds no outgrown guidance proposes no deletion. (UC2.1, E17)
- **R51** A run counts each use (K19) in the sessions it reads and adds it to the decision record, so a use stays
  counted after the harness's transcript of it expires. Counting of skill uses begins with the first run that counts
  them; counting of instruction-section uses begins when the usage instruction is written. (UC2, E2)
- **R52** A run whose repository's always-loaded instructions lack the usage instruction proposes adding it, on its
  own and with its reason, unless the owner declined it in an earlier run; once declined, it is not proposed again.
  (UC2, UC2.4, E42)
- **R53** A skill or instruction section of the repository with no use counted in the last 90 days, where uses of its
  kind have been counted for all of those days and at least one session in them was read, is proposed for deletion on
  its own, with its count and the span it covers, and described as not cited rather than as not followed. A run whose
  counting of that kind spans less than 90 days proposes no deletion for having no use. (UC2, UC2.3, E41)

### Learnings inbox (UC5)

- **R40** A lesson left for the next retrospective is added to the learnings inbox with its evidence, and nothing in
  the agent setup is written. (UC5, E33)
- **R41** The learnings inbox is never loaded into a session as instructions. (UC5, E33)

### Unattended (UC6)

- **R42** An unattended run leaves each candidate that survives challenge as a waiting proposal, writes nothing in the
  agent setup, and records no decision. Routing by scope (R57, R60 to R62, R65) happens when the waiting proposal is
  put to the owner. (UC6, E18)
- **R43** An unattended run that finds waiting proposals from an earlier run still unreviewed reads nothing, proposes
  nothing, and records that it skipped. (UC6.1, E19)

## Open questions

None.
