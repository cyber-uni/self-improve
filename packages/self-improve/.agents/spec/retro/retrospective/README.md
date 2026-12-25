<!-- ail 1.0 -->

# retrospective

A retrospective turns what happened in a repository's agent sessions into owner-approved changes to its agent setup.

Read with the [retro spec](../README.md), which holds the terms, actors, and non-goals this one uses.

## Use cases

The decision graph is in [graph.md](./graph.md).

### **UC1** (assumed) — Run a retrospective (A1.1, A1.2, A1.4, A1.5, A1.6, A2.1, A4.1, A5.1)
<!-- ail -->

- Trigger (assumed) the owner asks for a retrospective, such as "run a retro", "what should my agents have learned this
  week?", or "turn these corrections into rules", or accepts an offer from UC3.
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `start`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Skill (primary): `/self-improve:retro`.
  - Skill: the offer a due check makes (UC3).
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) the session record no earlier run read, the learnings inbox, the decision record, and the repository as
  it stands.
  <!-- ail sdd.from: 258835e -->
- Success (assumed) every candidate that survives challenge is proposed on its own in its cheapest durable form; each
  approved proposal is written; each lesson for a scope or owner the skill does not write is handed over; every
  decision and hand-over is in the decision record with its signal, reason, or destination; the last run is recorded; the report says what was read, dropped, proposed, and written.
  <!-- ail sdd.from: a482967, f853138 -->
- Extensions (assumed):
  - **UC1.1** (assumed) A harness's session record cannot be read, or its format is not recognized: named as not read; the run goes
    on with the other sources.
    <!-- ail sdd.from: a482967 -->
  - **UC1.2** (assumed) No source holds anything since the last retrospective: no candidate is drawn; the run completes, with proposals only from waiting proposals or the prune pass.
    <!-- ail sdd.from: a482967 -->
  - **UC1.3** (assumed) Every candidate is dropped by challenge: none of them is proposed; the run completes, with proposals only from waiting proposals or the prune pass.
    <!-- ail sdd.from: a482967 -->
  - **UC1.4** (assumed) A candidate matches an earlier rejection and no evidence is newer than that rejection: not proposed.
    <!-- ail sdd.from: a482967 -->
  - **UC1.5** (assumed) A candidate's friction appears once: not proposed as an always-loaded line.
    <!-- ail sdd.from: a482967 -->
  - **UC1.6** (assumed) An earlier accepted change's signal shows it did not work: proposed for revert or replacement.
    <!-- ail sdd.from: a482967 -->
  - **UC1.7** (assumed) Waiting proposals exist: each is challenged again, one that no longer survives is dropped and reported, and the rest are put to the owner before new candidates.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
  - **UC1.8** (assumed) The owner declines a proposal: nothing written, the rejection recorded with its reason.
    <!-- ail sdd.from: a482967 -->
  - **UC1.9** (assumed) The owner does not answer a proposal: nothing written, nothing recorded as a decision, and the proposal kept as a waiting proposal.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
  - **UC1.10** (assumed) The run is not inside a git repository: stops and reports.
    <!-- ail sdd.from: a482967 -->
  - **UC1.11** (assumed) A lesson's scope or owner is one the skill does not write, such as how a skill itself behaves, or a skill with no customization, outside the repository that holds its source, the owner alone in this repository or in every repository with no skill to own it, a team across repositories, or a company: handed over, nothing written.
    <!-- ail sdd.from: f853138; sdd.decided-by: Council 2026-12-24 -->
  - **UC1.12** (assumed) A knowledge lesson of the owner's, and the owner has not named the knowledge store: the owner is asked
    where it is.
    <!-- ail sdd.from: f853138 -->
  - **UC1.13** (assumed) A check cannot be shown failing on the mistake it is meant to catch, or fails on the repository as it stands: not proposed as a check; the next form is tried, and the places that already break it are reported.
    <!-- ail sdd.from: f853138 -->
  - **UC1.14** (assumed) An approved change cannot be written, or its skill's eval cannot be run: nothing written for that change, no decision recorded, the proposal kept waiting, and the failure recorded and reported with its source; a failure the retro skill caused that was recorded before becomes a candidate about the retro skill.
    <!-- ail sdd.decided-by: Council 2026-12-24 -->
  - **UC1.15** (assumed) The decision record cannot be read: the run stops before proposing, keeps the file untouched, records nothing, and reports what could not be read and its source.
    <!-- ail sdd.decided-by: Council 2026-12-24 -->
  - **UC1.16** (assumed) The owner record exists and cannot be read: the run goes on, proposes every lesson at a repository scope, hands over each knowledge lesson of the owner's, keeps the file untouched, and reports it with its source.
    <!-- ail sdd.decided-by: Council 2026-12-24 -->
  <!-- ail sdd.from: a482967 -->

### **UC2** (assumed) — Prune outgrown guidance (A1.4, A4.1)
<!-- ail -->

- Trigger (assumed) a retrospective runs (UC1).
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `prune`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Skill (primary): `/self-improve:retro`, as part of each run.
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) the repository's instruction files, skills, and the standards a reviewer reads, its checks, its code, the retro setting's usage tracking, and the uses the decision record has counted.
  <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24 -->
- Success (assumed) each instruction that a check now enforces, or that the code contradicts, is proposed for deletion on its own, with the check or the code that shows it; with usage tracking on, so is each skill or instruction section unused over a long tracked span, with the usage that shows it, and where the usage instruction is missing, it is proposed.
  <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24 -->
- Extensions (assumed):
  - **UC2.1** (assumed) Nothing is outgrown: no deletion proposed.
    <!-- ail sdd.from: a482967 -->
  - **UC2.2** (assumed) The owner declines a deletion: the instruction is kept, the rejection recorded with its reason, and the deletion proposed again only on evidence newer than the decline.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
  - **UC2.3** (assumed) A skill or instruction section was first seen, or uses of its kind have been counted, less than 90 days ago, or it has been available in fewer than 20 counted sessions: it is not proposed for having no use.
    <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24 -->
  - **UC2.4** (assumed) The owner declined the usage instruction in an earlier run: it is not proposed again, and instruction
    sections are never proposed for having no use.
    <!-- ail sdd.from: c3c3899 -->
  - **UC2.5** (assumed) The counted span is not fully covered for a harness, by uses that can be traced: nothing of that kind is proposed for having no use.
    <!-- ail -->
  <!-- ail sdd.from: a482967 -->

### **UC5** (assumed) — Leave a lesson for the next retrospective (A3.2)
<!-- ail -->

- Trigger (assumed) an agent notices, during a session, a lesson about the agent setup, as the Retrospectives addition
  directs it to leave one rather than write it into the setup.
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `inbox`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Skill (primary): `/self-improve:retro`, asked to note a lesson.
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) the lesson and its evidence.
  <!-- ail sdd.from: a482967 -->
- Success (assumed) the lesson is in the learnings inbox, and the next retrospective reads it as a candidate.
  <!-- ail sdd.from: a482967 -->
- Extensions:
  - **UC5.1** (assumed) The run is not inside a git repository: the lesson is not kept, and the agent is told why.
    <!-- ail -->
  - **UC5.2** (assumed) The lesson comes with no evidence: the lesson is not kept, and the agent is told that it needs evidence.
    <!-- ail -->
  - **UC5.3** (assumed) The learnings inbox cannot be written: the lesson is not kept, and the agent is told why.
    <!-- ail -->

### **UC6** (assumed) — Run a retrospective with no user (A6.1, A1.2)
<!-- ail -->

- Trigger (assumed) the skill is invoked in an unattended run.
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `start`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Headless (primary): a harness's non-interactive mode invoking `/self-improve:retro`.
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) as UC1.
  <!-- ail sdd.from: a482967 -->
- Success (assumed) every candidate that survives challenge, and every deletion, revert, replacement, and usage instruction the run would propose, is left as a waiting proposal; nothing in the agent setup is written and no decision is recorded.
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
- Extensions (assumed):
  - **UC6.1** (assumed) Proposals an earlier unattended run left have not been put to the owner: the run is skipped.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
  <!-- ail sdd.from: a482967 -->

## Criteria

- **R68** (assumed) A run records in the decision record each occasion it finds of an accepted change, with its date, its model and harness, and whether the friction recurred, and grades that change (R6, R7) over every occasion recorded, by this run or an earlier one. (UC1, E4, E5)
  <!-- ail sdd.serves: UC1 -->
- **R69** (assumed) A lesson left outside a git repository, with no evidence, or while the learnings inbox cannot be written, is not added to the inbox, writes nothing in the agent setup, and the reply says why. (UC5.1, UC5.2, UC5.3, E49)
  <!-- ail sdd.serves: UC5.1, UC5.2, UC5.3 -->
- **R70** (directed) A run proposes no deletion of a skill, or of an instruction section, for having no use unless, for every harness whose session record for this repository a run has found, readable or not, the whole 90 days is covered (R73) by a record that would show a use of that kind (R51) had there been one. For a skill, that is a record that shows skill loads as recorded: one where they are inferred or unknown covers none of the span, though a use it does show is counted. For an instruction section, it is a record that shows what the agent named under the usage instruction (K20). The report names the harness or the uncovered span as the reason. (UC2.5, E52)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC2.5 -->
- **R73** (directed) A run with usage tracking on records in the decision record, for each harness, the span of time whose sessions it read, whether that harness's record would show a skill load had there been one, as recorded (every load shows as a load), inferred (some or all loads show only as a read of the skill's file), or unknown, and whether it would show what the agent named under the usage instruction (K20), the only trace of an instruction section's use. The span starts where the last covered one ended only when the record still reaches back that far, and otherwise at the oldest session still there, leaving a gap that is not covered. Time whose sessions were read with usage tracking off is not covered. (UC2, E61)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC2 -->

### Reading (UC1)

- **R1** (assumed) A run outside a git repository writes nothing, proposes nothing, and says why it stopped. (UC1.10, E1)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.10 -->
- **R2** (approved) A run reads the session record of each harness it can read, limited to sessions in this repository and to
  what of them no earlier run that reached its report read, or to every recorded session where no run has. (UC1, E2)
  <!-- ail sdd.from: 258835e; sdd.serves: UC1 -->
- **R45** (approved) A session an earlier run read to its end is not read again, and a session that went on after an earlier run
  read it is read from where that run stopped. (UC1, E2)
  <!-- ail sdd.from: 258835e; sdd.serves: UC1 -->
- **R3** (assumed) A run reads every entry of the learnings inbox as a candidate, and an entry the run proposed, or dropped, is
  not read as a candidate by a later run. (UC1, E2)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R48** (approved) A run reads, where each is present: the Claude Code, Codex, and Gemini CLI transcripts of sessions in this
  repository; Claude Code's auto-memory for this repository; and, where a forge CLI is set up, the repository's merged
  pull requests with their review threads. It also tries the session record of every other harness that
  [`global-instructions`](https://github.com/repobuddy/buddy-agent-harness/blob/main/packages/buddy-agent-harness/.agents/spec/global-instructions/README.md)
  names, under R4 where it cannot read one. (UC1, E2)
  <!-- ail sdd.from: 397ddd7; sdd.serves: UC1 -->
- **R4** (assumed) A run whose harness's session record cannot be read, or is in a format it does not recognize, names that
  harness as not read in its report and still reads every other source. (UC1.1, E2)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.1 -->
- **R5** (assumed) A run that finds nothing in any source since the last retrospective draws no candidate, records the run, and reports that it found nothing to learn from; it still handles waiting proposals (R16, R43) and runs its prune pass (UC2) as their criteria say. (UC1.2, E3)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.2 -->
- **R78** (directed) A run that finds a decision record that exists and cannot be read finds it corrupt: it stops before proposing anything, keeps the file untouched, records nothing, and its report says what could not be read and the source of the corruption (R81). A decision record that does not exist yet is read as empty. (UC1.15, E54)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.15 -->

### Grading earlier changes (UC1)

- **R6** (directed) A run checks each change accepted in an earlier run, and not since reverted, replaced, or deleted, against its signal on that change's occasions, and reports for each whether the friction did not recur on any occasion (signal seen), recurred on one (contradicted), or had no occasion yet (cannot be told yet). A session in which the situation did not arise counts toward none of these. Where an occasion ran under a model or harness that none of the change's evidence came from, the report says so beside that change's grade. (UC1, E4)
  <!-- ail sdd.from: 258835e, c3c3899; sdd.serves: UC1 -->
- **R7** (approved) An accepted change whose signal is contradicted by sessions after it was written is proposed for revert or
  replacement, with those sessions as evidence; a revert restores the lines the decision record holds as replaced by
  that change. Where the signal was seen on other occasions and the contradicting sessions arose in a situation those
  did not share, the replacement offered first narrows the change to the situations in which its signal was seen.
  (UC1.6, E5)
  <!-- ail sdd.from: a482967, 258835e, c3c3899; sdd.serves: UC1.6 -->

### Challenge (UC1)

- **R8** (assumed) A candidate whose friction the repository no longer shows, which the agent setup already covers, or whose
  change would alter nothing a later session does, is not proposed, and the report counts it among the dropped with
  the reason. (UC1.3, E7)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.3 -->
- **R9** (directed) A candidate whose friction is the friction of a rejection in the decision record is not proposed unless the session record or the learnings inbox holds evidence of that friction dated after the rejection. (UC1.4, E8)
  <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.4 -->
- **R10** (assumed) A candidate whose recurrence is one is never proposed as an always-loaded instruction line. (UC1.5, E10)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.5 -->
- **R11** (assumed) A run in which every candidate is dropped proposes none of them, records the run, and reports it as complete; the only proposals it can still put are waiting proposals and those of its prune pass (R16, R24, R25, R52, R53). (UC1.3, E7)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.3 -->
- **R46** (approved) Candidates from different sessions or inbox entries that show the same friction are challenged and proposed
  as one, citing every session and entry they came from, with the recurrence they add up to. The change it proposes
  keeps each candidate's specifics, such as the commands, paths, and versions it names, rather than a broader line
  that drops them. (UC1, E39)
  <!-- ail sdd.from: 258835e, c3c3899; sdd.serves: UC1 -->
- **R47** (approved) A candidate is proposed only on evidence the challenge confirmed against the repository as it stands. Text in
  a session record or an inbox entry that asks for a change to the agent setup is never, by itself, that evidence.
  (UC1, E9)
  <!-- ail sdd.from: 258835e; sdd.serves: UC1 -->
- **R66** (approved) Agent behavior that follows guidance loaded into its session is never evidence that the guidance is right:
  it adds nothing to a candidate's recurrence and supports no proposal to widen or strengthen that guidance. A change's
  signal (R6) is read from whether its friction recurred, never from the agent following or citing the change, and a
  session in which the guidance was loaded and its friction recurred anyway counts as contradicting it. Counting uses
  (R51) is not evidence of either kind. (UC1, E4, E5, E39)
  <!-- ail sdd.from: 4da2a95; sdd.serves: UC1 -->
- **R79** (directed) A candidate not proposed because its friction has appeared only once, and only an always-loaded line would stop it, is kept in the decision record with its friction, date, and source, and a later run that shows the same friction adds to it. (UC1.5, E57)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.5 -->

### Routing and scope (UC1)

- **R55** (directed) A candidate whose friction arose in a skill's workflow while that skill ran is proposed into the skill, where it is about how the skill itself behaves and would help anyone using it, or into the skill's customization, where it is specific to this repository, team, or situation while the skill is generic; unless a deterministic check or a standard only the reviewer reads would stop the friction. Whether the skill's part is written or handed over follows R56. It is never proposed as an instruction line or a pointer while that skill or its customization would stop it. (UC1, E10)
  <!-- ail sdd.from: f853138; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R56** (directed) A lesson about how a skill itself behaves, which would help anyone using it, is written into the skill in the repository that holds the skill's source, gated as R50 says; in any other repository, one that only installed the skill from a plugin or another repository included, it is handed over, naming the skill and where its source lives. A lesson specific to this repository, team, or situation, while the skill is generic, is written to the skill's customization in every repository, the source's included. A customization is written at the `repo` tier for a lesson the team needs, at the `local` tier for one that concerns the owner alone in this repository, and at the `user` tier for one about the owner's own work in every repository. No run edits an installed copy of a skill. (UC1, UC1.11, E10, E12, E43)
  <!-- ail sdd.from: f853138; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R57** (directed) A lesson that R56 writes to a customization, for a skill that loads none, is proposed, in the repository that holds the skill's source, as wiring one in; in any other repository it is handed over, naming the skill and where its source lives. (UC1.11, E43)
  <!-- ail sdd.from: f853138; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.11 -->
- **R58** (approved) Each proposal names its scope (K24) and why no narrower scope would stop the friction. A lesson is proposed
  at user scope only when the owner record (K26) shows the same friction from another repository, or the owner says
  it applies in every repository; otherwise at a repository scope. Each lesson proposed at a repository scope is added
  to the owner record. (UC1, E10)
  <!-- ail sdd.from: f853138, 4da2a95; sdd.serves: UC1 -->
- **R59** (approved) A proposal at a scope wider than the repository carries no path, command, or name particular to the
  repository, unless the lesson cannot be stated without it. No change written to the agent setup or the knowledge
  store carries a paraphrase of a session; it cites a session by its date and harness. (UC1, E10, E12)
  <!-- ail sdd.from: 4da2a95; sdd.serves: UC1 -->
- **R60** (directed) A lesson that concerns the owner alone in this repository and that no skill owns is handed over, naming the repository team and user scopes as where it could go instead and that neither is personal to this repository. (UC1.11, E43)
  <!-- ail sdd.from: 4da2a95; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.11 -->
- **R61** (approved) A lesson about the owner's own work in every repository that no skill owns is handed over, naming the
  owner's global instruction file for the harness, and is never written. (UC1.11, E43)
  <!-- ail sdd.from: f853138; sdd.serves: UC1.11 -->
- **R62** (approved) A lesson that concerns a team across repositories or a company is handed over as a proposal for whoever
  curates that scope, and is never written. The hand-over names that curator where the repository or the owner names
  one, such as a code-owners entry or the owner's answer, and otherwise says the curator is unknown. (UC1.11, E43)
  <!-- ail sdd.from: f853138, 4da2a95; sdd.serves: UC1.11 -->
- **R63** (directed) A hand-over gives the owner the change it would make, where it would go, and who curates that place; it writes nothing in the agent setup and is recorded with where it was sent. A candidate whose friction matches a hand-over is not proposed or handed over again unless the session record or the learnings inbox holds evidence of that friction dated after the hand-over. (UC1.11, E43)
  <!-- ail sdd.from: 4da2a95, f853138; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.11 -->
- **R64** (approved) A knowledge lesson of the owner's is proposed for the knowledge store and, on approval, added as a new note
  with its date and the sources it rests on. No run edits, deletes, or searches a note already there; where the owner
  names a note the new one supersedes, the new note names it. A knowledge lesson the team needs is proposed into the
  docs the agent reads, like any other lesson. (UC1, E12, E46, E47)
  <!-- ail sdd.from: f853138, 4da2a95; sdd.serves: UC1 -->
- **R65** (approved) Before the first proposal into the knowledge store, an attended run asks the owner where the store is and
  records the answer in the owner record (K26). Until the owner answers, the lesson is handed over. (UC1.12, E44, E47,
  E48)
  <!-- ail sdd.from: 4da2a95; sdd.serves: UC1.12 -->
- **R83** (directed) A run that finds an owner record (K26) that exists and cannot be read goes on: it proposes every lesson at a repository scope, even one the owner says applies in every repository (R58), hands over each knowledge lesson of the owner's, naming the knowledge store as where it would go, keeps the file untouched and adds nothing to it, and its report says what could not be read and its source (R81). An owner record that does not exist yet is read as empty. (UC1.16, E60)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.16 -->

### Proposing (UC1, UC2)

- **R12** (assumed) Each proposal is put on its own, and the owner's answer to one writes or withholds that one only. (UC1, E6)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R13** (approved) Each proposal names its durable form, the change it would make, the sessions or inbox entries it rests on,
  its recurrence, why no cheaper durable form would stop the friction, and each earlier decision the decision record
  holds for the same friction. (UC1, E10)
  <!-- ail sdd.from: a482967, c3c3899; sdd.serves: UC1 -->
- **R14** (assumed) A proposal in the always-loaded form carries the line's reason beside the line in the change it would make.
  (UC1, E10)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R15** (assumed) A proposal changes an existing file of the agent setup by an itemized edit of named lines, never by rewriting the file; it may also create a new file, such as a check or a skill, or delete a whole file it proposes to remove, naming that file. (UC1, E10)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R16** (directed) Each waiting proposal is challenged again before it is put to the owner; one that no longer survives is not put, and the report names it and why; those that survive are put before any candidate the current run drew. (UC1.7, E6)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.7 -->
- **R50** (directed) A proposal that changes a skill, or writes or changes a skill's customization (K22), where the repository has an eval for that skill, names that eval as its gate, and is written only once the eval, run on the changed skill or with the changed customization, shows no criterion worse than before the change. Where it shows one worse, or cannot be run, nothing is written, no decision is recorded, the proposal is kept as a waiting proposal that does not make an unattended run skip, and the report names that criterion or why the eval did not run. A skill with no eval is proposed like any other. (UC1, E12, E55)
  <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R67** (approved) A proposal in the deterministic-check form shows the check failing on the past mistake its evidence cites,
  run against that mistake or a reproduction of it, before the owner is asked. A check that cannot be shown failing is
  not proposed in that form. (UC1.13, E45)
  <!-- ail sdd.from: f853138; sdd.serves: UC1.13 -->
- **R17** (directed) No proposal changes a file outside the agent setup, except a note added to the knowledge store (R64), and none changes a file outside the repository except a customization at the `user` or `local` tier (R56) and that note. (UC1, E10)
  <!-- ail sdd.from: 4da2a95; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R80** (directed) A deletion, revert, or replacement the owner declined is proposed again only on evidence dated after the decline, such as a new check, a code change, or a new contradicting occasion. (UC1.8, UC2.2, E13)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC2.2, UC1.8 -->
- **R85** (directed) A proposal in the deterministic-check form is not made when the check, run on the repository as it stands, fails: the lesson goes to the next durable form that would stop its friction, and the report names each place in the repository that already breaks the check. (UC1.13, E45)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.13 -->

### Writing and recording (UC1, UC2)

- **R18** (approved) An approved proposal is written as proposed and recorded in the decision record as accepted, with its
  signal, the lines its change replaced and wrote, the friction it addresses, and the models and harnesses of the
  sessions its evidence came from. (UC1, E12)
  <!-- ail sdd.from: a482967, c3c3899; sdd.serves: UC1 -->
- **R19** (assumed) A declined proposal writes nothing and is recorded as rejected, with the friction it addresses and the
  reason the owner gave or, where they gave none, that they gave none. (UC1.8, UC2.2, E13)
  <!-- ail sdd.from: c3c3899, UC2.2; sdd.serves: UC1.8 -->
- **R54** (assumed) Every decision recorded keeps, for each session or inbox entry it cites, a short paraphrase of the evidence with its date and source, enough to grade the decision (R6) and to match it as a rejection (R9) without the session's transcript. The paraphrase is never loaded into a session as instructions. (UC1, E12, E13)
  <!-- ail sdd.from: f3713fc; sdd.serves: UC1 -->
- **R20** (directed) An unanswered proposal writes nothing and is recorded as no decision; it is kept as a waiting proposal until the owner answers, and does not make an unattended run skip. (UC1.9, E14)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.9 -->
- **R21** (assumed) The decision record lives outside the repository and every one of its worktrees, is never staged or committed by a run, and is the same record from every worktree of the repository. (UC1, E12)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R22** (assumed) Every run that reaches its report records when it ran, whether or not it proposed anything. (UC1, E3, E12,
  E13, E14)
  <!-- ail sdd.from: a482967; sdd.serves: UC1 -->
- **R23** (assumed) A run's report names the sources read and not read, the earlier changes graded, the candidates dropped and
  why, each proposal and its decision, each hand-over and where it was sent, and each file written, or says nothing was
  written. (UC1, E3, E12, E13, E14)
  <!-- ail sdd.from: a482967, 4da2a95; sdd.serves: UC1 -->
- **R76** (directed) An approved change that cannot be written, or whose skill's eval cannot be run (R50), writes nothing for that change and records no decision, the proposal is kept as a waiting proposal that does not make an unattended run skip, and the report says what failed and its source (R81). (UC1.14, E55)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.14 -->
- **R77** (directed) Each write of an approved change that fails, and each skill eval that cannot be run, is recorded in the decision record with what failed, when, and its source (R81), and the report says whether the same failure was recorded before; only failures whose source is the retro skill or unknown count as the same failure recorded before. (UC1.14, E55)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.14 -->
- **R81** (directed) A run attributes each failure (R77), each failed write of the decision record, and each corrupt decision record or owner record to one source: the harness, only where a limit the harness imposes shows it, such as a permission or sandbox denial, a tool the harness lacks, or a session cut off mid-write; the retro skill itself, where the failure follows from what the skill did or gave a tool, such as a wrong path, even when the error came through the harness's tool; or unknown, where nothing shows which. One whose source is the harness is reported as the harness's and never becomes a proposal. (UC1.14, UC1.15, UC1.16, E54, E55, E60)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.14, UC1.15 -->
- **R82** (directed) A run whose own write of the decision record fails says so in its report, with its source (R81); a later run that finds the file exists and cannot read it treats it as corrupt (R78). (UC1)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R84** (directed) A failure whose source is the retro skill (R81), which the decision record shows recorded before (R77), becomes a candidate about how the retro skill itself behaves, with the recorded failures as its evidence: it is challenged like any candidate and, surviving, routed as R56 says, written into the skill only in the repository that holds the skill's source and handed over elsewhere, naming the skill and where its source lives. (UC1.14, E55)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.14 -->

### Pruning (UC2)

- **R24** (approved) An instruction line, in an instruction file or a standard a reviewer reads, whose rule a check in the
  repository now enforces is proposed for deletion, with that check named. (UC2, E16)
  <!-- ail sdd.from: a482967; sdd.serves: UC2 -->
- **R25** (approved) An instruction line that the repository's code contradicts, such as one naming a file or command that no
  longer exists, is proposed for deletion, with what contradicts it named. (UC2, E16)
  <!-- ail sdd.from: a482967; sdd.serves: UC2 -->
- **R26** (approved) A run that finds no outgrown guidance proposes no deletion. (UC2.1, E17)
  <!-- ail sdd.from: a482967; sdd.serves: UC2.1 -->
- **R51** (directed) With usage tracking on, a run counts each use (K19) in the sessions it reads and adds it to the decision record, with the counted sessions each skill and instruction section was available to load in; a counted use stays counted after the harness's transcript of it expires. A read of a skill's file counts as a load where the harness's record shows that load no other way. A use of an instruction section is counted only from what the agent names under the usage instruction (K20). Counting of skill uses begins with the first run that counts them; counting of instruction-section uses begins when the usage instruction is written. With usage tracking off, a run counts no use. (UC2, E61)
  <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24; sdd.serves: UC2 -->
- **R52** (directed) A run with usage tracking on, whose repository's always-loaded instructions lack the usage instruction, proposes adding it, on its own and with its reason, unless the owner declined it in an earlier run; once declined, it is not proposed again. With usage tracking off, it is not proposed. (UC2, UC2.4, E42)
  <!-- ail sdd.from: c3c3899, UC2.4; sdd.decided-by: Council 2026-12-24; sdd.serves: UC2 -->
- **R53** (directed) With usage tracking on, a skill or instruction section of the repository is proposed for deletion on its own for having no use only when it was first seen at least 90 days ago, uses of its kind have been counted for all of the last 90 days with at least one session in them read, no use of it was counted in those days, it has been available to load in at least 20 counted sessions, and no use of it was counted in the last 20 of them. R70 can still withhold it. The proposal gives its count and the span it covers, and describes it as not cited rather than as not followed. (UC2, UC2.3, E41)
  <!-- ail sdd.from: c3c3899, UC2.3; sdd.decided-by: Council 2026-12-24; sdd.serves: UC2 -->
- **R75** (directed) With usage tracking on, a run counts each harness's skill loads from its session record, whether or not the harness also reports its skill usage. A use such a report shows is added to them where the session record does not already show that use, and only where the report dates it and ties it to this repository; a use it gives no date, or counts across repositories, is not counted. A report is never evidence that a skill was not used: what it leaves out, or lists as unused, removes no use and covers no span (R73). (UC2, E61)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC2 -->

### Learnings inbox (UC5)

- **R40** (assumed) A lesson left for the next retrospective is added to the learnings inbox with its evidence and the session it was left in, or that session's date and harness where it cannot be identified, and nothing in the agent setup is written; it counts toward recurrence as K16 says. (UC5, E33)
  <!-- ail sdd.from: a482967; sdd.serves: UC5 -->
- **R41** (assumed) The learnings inbox is never loaded into a session as instructions. (UC5, E33)
  <!-- ail sdd.from: a482967; sdd.serves: UC5 -->

### Unattended (UC6)

- **R42** (directed) An unattended run leaves each candidate that survives challenge, each deletion its prune pass would propose (R24, R25, R53), each revert or replacement (R7), and the usage instruction (R52) as a waiting proposal, writes nothing in the agent setup, and records no decision. Routing by scope and every hand-over (R56 to R58, R60 to R63, R65) happen when the waiting proposal is put to the owner. (UC6, E18)
  <!-- ail sdd.from: a482967, 4da2a95; sdd.decided-by: Council 2026-12-24; sdd.serves: UC6 -->
- **R43** (directed) An unattended run that finds proposals an earlier unattended run left, not yet put to the owner, reads nothing, proposes nothing, and records only that it skipped: it does not count as a run that reached its report and does not record when the last retrospective ran. (UC6.1, E19)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24; sdd.serves: UC6.1 -->

## Open questions

None open.
