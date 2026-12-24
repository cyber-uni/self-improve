# retro

The `retro` skill turns what happened in a repository's agent sessions into owner-approved changes to its agent setup.

## What

A repository owner corrects their agents in use: the same wrong command, the same missed file, the same rule restated
by hand. Nothing carries the correction into the next session, so the friction repeats. Where something does carry
it, it is usually an agent writing each lesson straight into `AGENTS.md`, which then grows with every episode, costs
every turn, and keeps lessons the code has since outgrown.

The `retro` skill runs a retrospective: after the fact, it reads what the repository's sessions already recorded and
what agents left for it, draws candidate lessons from that, and challenges each against the repository as it stands,
dropping what is resolved, covered, or not needed. It proposes each survivor on its own, in the cheapest form that
would stop the friction recurring, with the evidence and the reason, and writes only what the owner approves. It keeps
a local record of every decision, so a later run can tell whether an accepted change worked and does not raise a
rejected one again. It also proposes removing guidance a check now enforces, the code no longer supports, or no
session has used in a long time.

It decides when a retrospective is due, from the owner's setting and its record of the last run, so an agent finishing
a task can say so or offer to start one, at the pace the owner set and not more.

## Non-goals

- **N1 Capturing sessions as they happen.** The skill installs no hook and reads only what a harness or the project
  already records, after the fact.
- **N2 Applying a change without the owner's word on that change.** No run, attended or not, writes a change to the
  agent setup that the owner has not approved on its own.
- **N3 Telling an agent when to check whether a retrospective is due.** That instruction is the Retrospectives
  addition of [`enhance`](https://github.com/repobuddy/buddy-agent-harness/blob/feat/enhance-retrospectives/packages/buddy-agent-harness/.agents/spec/enhance/README.md) (its N14, R91); this skill answers the check.
- **N4 Committing the decision record.** It stays local and untracked, because it holds paraphrase of private
  sessions.
- **N5 Fixing the work a session got wrong.** A defect in the product is not a lesson about the agent setup; the run
  changes only what guides later sessions.
- **N6 A session reader for other tools.** Reading each harness's record is this skill's own; a shared reader is out
  of scope.
- **N7 Scheduling through a harness's built-in scheduler**, such as an in-session loop or a cloud task. Those see no
  local session record or expire with the session.
- **N8 Keeping a knowledge base.** Storing facts that accumulate and merge, and looking them up on demand, is its own
  capability: it grows by adding, where this skill's goal is a leaner setup (A1.4). A retrospective only adds a
  knowledge lesson to the owner's knowledge store (K21); it never builds, merges, or searches one.
- **N9 Installing an operating-system scheduler entry**, such as a cron, systemd, launchd, or Task Scheduler job. An
  unattended run (UC6) is for a scheduler the owner sets up; harnesses' headless modes differ in how they read cost
  caps and approvals.

## Key terms

- **K1 harness**: a coding-agent runtime with its own skill discovery location.
- **K2 agent setup**: what guides the repository's agents: its instruction files, skills, deterministic checks (lint
  rules, tests, CI jobs), standards a reviewer reads, and docs the agent reads, in the repository, plus the
  customizations (K22) of the skills it uses, at any tier.
- **K3 session record**: what is already recorded of past agent work in the repository without a hook: a harness's
  transcripts and built-in memories of sessions run in it, and the project's own work log where it keeps one, such as
  merged pull requests with their review threads.
- **K4 learnings inbox**: where an agent leaves a lesson it notices during a session, with its evidence, for the next
  retrospective. It is kept with the decision record, read as input, and never loaded as instructions.
- **K5 candidate**: a lesson drawn from the session record or the learnings inbox, with the evidence it rests on.
- **K6 challenge**: checking a candidate against the repository as it stands and dropping it when the friction is
  already resolved, the agent setup already covers it, or nothing would change if it were left out.
- **K7 durable form**: where a lesson is kept, in this order from cheapest: a deterministic check; a standard only the
  reviewer reads; the skill whose workflow the friction arose in, or its customization (K22); a pointer in a file the
  agent already reads; a skill or script for a workflow repeated by hand; an always-loaded instruction line with its
  reason. A lesson goes to the part of the setup responsible for the behavior it corrects, and a lesson tied to one
  skill loads only when that skill runs. A knowledge lesson (K23) of the owner's is kept in the owner's knowledge store
  (K21) instead.
  Deletion is the form for guidance a check now covers or the code no longer supports.
- **K8 cheapest durable form**: the earliest durable form in K7's order that would stop the candidate's friction
  recurring.
- **K9 proposal**: a candidate put to the owner with its durable form, the change it would make, its evidence, and its
  reason.
- **K10 signal**: what a later run should see in the session record or the repository, on an occasion of the change
  (K17), if an accepted change worked.
- **K11 decision record**: the skill's local, untracked record for one repository, kept per user outside the
  repository and shared by all its worktrees: each proposal's decision, with the friction it addresses, the
  models and harnesses of the sessions its evidence came from, and a short paraphrase of each piece of evidence it
  cites with its date and source (accepted with its signal and the lines its change
  replaced and wrote, rejected with its reason), the proposals an unattended run left, how much of each session record
  earlier runs have read, each use (K19) counted so far and when counting began for each kind, when the last
  retrospective ran, when the first due check ran, and when a retrospective was last raised. A hand-over (K25) is
  recorded with where it was sent.
- **K12 waiting proposal**: a proposal an unattended run left in the decision record that has not yet been put to the
  owner.
- **K13 retro setting**: the choice of mode and frequency. Mode is one of off (never say a retrospective is due),
  remind (say so), or offer (offer to start one); frequency is a number of days. It has two layers: a repository
  default, checked in and shared by the team, and a user-local value that overrides it for one person.
- **K14 due**: the retro setting's mode is not off, no opt-out is set in the environment, the frequency has passed
  since the last retrospective or, where none has run in the repository, since the first due check, and the frequency
  has passed since a retrospective was last raised, if one was.
- **K18 raised**: a due check told the user a retrospective is due, or offered to start one.
- **K15 unattended run**: a run with no user to answer, such as a headless or scheduled invocation.
- **K16 recurrence**: the number of separate sessions or inbox entries that show the same friction, counted after the
  candidates that show it are combined into one.
- **K17 occasion**: a session, after an accepted change was written, in which the situation that change addresses
  arose, so that the friction could have recurred.
- **K19 use**: a session in which an agent loaded one of the repository's skills, or named an instruction section as
  guidance it applied. An instruction section is the part of an instruction file under one heading, or the whole file
  for lines under none.
- **K20 usage instruction**: an always-loaded instruction line, with its reason, asking the agent to name the
  instruction section whose guidance it applies, so that a use of an instruction section leaves a trace in the
  session record.
- **K21 knowledge store**: the owner's own store of knowledge, such as a second brain, read on demand when a question
  needs it, whatever keeps it. The skill depends only on adding a note to it at the location the owner named, never
  on how it is kept.
- **K22 customization**: a skill's reference, in the reference system of
  [cyber-agentkit](https://github.com/cyber-uni/cyber-agentkit), written at a tier: `repo`, which reaches everyone
  working in the repository, or `user`, which reaches only the owner, in every repository. It changes how the skill
  works without editing the skill.
- **K23 knowledge lesson**: a lesson that is a fact rather than a correction of behavior, such as which tool fits a
  job, how a system behaves, or a technique that worked.
- **K24 scope**: who a lesson reaches: repository personal (the owner, in this repository), repository team (everyone
  working in it), user (the owner, in every repository), the knowledge store, a team across repositories, or a
  company. The skill writes at three: repository team, user, and the knowledge store. It writes at repository
  personal once the customization system has a tier for it, and never at the two widest.
- **K25 hand-over**: a lesson the skill does not write. It gives the owner the change and names where it would go and
  who curates that place.
- **K26 owner record**: the skill's local, untracked record for one user, outside every repository and shared by all
  of them: the knowledge store's location as the owner named it, and for each lesson proposed at a repository scope,
  its friction and the repository it came from, so a run in another repository can see the same friction.

## Actors and goals

| ID | Actor | Goal |
| --- | --- | --- |
| A1.1 | repository owner | friction my agents keep hitting stops recurring, through changes I approve one at a time |
| A1.2 | repository owner | nothing in my agent setup changes without my word on that change |
| A1.3 | repository owner | I hear that a retrospective is due at the pace I set, and not otherwise |
| A1.4 | repository owner | my always-loaded instructions stay lean: lessons go to cheaper forms first, and outgrown guidance goes |
| A1.5 | repository owner | a retrospective that has nothing to teach costs me no decisions |
| A1.6 | repository owner | each lesson reaches only whom it concerns: what is mine stays mine, and what is wider reaches others only through whoever curates it |
| A2.1 | invoking agent | propose only what the record and the current repository support, never a guess |
| A3.1 | agent finishing a task | learn whether a retrospective is due and what to do about it |
| A3.2 | agent in a session | leave a lesson I notice for the next retrospective instead of writing it into the setup myself |
| A4.1 | downstream agent | the setup I load is correct, and grows only by changes that worked |
| A5.1 | team member | the shared setup changes only by reviewable edits, and no paraphrase of anyone's session is committed |
| A6.1 | scheduler | run a retrospective with no user and leave its proposals for the owner |

## Use cases

Each child spec holds its use cases and their criteria, and reads with the terms above.

| Child | Use cases |
| --- | --- |
| [retrospective](./retrospective/README.md) | UC1, UC2, UC5, UC6 |
| [due](./due/README.md) | UC3, UC4 |

## Criteria

**How these criteria are verified.** Every criterion is checked by an eval run of the skill against a fixture
repository with a prepared session record, learnings inbox, and decision record.

## Open questions

None here; each child holds its own.

## References

- [`enhance`](https://github.com/repobuddy/buddy-agent-harness/blob/feat/enhance-retrospectives/packages/buddy-agent-harness/.agents/spec/enhance/README.md): the sibling spec whose Retrospectives addition sends an agent here (its N14, K19,
  R88 to R92).
- Rationale and sources: the research topic
  [agent-self-improvement](https://github.com/repobuddy/buddy-agent-harness/blob/main/.research/agent-self-improvement/conclusion.md), verdict items 1 to 12 and
  its reference tables.
- Sources for R6's provenance note, R7's narrowing, R9's and R13's friction, R46's kept specifics, and R51 to R53:
  the research topic
  [agent-self-improvement-papers-nov-2026](../../../../../.research/agent-self-improvement-papers-nov-2026/conclusion.md),
  verdict items 3 and 5.
- Source for R54: the research topic above, its reference table's SoMem row (removing source links cost about 8.6
  points; Claude Code transcripts expire after 30 days).
- Sources for R45 to R47, R6's occasions, and N8:
  [amosblomqvist/learnharness](https://github.com/amosblomqvist/learnharness) (coverage fingerprints, an audit against
  the existing store, provenance merged on identity) and Anthropic's
  [Managed Agents memory](https://platform.claude.com/docs/en/managed-agents/memory) and
  [dreams](https://platform.claude.com/docs/en/managed-agents/dreams) (versioned edits; memory an agent can write as a
  prompt-injection path).
- Sources for K7's skill rung, K21 to K26, N8, and R55 to R67: the research topic
  [lesson-destinations](../../../../../.research/lesson-destinations/conclusion.md), verdict items 1 to 12 and its
  reference tables. A tier personal to one repository is requested in
  [cyber-agentkit#805](https://github.com/cyber-uni/cyber-agentkit/issues/805).
- [`global-instructions`](https://github.com/repobuddy/buddy-agent-harness/blob/main/packages/buddy-agent-harness/.agents/spec/global-instructions/README.md): the harnesses buddy-agent-harness knows by their user-scope
  files.
