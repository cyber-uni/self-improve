---
metadata:
  ail: "0.1"
  ail.imports.conclusion: https://github.com/repobuddy/buddy-agent-harness/blob/main/.research/agent-self-improvement/conclusion.md
  ail.imports.self-improve: https://github.com/cyber-uni/self-improve
---

# reflect

The `reflect` skill turns what happened in a repository's agent sessions into owner-approved changes to its agent setup.

## What

A repository owner corrects their agents in use: the same wrong command, the same missed file, the same rule restated
by hand. Nothing carries the correction into the next session, so the friction repeats. Where something does carry
it, it is usually an agent writing each lesson straight into `AGENTS.md`, which then grows with every episode, costs
every turn, and keeps lessons the code has since outgrown.

The `reflect` skill runs a reflection: after the fact, it reads what the repository's sessions already recorded and
what agents left for it, draws candidate lessons from that, and challenges each against the repository as it stands,
dropping what is resolved, covered, or not needed. It proposes each survivor on its own, in the cheapest form that
would stop the friction recurring, with the evidence and the reason, and writes only what the owner approves. It keeps
a local record of every decision, so a later run can tell whether an accepted change worked and does not raise a
rejected one again without new evidence. It also proposes removing guidance a check now enforces, the code no longer supports, or, where the
owner turns usage tracking on, no session has used in a long time.

It decides when a reflection is due, from the owner's setting and its record of the last run, so an agent finishing
a task can say so or offer to start one, at the pace the owner set and not more.

## Key terms

- **K1** (assumed) harness: a coding-agent runtime with its own skill discovery location.
  <!-- ail sdd.from: a482967 -->
- **K2** (accepted) agent setup: what guides the repository's agents: its instruction files, skills, deterministic checks (lint rules, tests, CI jobs), standards a reviewer reads, docs the agent reads, and scripts it keeps for a workflow agents would repeat by hand, in the repository, plus the customizations (K22) of the skills it uses, at any tier, and, for a check's tool the owner approves adding (R127), its dev dependency, config, and lockfile entry, and, for adding an approved check to it (R128), a command, hook setup, or CI workflow the repository already has.
  <!-- ail from: a482967, 4da2a95, self-improve#23; sdd.decided-by: Council 2026-12-28, Council 2026-12-29, Council 2026-12-30 -->
- **K3** (assumed) session record: what is already recorded of past agent work in the repository without a hook: a harness's
  transcripts and built-in memories of sessions run in it, and the project's own work log where it keeps one, such as
  merged pull requests with their review threads.
  <!-- ail sdd.from: a482967 -->
- **K4** (decided) learnings inbox: where an agent leaves a lesson it notices during a session, with its evidence, for the next reflection. It is kept with the decision record and read as input.
  <!-- ail sdd.from: a482967, 397ddd7 -->
- **K5** (assumed) candidate: a lesson drawn from the session record, the learnings inbox, or the failures the decision record holds (R84), with the evidence it rests on.
  <!-- ail sdd.from: a482967 -->
- **K6** (assumed) challenge: checking a candidate against the repository as it stands and dropping it when the friction is
  already resolved, the agent setup already covers it, or nothing would change if it were left out.
  <!-- ail sdd.from: a482967 -->
- **K7** (approved) durable form: where a lesson is kept, in this order from cheapest: a deterministic check; a standard only the reviewer reads; the skill whose workflow the friction arose in, or its customization (K22); a pointer in a file the agent already reads; a doc the agent reads; a skill or script for a workflow repeated by hand; an always-loaded instruction line with its reason. A lesson goes to the part of the setup responsible for the behavior it corrects, and a lesson tied to one skill loads only when that skill runs. A knowledge lesson (K23) of the owner's is kept in the owner's knowledge store (K21) instead. Deletion is the form for guidance a check now covers or the code no longer supports.
  <!-- ail sdd.from: a482967, f853138, 4da2a95; sdd.decided-by: Council 2026-12-28 -->
- **K8** (assumed) cheapest durable form: the earliest durable form in K7's order that would stop the candidate's friction
  recurring.
  <!-- ail sdd.from: a482967 -->
- **K9** (accepted) proposal: a change drawn from a candidate, a grade of an earlier change, or the prune pass, for the owner to approve or decline, with its durable form, its evidence, and its reason. It is a proposal from when the run draws it, whether or not it has been put to the owner yet.
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-28 -->
- **K10** (approved) signal: what a later run should see in the session record or the repository, on an occasion of the change
  (K17), if an accepted change worked.
  <!-- ail sdd.from: 258835e -->
- **K11** (accepted) decision record: the skill's local, untracked record for one repository, kept in the user's folder and never added to the repository's own files, not even gitignored, and staying in the user's folder where a git repository holds that folder (R55), one for each clone and shared by all of that clone's worktrees. A clone at a new path, or a moved folder, starts a new one, and so does a different repository cloned into the same folder, one that shares no first commit with the recorded one; the old one stays on disk. Any other clone at the same path picks up the old one. The criteria that write it say what it holds.
  <!-- ail from: 397ddd7, f3713fc, c3c3899, f853138; sdd.decided-by: Council 2026-12-24, Council 2026-12-30 -->
- **K12** (accepted) waiting proposal: a proposal kept in the decision record until it is recorded as accepted or rejected, it is handed over, an unattended run drops it (reflection R43), a run drops it because the owner declined to turn its lesson into a proposal (reflection R134), or it no longer survives challenge: one an unattended run left, one an attended run has kept and not yet put (R20), one put to the owner and not answered, one whose approved change could not be written (R76), one whose change is in the files and not recorded (reflection R120, R114), or one an eval gate (R50) kept from being written.
  <!-- ail from: a482967; sdd.decided-by: Council 2026-12-24, Council 2026-12-25, Council 2026-12-28, Council 2026-12-30 -->
- **K13** (approved) reflection setting: the choice of mode (off, remind, or offer to start a reflection), frequency in days, and usage tracking (on or off), set in three layers: a repository default checked in for the team, the owner's user-local value for all their repositories, and the owner's user-local value for this repository. The due spec sets its valid values, defaults, and precedence, and the prune and skill-usage specs what usage tracking turns on.
  <!-- ail sdd.from: 258835e; sdd.decided-by: Council 2026-12-24, Council 2026-12-25 -->
- **K14** (accepted) due: the reflection setting's mode is not off, the environment opt-out (K27) is not set, the frequency has passed since the last reflection or, where none has run in the repository, since the first due check, and the frequency has passed since a due check last raised, if one has.
  <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24 -->
- **K18** (accepted) raised: a due check told the user a reflection is due, offered to start one, or named the waiting proposals.
  <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24 -->
- **K15** (assumed) unattended run: a run with no user to answer, such as a headless or scheduled invocation.
  <!-- ail sdd.from: a482967 -->
- **K16** (accepted) recurrence: the number of separate sessions, inbox entries, recorded failures of the reflect skill (R84), merged pull requests, and harness memories that show the same friction, those the decision record keeps from earlier runs included, counted after the candidates that show it are combined into one. A learnings-inbox entry and the session it was left in count as one, and so do a recorded failure and the session it happened in, and a merged pull request and the session that did its work; where an entry's session cannot be identified, the entry adds nothing when any counted session of the same date and harness shows the same friction, whichever was counted first. A harness's memory adds nothing when a counted session shows the same friction, and counts once otherwise. When user scope is being chosen for a friction (R58), a sighting of it in another repository that the owner record (K26) holds counts too; it adds nothing at a repository scope.
  <!-- ail from: 258835e; sdd.decided-by: Council 2026-12-24, Council 2026-12-25, Council 2026-12-30 -->
- **K17** (approved) occasion: a session, after an accepted change was written, in which the situation that change addresses
  arose, so that the friction could have recurred.
  <!-- ail sdd.from: 258835e -->
- **K19** (assumed) use: a session in which an agent named an instruction section as guidance it applied. An instruction section is the part of an instruction file under one heading, or the whole file for lines under none.
  <!-- ail sdd.from: c3c3899 -->
- **K20** (assumed) usage instruction: an always-loaded instruction line, with its reason, asking the agent to name in the session the instruction section whose guidance it applies.
  <!-- ail sdd.from: c3c3899 -->
- **K21** (approved) knowledge store: the owner's own store of knowledge, such as a second brain, read on demand when a question
  needs it, whatever keeps it. The skill depends only on adding a note to it at the location the owner named, never
  on how it is kept.
  <!-- ail sdd.from: f853138 -->
- **K22** (accepted) customization: a skill's reference, in the reference system of [cyber-agentkit](https://github.com/cyber-uni/cyber-agentkit), written at a tier: `repo`, which reaches everyone working in the repository; `local`, which reaches only the owner, in this repository; or `user`, which reaches only the owner, in every repository. It changes how the skill works without editing the skill.
  <!-- ail sdd.from: f853138; sdd.decided-by: Council 2026-12-24 -->
- **K23** (approved) knowledge lesson: a lesson that is a fact rather than a correction of behavior, such as which tool fits a
  job, how a system behaves, or a technique that worked.
  <!-- ail sdd.from: f853138 -->
- **K24** (accepted) scope: who a lesson reaches: repository personal (the owner, in this repository), repository team (everyone working in it), user (the owner, in every repository), the knowledge store, a team across repositories, or a company. The skill writes at repository team and the knowledge store, and at repository personal and user only into a skill's customization; it never writes at the two widest.
  <!-- ail sdd.from: 4da2a95; sdd.decided-by: Council 2026-12-24 -->
- **K25** (approved) hand-over: a lesson the skill does not write. It gives the owner the change and names where it would go and
  who curates that place.
  <!-- ail sdd.from: f853138 -->
- **K26** (accepted) owner record: the skill's local, untracked record for one user, outside every repository and shared by all of them: the knowledge store's location as the owner named it, and for each lesson proposed at a repository scope, and each friction R79 keeps, the friction and the repository it came from.
  <!-- ail sdd.from: 4da2a95; sdd.decided-by: Council 2026-12-25 -->
- **K27** (accepted) environment opt-out: the environment variable `REFLECT_OFF`. It is set when its value is not empty and is neither `0` nor `false`.
  <!-- ail sdd.from: conclusion; sdd.decided-by: Council 2026-12-24 -->
- **K28** (accepted) high impact: a lesson for which any of these is true: the owner gave a direction on how agents should work, rather than correcting one slip; the harm is hard to undo, such as lost work, leaked data, or a bad publish; or one occurrence wasted a lot of time or money. The agent judges what counts as a lot of time or money; no measure fixes it. Any other lesson is not high impact.
  <!-- ail sdd.decided-by: Council 2026-12-25, Council 2026-12-30 -->
- **K29** (derived) open entry: an entry of the learnings inbox that no run that reached its report has yet drawn on or dropped.
  <!-- ail sdd.from: ebf1dcd -->
- **K30** (accepted) sighting: one thing K16 counts as showing a friction. All of one harness's memory of a repository's sessions is one sighting of a friction in that repository, however many of its files show it. A merged pull request whose session cannot be identified adds nothing when a counted session that ran on any day from its first commit's to its merge's shows the same friction, whichever was counted first, and counts once otherwise; a session that started before the first commit and went on into those days is one.
  <!-- ail sdd.decided-by: Council 2026-12-30 -->

## Goals

- **G1** (accepted) Friction that recurs across a repository's agent sessions stops recurring, through a change to the agent setup.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A1.1 -->
- **G2** (accepted) Nothing in the agent setup changes without the owner's approval of that change.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A1.2 -->
- **G3** (accepted) The owner hears that a reflection is due at the pace they set, and not otherwise.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A1.3 -->
- **G4** (accepted) Always-loaded instructions stay lean: a lesson goes to the cheapest form that would stop its friction, and outgrown guidance is proposed for removal.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A1.4 -->
- **G5** (accepted) A later reflection can tell whether an accepted change worked, and does not raise a rejected one again without new evidence.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A4.1 -->
- **G6** (accepted) An agent can leave a lesson it notices for the next reflection, without changing the agent setup itself.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A3.2 -->
- **G7** (accepted) Each lesson reaches only whom it concerns, and one for a wider group goes through whoever curates that place.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A1.6 -->
- **G8** (accepted) A reflection can run with no user and leave its proposals for the owner.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A6.1 -->
- **G9** (accepted) The shared setup changes only by edits a team member can review, and none of them paraphrases anyone's session.
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: A5.1 -->

## Non-goals

- **N1** (accepted) Capturing sessions as they happen. The skill installs no hook, and reads sessions only from what a harness or the project already records, after the fact; beside those records it reads only its own notes: the learnings inbox (K4), the decision record (K11), and the owner record (K26).
  <!-- ail from: a482967; sdd.decided-by: Council 2026-12-30 -->
- **N2** (assumed) Applying a change without the owner's word on that change. No run, attended or not, writes a change to the
  agent setup that the owner has not approved on its own.
  <!-- ail sdd.from: a482967 -->
- **N3** (accepted) Telling an agent when to check whether a reflection is due. That instruction is the Reflections addition of [`enhance`](https://github.com/repobuddy/buddy-agent-harness/blob/main/packages/buddy-agent-harness/.agents/spec/enhance/README.md) (its N14, R98); this skill answers the check.
  <!-- ail from: a482967; sdd.decided-by: Council 2026-12-28, Council 2026-12-30 -->
- **N4** (accepted) Committing the decision record. It stays local and untracked.
  <!-- ail from: a482967; sdd.decided-by: Council 2026-12-30 -->
- **N5** (assumed) Fixing the work a session got wrong. A defect in the product is not a lesson about the agent setup; the run
  changes only what guides later sessions.
  <!-- ail sdd.from: a482967 -->
- **N6** (assumed) A session reader for other tools. Reading each harness's record is this skill's own; a shared reader is out
  of scope.
  <!-- ail sdd.from: a482967 -->
- **N7** (assumed) Scheduling through a harness's built-in scheduler, such as an in-session loop or a cloud task.
  <!-- ail sdd.from: a482967 -->
- **N8** (approved) Keeping a knowledge base. Storing facts that accumulate and merge, and looking them up on demand, is its own capability. A reflection only adds a knowledge lesson to the owner's knowledge store (K21); it never builds, merges, or searches one.
  <!-- ail sdd.from: f853138 -->
- **N9** (approved) Installing an operating-system scheduler entry, such as a cron, systemd, launchd, or Task Scheduler job. An unattended run (UC6) is for a scheduler the owner sets up.
  <!-- ail sdd.from: 397ddd7 -->
- **N10** (accepted) Telling an agent to notice a high-impact direction and offer to turn it into a proposal when its task ends. That instruction, and how it is installed, lives outside this package; the skill answers whether the offer may be made, records a no, and takes the one lesson through.
  <!-- ail sdd.decided-by: Council 2026-12-25 -->

## Actors

- **A1** (assumed) The repository owner.
  - **A1.1** (assumed) friction my agents keep hitting stops recurring, through changes I approve one at a time
    <!-- ail sdd.from: a482967 -->
  - **A1.2** (assumed) nothing in my agent setup changes without my word on that change
    <!-- ail sdd.from: a482967 -->
  - **A1.3** (assumed) I hear that a reflection is due at the pace I set, and not otherwise
    <!-- ail sdd.from: a482967 -->
  - **A1.4** (assumed) my always-loaded instructions stay lean: lessons go to cheaper forms first, and outgrown guidance goes
    <!-- ail sdd.from: a482967 -->
  - **A1.5** (assumed) a reflection that has nothing to teach costs me no decisions
    <!-- ail sdd.from: a482967 -->
  - **A1.6** (assumed) each lesson reaches only whom it concerns: what is mine stays mine, and what is wider reaches others only through whoever curates it
    <!-- ail sdd.from: f853138 -->
  <!-- ail sdd.from: a482967 -->
- **A2** (assumed) The invoking agent.
  - **A2.1** (assumed) propose only what the record and the current repository support, never a guess
    <!-- ail sdd.from: a482967 -->
  <!-- ail sdd.from: a482967 -->
- **A3** (assumed) The agent at work in a session.
  - **A3.1** (assumed) An agent finishing a task: learn whether a reflection is due and what to do about it
    <!-- ail sdd.from: a482967 -->
  - **A3.2** (assumed) An agent in a session: leave a lesson I notice for the next reflection instead of writing it into the setup myself
    <!-- ail sdd.from: a482967 -->
  <!-- ail sdd.from: a482967 -->
- **A4** (assumed) A downstream agent.
  - **A4.1** (assumed) the setup I load is correct, and grows only by changes that worked
    <!-- ail sdd.from: a482967 -->
  <!-- ail sdd.from: a482967 -->
- **A5** (assumed) A team member.
  - **A5.1** (assumed) the shared setup changes only by reviewable edits, and no paraphrase of anyone's session is committed
    <!-- ail sdd.from: a482967 -->
  <!-- ail sdd.from: a482967 -->
- **A6** (assumed) A scheduler.
  - **A6.1** (assumed) run a reflection with no user and leave its proposals for the owner
    <!-- ail sdd.from: a482967 -->
  <!-- ail sdd.from: a482967 -->

## Use cases

Each child spec holds its use cases and their criteria, and reads with the terms above.

| Child | Use cases |
| --- | --- |
| [reflection](./reflection/README.md) | UC1, UC6, UC7 |
| [due](./due/README.md) | UC3, UC4 |
| [prune](./prune/spec.md) | UC1 |
| [inbox](./inbox/spec.md) | UC1 |
| [skill-usage](./skill-usage/spec.md) | UC1 |

## Criteria

**How these criteria are verified.** A criterion is checked by a deterministic test where a test fully covers it, and by an eval run of the skill against a fixture repository only where the agent's judgment or wording is under test. Each child names which of its criteria are tested, except [skill-usage](./skill-usage/spec.md), which names them once its open questions are answered. What needs no judgment, such as saving, counting, joining, marking read, and recording runs and failed writes, is in the [script spec](../../../skills/reflect/script.spec.md), each statement of which a test verifies.

- **R54** (accepted) A change a run writes to the repository is left uncommitted for the owner to review and commit; no run stages, commits, or pushes it, except that a run stages and commits it when the owner directly asks it to. Even then the run does not push it. A change a run writes to the owner's user-tier settings, such as a customization (K22), that live in a git repository, such as a dotfiles one, is treated the same way. No run commits or pushes a note it adds to a knowledge store (K21), asked or not. (UC*)
  <!-- ail sdd.decided-by: Council 2026-12-28, Council 2026-12-30; sdd.serves: G9 -->
- **R55** (accepted) Where a git repository holds the folder that keeps the decision record, such as a home folder that is itself one, the skill's private notes stay in that folder all the same (K11, K26), and a run that writes the decision record tells the user the path of the one folder that holds all of them, the decision record, the learnings inbox, and the owner record, so they can exclude it. (UC*)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: G9 -->

## Open questions

- Q37: Records that 0.1.0 kept and that stay under the old name (reflection R109, R131) can sit in the same git repository as the new folder, and the path R55 tells does not cover them: a run tells only the new folder, so the old paraphrases can still be committed, or it tells a path that covers both. Should what it tells cover both? Recommend: yes, tell a path that covers both. Unsure: excluding only the new folder can leave private paraphrases to be committed, and neither your words nor a settled statement says whether the old records count.
- Q38: A due check writes the decision record (R30, R34, R36). Where a git repository holds that folder, it tells the path as R55 says, or it says nothing and the path is told only when a later reflection writes the record. Which? Recommend: it says nothing; the path is told by a reflection, a run for one lesson, or a declined offer. Unsure: lessons already left beside the record could be committed before you are told, and R55 does not say whether a due check is a run that writes the record.

Each child holds its own questions.

## References

- [`enhance`](https://github.com/repobuddy/buddy-agent-harness/blob/main/packages/buddy-agent-harness/.agents/spec/enhance/README.md): N14, K19, R95, R98, R100.
- [agent-self-improvement](https://github.com/repobuddy/buddy-agent-harness/blob/main/.research/agent-self-improvement/conclusion.md)
- [agent-self-improvement-papers-nov-2026](../../../../../.research/agent-self-improvement-papers-nov-2026/conclusion.md)
- [lesson-destinations](../../../../../.research/lesson-destinations/conclusion.md)
- [skill-usage-records](../../../../../.research/skill-usage-records/conclusion.md)
- [amosblomqvist/learnharness](https://github.com/amosblomqvist/learnharness)
- Anthropic [Managed Agents memory](https://platform.claude.com/docs/en/managed-agents/memory) and [dreams](https://platform.claude.com/docs/en/managed-agents/dreams)
- [cyber-agentkit#805](https://github.com/cyber-uni/cyber-agentkit/issues/805)
- [`global-instructions`](https://github.com/repobuddy/buddy-agent-harness/blob/main/packages/buddy-agent-harness/.agents/spec/global-instructions/README.md)
