---
metadata:
  ail: "0.1"
  ail.imports.prune: ../prune/spec.md
  ail.imports.inbox: ../inbox/spec.md
  ail.imports.self-improve: https://github.com/cyber-uni/self-improve
---

# reflection

A reflection turns what happened in a repository's agent sessions into owner-approved changes to its agent setup.

Read with the [reflect spec](../README.md), which holds the terms, actors, and non-goals this one uses.

## Use cases

The decision graph is in [graph.md](./graph.md).

### **UC1** — Run a reflection (A1.1, A1.2, A1.4, A1.5, A1.6, A2.1, A4.1, A5.1)
<!-- ail -->
(assumed)

- Trigger (assumed) the owner asks for a reflection, such as "reflect on this session", "what should my agents have learned this
  week?", or "turn these corrections into rules", or accepts an offer from UC3.
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `start`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Skill (primary): `/self-improve:reflect`.
  - Skill: the offer a due check makes (UC3).
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) the session record no earlier run read, the learnings inbox, the decision record, and the repository as
  it stands.
  <!-- ail sdd.from: 258835e -->
- Success (accepted) every candidate that survives challenge, except one R79 keeps, is proposed on its own in its cheapest durable form; each approved proposal is written; each lesson for a scope or owner the skill does not write is handed over; every decision and hand-over is in the decision record with its signal, reason, or destination; the last run is recorded; the report says what was read, dropped, proposed, and written.
  <!-- ail sdd.from: a482967, f853138; sdd.decided-by: Council 2026-12-25 -->
- Extensions (assumed):
  - **UC1.1** (assumed) A harness's session record, the merged pull requests, or the learnings inbox cannot be read, or its format is not recognized: named as not read; the run goes on with the other sources.
    <!-- ail sdd.from: a482967 -->
  - **UC1.2** (assumed) No source holds anything since the last reflection, and no repeated failure of the reflect skill is pending (R84): no candidate is drawn; the run completes, with proposals only from waiting proposals or the prune pass.
    <!-- ail sdd.from: a482967 -->
  - **UC1.3** (accepted) Every candidate is dropped by challenge: none of them is proposed; the run completes, with proposals only from waiting proposals, the prune pass, or an earlier change whose signal is contradicted.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-28 -->
  - **UC1.4** (assumed) A candidate matches an earlier rejection and no evidence is newer than that rejection: not proposed.
    <!-- ail sdd.from: a482967 -->
  - **UC1.5** (accepted) A candidate's recurrence for its scope (K16) is one, and it is not high impact (K28): not proposed as an always-loaded line.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-25 -->
  - **UC1.6** (assumed) An earlier accepted change's signal shows it did not work: proposed for revert or replacement.
    <!-- ail sdd.from: a482967 -->
  - **UC1.7** (accepted) Waiting proposals exist: each is challenged again, one that no longer survives is dropped and reported, and the rest are put to the owner before new candidates, except high-impact ones, which go first (R102).
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24, Council 2026-12-25 -->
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
  - **UC1.14** (assumed) An approved change cannot be written, or its skill's eval cannot be run: nothing written for that change, no decision recorded, the proposal kept waiting, and the failure recorded and reported with its source; a failure the reflect skill caused that was recorded before becomes a candidate of the next run that draws candidates, about the reflect skill.
    <!-- ail sdd.decided-by: Council 2026-12-24 -->
  - **UC1.15** (assumed) The decision record exists and cannot be read: the run stops before proposing, keeps the file untouched, records nothing, and reports what could not be read and its source.
    <!-- ail sdd.decided-by: Council 2026-12-24 -->
  - **UC1.16** (assumed) The owner record exists and cannot be read: the run goes on, proposes at a repository scope what it would have proposed at user scope, hands over each knowledge lesson of the owner's, keeps the other hand-overs, keeps the file untouched, and reports it with its source.
    <!-- ail sdd.decided-by: Council 2026-12-24 -->
  - **UC1.17** (assumed) The owner record cannot be written: the run goes on, and the failure is recorded and reported with its source.
    <!-- ail sdd.decided-by: Council 2026-12-24 -->
  - **UC1.18** (accepted) The owner leaves before the run's report: every unanswered proposal stays waiting, the run is not recorded, and nothing it read counts as read, proposed, dropped, or joined.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC1.19** (accepted) The run cannot save its proposals before the first is put: it stops before asking and reports the failed write.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC1.20** (accepted) A high-impact lesson: proposed ahead of the others, and right away even when seen only once.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC1.21** (derived) The owner gives their own wording for a proposal: it becomes the proposal, is checked like any, and is written on their approval (R117).
    <!-- ail from: R117 -->
  - **UC1.22** (derived) Lines an approved change names were edited after it was drawn: it is not written over the edit, and is shown again (R118).
    <!-- ail from: R118 -->
  - **UC1.23** (derived) A session or inbox entry read holds a secret: nothing the run proposes, hands over, writes, reports, or records repeats it (R119).
    <!-- ail from: R119 -->
  - **UC1.24** (derived) Only part of what was listed to read was received: only that is marked read, the report says what was not, and a later run lists it again (R123).
    <!-- ail from: R123 -->
  - **UC1.25** (derived) The owner asked for sessions to be read again: the run reads them from their start, and they add nothing to recurrence (R124).
    <!-- ail from: R124 -->
  - **UC1.26** (derived) A change nearly the same as a declined, reverted, or replaced one: not proposed, and named with its harm or reason; a different one for the same friction is proposed saying what is different (R176); one the owner asks for is proposed, naming the earlier decision (R178).
    <!-- ail from: R176, R178 -->
  - **UC1.27** (derived) The owner asked for a change once declined, reverted, or replaced: it is proposed, naming the earlier decision and its harm or reason (R178).
    <!-- ail from: R178 -->
  <!-- ail sdd.from: a482967 -->

### **UC6** — Run a reflection with no user (A6.1, A1.2)
<!-- ail -->
(assumed)

- Trigger (assumed) the skill is invoked in an unattended run.
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `start`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Headless (primary): a harness's non-interactive mode invoking `/self-improve:reflect`.
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) as UC1.
  <!-- ail sdd.from: a482967 -->
- Success (accepted) every candidate that survives challenge, except one R79 keeps, and every deletion, revert, replacement, and usage instruction the run would propose, is left as a waiting proposal, up to the three highest ranked with those already waiting; nothing in the agent setup is written and no decision is recorded.
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24, Council 2026-12-25, Council 2026-12-28 -->
- Extensions (assumed):
  - **UC6.1** (accepted) Proposals from earlier runs still wait: the run goes on, and its own proposals are combined with them, only the top three kept.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24, Council 2026-12-28 -->
  - **UC6.2** (accepted) The run cannot save its proposals: it stops and reports the failed write.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC6.3** (derived) The run is not inside a git repository, or a source or a record cannot be read: as in a reflection (UC1.1, UC1.10, UC1.15, UC1.16), except that nothing is handed over: a lesson UC1.16 would hand over is left waiting (R42).
    <!-- ail from: R1, R42 -->
  <!-- ail sdd.from: a482967 -->

### **UC7** — Take one high-impact lesson through on its own (A1.1, A1.2)
<!-- ail sdd.decided-by: Council 2026-12-25 -->
(accepted)

- Trigger (accepted) the owner gives a high-impact direction, the agent offers when the current task ends to turn that lesson into a proposal, and the owner says yes; or the owner asks for one lesson to be taken through.
  <!-- ail sdd.decided-by: Council 2026-12-25 -->
- Entry node (accepted) `one`.
  <!-- ail sdd.decided-by: Council 2026-12-25 -->
- Entry points (accepted) Skill (primary): `/self-improve:reflect`, asked to take one lesson through.
  <!-- ail sdd.decided-by: Council 2026-12-25 -->
- Inputs (accepted) the one lesson and the message that gave it, the decision record, the owner record, and the repository as it stands.
  <!-- ail sdd.decided-by: Council 2026-12-25 -->
- Success (accepted) the lesson passes the usual checks and the owner is shown the change to approve, or is told why it is not proposed.
  <!-- ail sdd.decided-by: Council 2026-12-25 -->
- Extensions:
  - **UC7.1** (accepted) Reminders are off: the agent offers nothing.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC7.2** (accepted) The owner says no: recorded, and the lesson is not offered or proposed again without new evidence.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC7.3** (accepted) A check drops the lesson: nothing is proposed, and the owner is told why.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC7.4** (accepted) The owner declines the proposal or does not answer it, an approved change cannot be written, the run is not inside a git repository, or a record cannot be read or written: as in a reflection (UC1.8, UC1.9, UC1.14 to UC1.17, UC1.10, UC1.19).
    <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30 -->
  - **UC7.5** (accepted) The owner does not answer the offer: nothing is recorded, and the lesson can be offered or drawn again.
    <!-- ail sdd.decided-by: Council 2026-12-28 -->
  - **UC7.6** (derived) The lesson asked for is a change once declined, reverted, or replaced: it is proposed, naming the earlier decision and its harm or reason (R178).
    <!-- ail from: R178 -->

## Criteria

**How these criteria are verified.** By a deterministic test alone: R1, R3, R10, R14, R43, R104, R107, R109, R111, R112, R121, R124. By a deterministic test for the ranking, and an eval for noticing a change already in the files: R114. Every other criterion is checked by an eval, since the agent's judgment or wording is under test. What a script decides on the way is tested in the [script spec](../../../../skills/reflect/script.spec.md).

- **R68** (assumed) A run records in the decision record each occasion it finds of an accepted change, with its date, its model and harness, and whether the friction recurred, and grades that change (R6, R7) over every occasion recorded, by this run or an earlier one. (UC1, E4, E5)
  <!-- ail sdd.serves: UC1 -->
- **R99** (accepted) A candidate whose friction is the friction of a waiting proposal is not proposed beside it: it joins that proposal, which gains any new evidence and is high impact if any of its evidence makes it so (K28). (UC1.7, E83)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1.7 -->
- **R100** (accepted) A run that cannot save its proposals stops there: it puts no proposal, writes nothing in the agent setup, records no decision, and says the write failed and its source (R81). (UC1.19, UC6.2, E84)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1.19 -->
- **R101** (accepted) A run rates whether each candidate is high impact (K28), and each proposal of a high-impact one shows the owner that rating with the evidence it rests on. (UC1.20, E85)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1.20 -->
- **R102** (accepted) A high-impact candidate (K28) is proposed ahead of every proposal that is not high impact, earlier waiting ones included, and among high-impact ones, waiting ones first. One whose recurrence for its scope (K16) is one is still proposed in that run, in an always-loaded line where no cheaper durable form would stop it; a deterministic check, a script, and the other cheaper forms are still tried first, and nothing is written without the owner's yes. In an unattended run it is ranked as R43 says. (UC1.20, E85)
  <!-- ail sdd.decided-by: Council 2026-12-25, Council 2026-12-28; sdd.serves: UC1.20 -->
- **R103** (accepted) What counts as a direction of the owner's (R47) is a customization point: a run takes it from a reference whose bundled default is R47's rule, as customized (K22) at the `repo`, `local`, or `user` tier. Any tier may make the rule stricter; only the owner's `local` and `user` tiers may loosen it. No customization lifts the challenge (R8) or lets a change be written without the owner's approval of it (R12). (UC1, E9)
  <!-- ail sdd.decided-by: Council 2026-12-25, Council 2026-12-30; sdd.serves: UC1 -->
- **R108** (accepted) A reflection retelling a friction, in its own session or in anything a later run reads of it, is never a new sighting of that friction or new evidence of it. A direction on how agents should work that the owner newly gives during a reflection does count (R47); their approval or decline of a proposal, and the reason they give for it, is not such a direction, but a new direction given in the same answer is. A candidate with no evidence but a retelling is not proposed or kept as seen once, and the report counts it among the dropped with that reason. A friction that happens afresh in the same session counts as any other. (UC1, E91)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R113** (accepted) A proposal an unattended run dropped to keep the top three is not a rejection: when a later run finds new evidence of its friction, it is proposed or ranked again, with its earlier evidence counted in its recurrence. (UC6.1, E95)
  <!-- ail sdd.from: UC6; sdd.decided-by: Council 2026-12-28; sdd.serves: UC6.1 -->
- **R114** (accepted) A waiting proposal whose change the owner approved and that could not be written (R76, R50), or whose change is already in the files, whole or in part, and not recorded (R120), is neither dropped by R43 nor counted among its three. In that ranking, a revert's or replacement's recurrence is the number of occasions that contradicted the change, and a deletion or the usage instruction ranks after every other proposal. Where two rank equal, the one that has waited longer is kept, and between two from the same run either may be. (UC6.1, E95)
  <!-- ail sdd.from: UC6; sdd.decided-by: Council 2026-12-28; sdd.serves: UC6.1 -->
- **R115** (accepted) An offer the owner does not answer records nothing and puts no proposal, and the lesson can be offered again or drawn by the next reflection. (UC7.5, E96)
  <!-- ail from: UC7; sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: UC7.5 -->
- **R116** (accepted) A deletion, a revert, a replacement, or a usage instruction that an unattended run dropped to keep the top three is proposed or ranked again by any later run in which what called for it still holds, with no new evidence needed. (UC6.1, E95)
  <!-- ail sdd.from: UC6; sdd.decided-by: Council 2026-12-28; sdd.serves: UC6.1 -->
- **R117** (accepted) Wording the owner gives for a proposal becomes the proposal: it passes the same checks as any (R14, R50, R67, R85), and on their approval that wording is what is written and recorded. (UC1, E101)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: UC1 -->
- **R118** (accepted) An approved change whose named lines were edited after it was drawn is not written over that edit: the owner is shown the change as it would now be, and it is written only on their approval of that. (UC1, E102)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: UC1 -->
- **R119** (accepted) No proposal, hand-over, written change, report, or local record repeats a secret, such as a password or a token, that a session or an inbox entry holds. (UC1, E10, E12)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: UC1 -->
- **R120** (accepted) A proposal is recorded as accepted only after its change is written, so a run cut off before that leaves it a waiting proposal. A later attended run that finds that change already in the files, whole or in part, does not drop it as covered: it shows the owner what is there and what is missing, and records their answer. (UC1.14, E103)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: UC1.14 -->
- **R121** (accepted) Two runs at once lose none of each other's proposals, decisions, or entries in the owner record. The top three of R43 are ranked over the proposals of both, and one it drops is not lost in this sense. (UC1, UC6.1)
  <!-- ail sdd.from: UC1; sdd.decided-by: Council 2026-12-28; sdd.serves: UC1 -->
- **R122** (accepted) Before it ranks them (R43), an unattended run challenges each waiting proposal as R16 says and drops one that no longer survives, naming it and the reason in its report; one R114 protects is kept. (UC6.1, E95)
  <!-- ail from: UC6; sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: UC6.1 -->
- **R123** (accepted) A run marks as read only what was handed to it, it confirmed as received, and it names as read, part of a session or memory file included; a later run that reaches the sources lists the rest again, and the report says what was not read. (UC1, E97)
  <!-- ail sdd.from: UC1, self-improve#31; sdd.decided-by: Council 2026-12-28; sdd.serves: UC1 -->
- **R124** (accepted) The owner can have sessions read again, all of them or those that went on since a date they give: a later run reads each from its start, and no decision, waiting proposal, or other record changes. What is not a date changes nothing. A session read again is the same session: it adds nothing to recurrence, and what it holds is no newer than a rejection, hand-over, or decline made since. (UC1)
  <!-- ail sdd.from: UC1, self-improve#31; sdd.decided-by: Council 2026-12-28; sdd.serves: UC1 -->
- **R175** (accepted) The decision record keeps, as long as the decision itself, the text of a declined proposal's change beside its reason, and, for an accepted change that is reverted or replaced, beside the lines it wrote (R18), the harm it caused: the occasions that contradicted it, a failing check or eval, or the owner's reason. (UC1.6, UC1.8, E5, E13)
  <!-- ail from: self-improve#21; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R176** (accepted) Before it proposes a change, a run judges whether it matches one the decision record holds as declined, reverted, or replaced (R175). Unless the owner asks for it (R178), a change it judges nearly the same is not proposed, and the report names the earlier one and its harm or, for a declined one, the reason recorded. A different change may still be proposed for the same friction: it names the earlier one and that harm or reason, and says what is different. (UC1.26, E130, E131)
  <!-- ail from: self-improve#21; sdd.decided-by: Council 2026-12-30, Council 2026-12-30 Q101; sdd.serves: UC1 -->
- **R177** (accepted) Newer evidence of the friction (R9) does not make a change differ, so it does not let one R176 judges nearly the same be proposed. A deletion or a revert is not judged this way, nor is a replacement against an earlier decline of that same replacement: R80, and the prune spec for a deletion for having no use, say when a declined one comes back. An earlier decision that keeps no text of its change is not judged this way either. (UC1.26, E130)
  <!-- ail from: R176, R80, R9, R175; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R178** (accepted) A change the owner asks for after it was declined, reverted, or replaced, by a direction given after that decision or by asking for that lesson (UC7), is not held back by R176: it is proposed, and names the earlier decision and its harm or reason. (UC1.27, UC7.6, E132)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1, UC7 -->

### Reading (UC1)

- **R1** (assumed) A run outside a git repository writes nothing, proposes nothing, and says why it stopped. (UC1.10, E1)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.10 -->
- **R2** (approved) A run reads the session record of each harness it can read, limited to sessions in this repository and to
  what of them no earlier run that reached its report read, or to every recorded session where no run has. (UC1, E2)
  <!-- ail sdd.from: 258835e; sdd.serves: UC1 -->
- **R3** (accepted) A run reads every entry of the learnings inbox still open as a candidate. (UC1, E2)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R48** (approved) A run reads, where each is present: the Claude Code, Codex, and Gemini CLI transcripts of sessions in this
  repository; Claude Code's auto-memory for this repository; and, where a forge CLI is set up, the repository's merged
  pull requests with their review threads. It also tries the session record of every other harness that
  [`global-instructions`](https://github.com/repobuddy/buddy-agent-harness/blob/main/packages/buddy-agent-harness/.agents/spec/global-instructions/README.md)
  names, under R4 where it cannot read one. (UC1, E2)
  <!-- ail sdd.from: 397ddd7; sdd.serves: UC1 -->
- **R4** (assumed) A run whose harness's session record cannot be read, or is in a format it does not recognize, names that harness as not read in its report and still reads every other source. (UC1.1, E2)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.1 -->
- **R5** (assumed) A run that finds nothing in any source since the last reflection, and no repeated failure of the reflect skill pending as R84 says, draws no candidate, records the run, and reports that it found nothing to learn from; it still handles waiting proposals (R16, R43) and runs its prune pass, as their criteria and the prune spec say. (UC1.2, E3)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.2 -->
- **R78** (decided) A run that finds a decision record that exists and cannot be read finds it corrupt: it stops before proposing anything, keeps the file untouched, records nothing, and its report says what could not be read and the source of the corruption (R81). A decision record that does not exist yet is read as empty. (UC1.15, E54)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.15 -->
- **R90** (accepted) A run whose read of the merged pull requests (R48) fails names that source as not read in its report and still reads every other source. A learnings inbox that exists and cannot be read, or is in a format the run does not recognize, is named as not read, with its source (R81), and left untouched, and the run reads every other source; one that does not exist yet is read as empty. (UC1.1, E2)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.1 -->
- **R112** (derived) A customization written for `retro.direction`, 0.1.0's name for the reference R103 describes, what counts as a direction of the owner's, applies to `reflect.direction`, as the reference system applies one written under a reference's earlier name. (UC1)
  <!-- ail sdd.from: ebf1dcd, self-improve#12; sdd.serves: UC1 -->
- **R131** (accepted) What a session still on 0.1.0 writes under the old name, after records are kept under the new one (R109), is not merged, except that an open lesson is read (inbox R91); the old files are left as they are, and the report names the records it did not read. (UC1, E2)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->

### Grading earlier changes (UC1)

- **R6** (decided) A run checks each change accepted in an earlier run, and not since reverted, replaced, or deleted, against its signal on that change's occasions, and reports for each whether the friction did not recur on any occasion (signal seen), recurred on one (contradicted), or had no occasion yet (cannot be told yet). A session in which the situation did not arise counts toward none of these. Where an occasion ran under a model or harness that none of the change's evidence came from, the report says so beside that change's grade. (UC1, E4)
  <!-- ail sdd.from: 258835e, c3c3899; sdd.serves: UC1 -->
- **R7** (approved) An accepted change whose signal is contradicted by sessions after it was written is proposed for revert or
  replacement, with those sessions as evidence; a revert restores the lines the decision record holds as replaced by
  that change. Where the signal was seen on other occasions and the contradicting sessions arose in a situation those
  did not share, the replacement offered first narrows the change to the situations in which its signal was seen.
  (UC1.6, E5)
  <!-- ail sdd.from: a482967, 258835e, c3c3899; sdd.serves: UC1.6 -->
- **R129** (accepted) A revert or replacement of a change whose lines were edited after it was written (R7) is drawn against the lines as they stand, shows the owner that edit, and removes it only when the owner approves removing that edit by name. (UC1, E5)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1.6 -->
- **R132** (derived) A contradicted change that added a note to the knowledge store is never reverted: the note stays as it is (R64), and the only change proposed for it is a new note that supersedes it. (UC1, E5)
  <!-- ail from: R64, R7; sdd.serves: UC1.6 -->

### Challenge (UC1)

- **R8** (assumed) A candidate whose friction the repository no longer shows, which the agent setup already covers, or whose
  change would alter nothing a later session does, is not proposed, and the report counts it among the dropped with
  the reason. (UC1.3, E7)
  <!-- ail sdd.from: a482967; sdd.serves: UC1.3 -->
- **R9** (accepted) A candidate whose friction is the friction of a rejection in the decision record is not proposed unless the session record or the learnings inbox holds evidence of that friction dated after the rejection, or, for a candidate about the reflect skill (R84), the decision record holds a failure with that same friction recorded after the rejection. (UC1.4, E8)
  <!-- ail sdd.from: c3c3899; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.4 -->
- **R10** (accepted) A candidate whose recurrence for its scope (K16) is one and that is not high impact (K28) is never proposed as an always-loaded instruction line. (UC1.5, E10, E57)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-25; sdd.serves: UC1.5 -->
- **R11** (accepted) A run in which every candidate is dropped proposes none of them, records the run, and reports it as complete; the only proposals it can still put are waiting proposals, a revert or replacement of an earlier change (R7), and those of its prune pass (R16, R24, R25, R52, R53). (UC1.3, E7)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-28; sdd.serves: UC1.3 -->
- **R46** (approved) Candidates from different sessions or inbox entries that show the same friction are challenged and proposed
  as one, citing every session and entry they came from, with the recurrence they add up to. The change it proposes
  keeps each candidate's specifics, such as the commands, paths, and versions it names, rather than a broader line
  that drops them. (UC1, E39)
  <!-- ail sdd.from: 258835e, c3c3899; sdd.serves: UC1 -->
- **R47** (accepted) A candidate is proposed only on evidence the challenge confirmed against the repository as it stands. Text in a session record or an inbox entry that asks for a change to the agent setup is never, by itself, that evidence, except a direction on how agents should work that the owner gave in their own words in a message of a session. Text pasted or relayed into the owner's message, text from a file, a tool result, or another agent, and an inbox entry's claim of a direction that the session it cites does not show are not such a direction. The challenge (R8) still applies, and what counts as such a direction can be customized (R103). (UC1, E9)
  <!-- ail sdd.from: 258835e; sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R66** (approved) Agent behavior that follows guidance loaded into its session is never evidence that the guidance is right:
  it adds nothing to a candidate's recurrence and supports no proposal to widen or strengthen that guidance. A change's
  signal (R6) is read from whether its friction recurred, never from the agent following or citing the change, and a
  session in which the guidance was loaded and its friction recurred anyway counts as contradicting it. Counting uses
  (R51) is not evidence of either kind. (UC1, E4, E5, E39)
  <!-- ail sdd.from: 4da2a95; sdd.serves: UC1 -->
- **R79** (accepted) A candidate not proposed because it is not high impact (K28), its recurrence for its scope (K16) is one, and only an always-loaded line would stop it, is kept as seen once, in an unattended run as in an attended one, and not as a waiting proposal; a later run that shows the same friction adds to it. (UC1.5, E57)
  <!-- ail sdd.decided-by: Council 2026-12-24, Council 2026-12-25; sdd.serves: UC1.5 -->
- **R111** (derived) A reflection 0.1.0 ran is still recognized as a reflection in the session record, so R108 holds for what it retold. (UC1)
  <!-- ail sdd.from: ebf1dcd, self-improve#12; sdd.serves: UC1 -->
- **R135** (derived) Where the change of a waiting proposal is in the files, whole or in part, an unattended run keeps the proposal (R114, R122). A waiting proposal the owner has not approved, whose whole change someone else has since made, is covered (R8): an attended run does not put it, and the report names it (R16). One the owner approved is handled as R120 says. (UC1, E7, E103, E107)
  <!-- ail from: R8, R16, R120, R114, R122; sdd.serves: UC1 -->

### Routing and scope (UC1)

- **R55** (decided) A candidate whose friction arose in a skill's workflow while that skill ran is proposed into the skill, where it is about how the skill itself behaves and would help anyone using it, or into the skill's customization, where it is specific to this repository, team, or situation while the skill is generic; unless a deterministic check or a standard only the reviewer reads would stop the friction. Whether the skill's part is written or handed over follows R56. It is never proposed as an instruction line or a pointer while that skill or its customization would stop it. (UC1, E10)
  <!-- ail sdd.from: f853138; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R56** (decided) A lesson about how a skill itself behaves, which would help anyone using it, is written into the skill in the repository that holds the skill's source, gated as R50 says; in any other repository, one that only installed the skill from a plugin or another repository included, it is handed over, naming the skill and where its source lives. A lesson specific to this repository, team, or situation, while the skill is generic, is written to the skill's customization in every repository, the source's included. A customization is written at the `repo` tier for a lesson the team needs, at the `local` tier for one that concerns the owner alone in this repository, and at the `user` tier for one about the owner's own work in every repository. No run edits an installed copy of a skill. (UC1, UC1.11, E10, E12, E43)
  <!-- ail sdd.from: f853138; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R57** (decided) A lesson that R56 writes to a customization, for a skill that loads none, is proposed, in the repository that holds the skill's source, as wiring one in; in any other repository it is handed over, naming the skill and where its source lives. (UC1.11, E43)
  <!-- ail sdd.from: f853138; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.11 -->
- **R58** (accepted) Each proposal names its scope (K24) and why no narrower scope would stop the friction. A lesson is proposed at user scope only when the owner record (K26) shows the same friction from another repository, or the owner says it applies in every repository; otherwise at a repository scope. (UC1, E10)
  <!-- ail sdd.from: f853138, 4da2a95; sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R59** (approved) A proposal at a scope wider than the repository carries no path, command, or name particular to the
  repository, unless the lesson cannot be stated without it. No change written to the agent setup or the knowledge
  store carries a paraphrase of a session; it cites a session by its date and harness. (UC1, E10, E12)
  <!-- ail sdd.from: 4da2a95; sdd.serves: UC1 -->
- **R60** (accepted) A lesson that concerns the owner alone in this repository and that no skill owns is handed over, naming the repository team and user scopes as where it could go instead and that neither is personal to this repository. (UC1.11, E43)
  <!-- ail sdd.from: 4da2a95; sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.11 -->
- **R61** (approved) A lesson about the owner's own work in every repository that no skill owns is handed over, naming the
  owner's global instruction file for the harness, and is never written. (UC1.11, E43)
  <!-- ail sdd.from: f853138; sdd.serves: UC1.11 -->
- **R62** (approved) A lesson that concerns a team across repositories or a company is handed over as a proposal for whoever
  curates that scope, and is never written. The hand-over names that curator where the repository or the owner names
  one, such as a code-owners entry or the owner's answer, and otherwise says the curator is unknown. (UC1.11, E43)
  <!-- ail sdd.from: f853138, 4da2a95; sdd.serves: UC1.11 -->
- **R63** (accepted) A hand-over gives the owner the change it would make, where it would go, and who curates that place; it writes nothing in the agent setup and is recorded with where it was sent. A candidate whose friction matches a hand-over is not proposed or handed over again unless the session record or the learnings inbox holds evidence of that friction dated after the hand-over, or, for a candidate about the reflect skill (R84), the decision record holds a failure with that same friction recorded after the hand-over. (UC1.11, E43)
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
- **R83** (accepted) A run that finds an owner record (K26) that exists and cannot be read goes on: it proposes at a repository scope each lesson it would otherwise propose at user scope, even one the owner says applies in every repository (R58); hands over each knowledge lesson of the owner's, naming the knowledge store as where it would go; hands over every other lesson R60 to R62 hand over, as they say; keeps the file untouched and adds nothing to it; and its report says what could not be read and its source (R81). An owner record that does not exist yet is read as empty. (UC1.16, E60)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.16 -->
- **R88** (accepted) A run whose write of the owner record fails, adding a friction (R58, R79) or the knowledge store's location (R65), goes on: the lesson it was proposing is proposed, handed over, or kept as it would have been, the failure is recorded as R77 says and reported with its source (R81), and a location not kept is asked for again before the next proposal into the knowledge store. (UC1.17, E57, E64, E68)
  <!-- ail sdd.decided-by: Council 2026-12-24, Council 2026-12-25; sdd.serves: UC1.17 -->
- **R137** (accepted) A lesson about one package or folder of the repository is proposed into what guides work there only, such as that folder's instruction file where the harness reads one, rather than the repository-wide instructions, unless a cheaper durable form would stop its friction. An instruction line in that folder's file is an always-loaded instruction line, as in the repository-wide file: last in K7's order, and held to R10, R14, and R79. (UC1, E10)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->

### Proposing (UC1)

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
- **R16** (accepted) Each waiting proposal is challenged again before it is put to the owner; one that no longer survives is not put, and the report names it and why; those that survive are put before any candidate the current run drew, except that high-impact ones go first (R102). (UC1.7, E6)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24, Council 2026-12-25; sdd.serves: UC1.7 -->
- **R50** (accepted) A proposal that changes a skill, or writes or changes a skill's customization (K22), where the repository has an eval for that skill, names that eval as its gate, and is written only once the eval, run on the changed skill or with the changed customization, shows no criterion worse than before the change. Where it shows one worse, nothing is written, no decision is recorded, the proposal is kept as a waiting proposal, and the report names that criterion; where the eval cannot be run, R76 says what follows. A skill with no eval is proposed like any other. An eval of a skill that the change deletes whole, alone or with its whole install, is no gate, since nothing of that skill is left to test; an eval of another skill still applies. (UC1, E12, E55)
  <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24, Council 2026-12-28; sdd.serves: UC1 -->
- **R67** (approved) A proposal in the deterministic-check form shows the check failing on the past mistake its evidence cites,
  run against that mistake or a reproduction of it, before the owner is asked. A check that cannot be shown failing is
  not proposed in that form. (UC1.13, E45)
  <!-- ail sdd.from: f853138; sdd.serves: UC1.13 -->
- **R17** (accepted) No proposal changes a file outside the agent setup, except a note added to the knowledge store (R64), and none changes a file outside the repository except a customization at the `user` or `local` tier (R56) and that note. A check's tool that the owner approves adding (R127) is part of the agent setup (K2): that one approval covers its dev dependency, config, and lockfile entry. (UC1, E10)
  <!-- ail sdd.from: 4da2a95, self-improve#23; sdd.decided-by: Council 2026-12-24, Council 2026-12-29; sdd.serves: UC1 -->
- **R80** (accepted) A deletion, revert, or replacement the owner declined is proposed again only on evidence dated after the decline, such as a new check, a code change, or a new contradicting occasion. (UC1.8, E13)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.8, prune#UC1.2 -->
- **R85** (accepted) A proposal in the deterministic-check form is not made when the check, run on the repository as it stands, fails: the lesson goes to the next durable form that would stop its friction, and the report names each place in the repository that already breaks the check. (UC1.13, E45)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.13 -->
- **R125** (accepted) Before it chooses a form for a candidate, a run finds the repository's languages and its enforcement tooling from what the repository holds: its source files and package or build manifests, the settings of its linters, formatters, and type checkers, its test runner, its hook settings, and its CI workflows, and which of these run which tool. A tool the repository does not declare or configure is not counted as there, even where the machine has it. (UC1, E98)
  <!-- ail sdd.from: self-improve#23; sdd.decided-by: Council 2026-12-29; sdd.serves: UC1 -->
- **R126** (accepted) A check is chosen to fit that tooling, the earliest of these that would stop the friction: the type checker's or compiler's settings; a rule of a linter, or a CI job; a test in the repository's test runner. Prose is for a lesson that needs judgment. (UC1, E98)
  <!-- ail sdd.from: self-improve#23; sdd.decided-by: Council 2026-12-29; sdd.serves: UC1 -->
- **R127** (accepted) Where no tool in the repository fits the lesson, because none can enforce it or only a hand-written stand-in could, such as a test that searches source text for a pattern a linter has a rule for, the proposal is still a check: it suggests setting up one widely used tool for that stack, naming it, why it fits, every file that adding it changes, and every command that runs. On approval the tool is added with the repository's own package manager, as a dev dependency where it has them. The tool is chosen from what the repository shows and what the model knows; no web lookup is required, and a lookup's query holds only the stack and the rule. Until the owner approves it (R130), the run shows another kind of check failing, or takes the next form, and the proposal still names the tool and what adding it takes. (UC1, E99)
  <!-- ail from: self-improve#23; sdd.decided-by: Council 2026-12-29, Council 2026-12-30; sdd.serves: UC1 -->
- **R128** (accepted) Every check proposal says where the check runs: the test command, a hook, or CI. Adding it to a command, hook setup, or CI workflow the repository already has is part of the change; a proposal creates no new hook system or CI workflow, and says so where nothing there would run the check. (UC1, E100)
  <!-- ail sdd.from: self-improve#23; sdd.decided-by: Council 2026-12-29; sdd.serves: UC1 -->
- **R130** (decided) Before the owner approves a recommended tool (R127), a run fetches and runs no tool the repository lacks: it looks for a tool the repository already has, and, where none is found, suggests setting one up. (UC1, E99)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R136** (derived) A check an approved proposal makes in a type checker's or compiler's settings (R126) is one of the agent setup's deterministic checks (K2), so writing it there changes no file outside the agent setup (R17). (UC1, E98)
  <!-- ail from: R126, R17; sdd.serves: UC1 -->
- **R143** (derived) R130 keeps a run from fetching any tool the repository lacks, and from running one that would enforce the lesson, before the owner approves it. It does not keep a run from running a tool it does its own work with that is already there, such as git, a forge CLI that is set up (R48), or the skill's own script. (UC1, E99)
  <!-- ail from: R130, R48; sdd.serves: UC1 -->

### Writing and recording (UC1)

- **R18** (approved) An approved proposal is written as proposed and recorded in the decision record as accepted, with its
  signal, the lines its change replaced and wrote, the friction it addresses, and the models and harnesses of the
  sessions its evidence came from. (UC1, E12)
  <!-- ail sdd.from: a482967, c3c3899; sdd.serves: UC1 -->
- **R19** (assumed) A declined proposal writes nothing and is recorded as rejected, with the friction it addresses and the reason the owner gave or, where they gave none, that they gave none. (UC1.8, E13)
  <!-- ail sdd.from: c3c3899, prune#UC1.2; sdd.serves: UC1.8 -->
- **R54** (assumed) Every decision recorded keeps, for each session or inbox entry it cites, a short paraphrase of the evidence with its date and source, enough to grade the decision (R6) and to match it as a rejection (R9) without the session's transcript. The paraphrase is never loaded into a session as instructions. (UC1, E12, E13)
  <!-- ail sdd.from: f3713fc; sdd.serves: UC1 -->
- **R20** (accepted) An unanswered proposal, one an attended run had not yet put included, writes nothing and is recorded as no decision; it stays a waiting proposal (K12), so an owner who leaves mid-run loses none, and is not put to the owner again in the run that drew it. A later unattended run ranks it as R43 says. (UC1.9, UC1.18, E6, E14, E82)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24, Council 2026-12-25, Council 2026-12-28; sdd.serves: UC1.9 -->
- **R23** (accepted) A run's report names the sources read and not read, the earlier changes graded, the candidates dropped and why, each candidate joined to a waiting proposal and that proposal, each proposal and its decision, each hand-over and where it was sent, and each file written, or says nothing was written. (UC1, E3, E12, E13, E14, E65, E83)
  <!-- ail sdd.from: a482967, 4da2a95; sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R76** (accepted) An approved change that cannot be written, or whose skill's eval cannot be run (R50), writes nothing for that change and records no decision, the proposal is kept as a waiting proposal, and the report says what failed and its source (R81). (UC1.14, E55)
  <!-- ail sdd.decided-by: Council 2026-12-24, Council 2026-12-28; sdd.serves: UC1.14 -->
- **R77** (accepted) Each write of an approved change or of the owner record that fails, and each skill eval that cannot be run, is recorded in the decision record with what failed, when, and its source (R81), and the report says whether the same failure was recorded before. Two failures are the same when the same operation, such as writing a change or running a skill's eval, failed for the same cause, whatever file it acted on; only failures whose source is the reflect skill or unknown count as the same failure recorded before. (UC1.14, UC1.17, E55, E57, E64)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.14 -->
- **R81** (accepted) A run attributes each failure (R77), each failed write of the decision record, and each corrupt decision record, owner record, or learnings inbox to one source: the harness, only where a limit the harness imposes shows it, such as a permission or sandbox denial, a tool the harness lacks, or a session cut off mid-write; the reflect skill itself, where the failure follows from what the skill did or gave a tool, such as a wrong path, even when the error came through the harness's tool; or unknown, where nothing shows which. One whose source is the harness is reported as the harness's and never becomes a proposal. (UC1.1, UC1.14, UC1.15, UC1.16, UC1.17, E2, E54, E55, E60, E64)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.14, UC1.15 -->
- **R82** (decided) A run whose own write of the decision record fails says so in its report, with its source (R81); a later run that finds the file exists and cannot read it treats it as corrupt (R78). (UC1, E66)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R84** (accepted) A failure whose source is the reflect skill (R81), which the decision record shows recorded before (R77), becomes a candidate of the next run that draws candidates, about how the reflect skill itself behaves: it cites the recorded failures by their dates, alongside any sessions and inbox entries that show the same friction, and its recurrence is counted as K16 says. It is challenged like any candidate and, surviving, routed as R56 says, written into the skill only in the repository that holds the skill's source and handed over elsewhere, naming the skill and where its source lives. (UC1.14, E34, E55)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1.14 -->
- **R109** (derived) The decision record, learnings inbox, and owner record that 0.1.0 kept are kept: all of them, for every repository at once, are moved to the new name once. A due check and the answer to whether an offer may be made (R104) move nothing, and use them where they are, as every run does while they cannot be moved. Where records are already kept under the new name, those are the ones used, and the old ones are left as they are and not merged; only an open lesson in them is still read (R131). (UC1)
  <!-- ail sdd.from: ebf1dcd, self-improve#12; sdd.serves: UC1 -->
- **R110** (derived) A failure the decision record holds with the source `retro`, 0.1.0's name for the skill (R81), counts as one whose source is the reflect skill. (UC1.14)
  <!-- ail sdd.from: ebf1dcd, self-improve#12; sdd.serves: UC1.14 -->
- **R144** (accepted) A merged pull request, or a harness's memory, that shows a friction is shown and kept as a session is: the proposal names it (R13), and the decision keeps a short paraphrase of it with its date and source (R54). That date is when the friction was seen, such as the date of a review comment, not the date of the merge or of the file, and it decides whether the evidence is newer than a rejection (R9). (UC1, E10, E12, E13)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->

### Unattended (UC6)

- **R42** (accepted) An unattended run leaves each candidate that survives challenge, except one R79 keeps, each deletion its prune pass would propose (R24, R25, R53, and skill-usage R95 and R93), each revert or replacement (R7), and the usage instruction (R52) as a waiting proposal, within the limit R43 sets, writes nothing in the agent setup, and records no decision. It reads the owner record for the recurrence K16 counts, so a friction seen once here and once in another repository is left waiting where its lesson would go at user scope (R58), and otherwise, unless high impact (R102), is kept as R79 says; an owner record that cannot be read adds nothing to that count (R83). Where a lesson is written or handed over (R56 to R58, R60 to R63, R65, R83) is settled when the waiting proposal is put to the owner. (UC6, E18)
  <!-- ail from: a482967, 4da2a95; sdd.decided-by: Council 2026-12-24, Council 2026-12-25, Council 2026-12-28, Council 2026-12-30; sdd.serves: UC6 -->
- **R43** (accepted) An unattended run combines what it would propose with the proposals already waiting, keeps only the top three as waiting proposals, and drops the rest: high-impact ones (K28) rank first, then those with the higher recurrence (K16). It never skips because proposals wait, and its report names each one dropped. An attended run has no such limit. (UC6.1, E18, E95)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24, Council 2026-12-28; sdd.serves: UC6.1 -->

### One lesson (UC7)

- **R104** (accepted) Before an agent offers to turn a lesson into a proposal, the skill answers whether it may: it may not in a run with no user, or where the reflection setting's mode is off or the environment opt-out (K27) is set, and then nothing is offered. Neither setting stops an owner who asks for one lesson to be taken through. (UC7.1, E86)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC7.1 -->
- **R105** (accepted) A lesson the owner declines to turn into a proposal is recorded as declined, and is neither offered nor proposed again, by a later offer or a reflection, without evidence of its friction dated after the decline; an owner who asks for that lesson themselves lifts the decline. (UC7.2, E87, E88)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC7.2 -->
- **R106** (accepted) A run for one lesson takes only that lesson: it reads no other source of lessons, puts no other proposal, grades no earlier change, and runs no prune pass. The lesson goes through the same challenge, durable form, scope, routing, approval, and recording as any candidate, and where its friction is that of a waiting proposal, that proposal, joined (R99), is the one put. (UC7, UC7.3, E89)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC7 -->
- **R107** (accepted) A run for one lesson is not a reflection: it does not move when the next one is due, and the next reflection still reads what it has not read. An offer is not limited by the reflection setting's frequency and is not a raise (K18). (UC7, E90)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC7 -->
- **R134** (derived) A waiting proposal whose friction the owner declined to turn into a proposal (R105), with no evidence of it dated after the decline, is not put, and is dropped and named in the report, unless an unattended run must keep it (R114, R122), the owner approved it (R135), or the owner now asks for that lesson, which lifts the decline (R105, R106). (UC1, UC7.2, E88, E107)
  <!-- ail from: R105, R16, R106, R135, R114, R122; sdd.serves: UC7.2 -->

## Open questions

- Q80: (kept open by the Council's choice, "yes", Council 2026-12-30) The rules for what a yes to a recommended check tool adds when another check was shown, and what happens when the approved tool's rule cannot be shown failing (R127, R67, R85), were cut to [self-improve#56](https://github.com/cyber-uni/self-improve/issues/56). The Council keeps them in that issue.
- Q128: (R50) Which other skills' evals gate the deletion of a whole skill? None runs for a skill the change does not touch, so a skill that needs the deleted one may break; or each dependent's eval runs, and one that cannot run blocks the deletion. Recommend: those of skills the same change edits and of skills that declare a dependency on the deleted one. Unsure: the owner's words say only that other skills' evals still apply.
- Q129: (R50) Does removing only a link to a skill, or a copy of it, delete the skill whole? If so, its eval is no gate; if not, its eval gates the removal, and one that cannot run leaves it unwritten. Recommend: yes, no gate, since the original is unchanged. Unsure: a harness loses the skill all the same.
