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
- **N8 A knowledge base the agent looks up when relevant.** Keeping facts that accumulate and merge, for lookup on
  demand, is its own capability: it grows by adding, where this skill's goal is a leaner setup (A1.4). A retrospective
  keeps each lesson in a durable form of K7.
- **N9 Installing an operating-system scheduler entry**, such as a cron, systemd, launchd, or Task Scheduler job. An
  unattended run (UC6) is for a scheduler the owner sets up; harnesses' headless modes differ in how they read cost
  caps and approvals.

## Key terms

- **K1 harness**: a coding-agent runtime with its own skill discovery location.
- **K2 agent setup**: what guides the repository's agents: its instruction files, skills, deterministic checks (lint
  rules, tests, CI jobs), standards a reviewer reads, and docs the agent reads.
- **K3 session record**: what is already recorded of past agent work in the repository without a hook: a harness's
  transcripts and built-in memories of sessions run in it, and the project's own work log where it keeps one, such as
  merged pull requests with their review threads.
- **K4 learnings inbox**: where an agent leaves a lesson it notices during a session, with its evidence, for the next
  retrospective. It is kept with the decision record, read as input, and never loaded as instructions.
- **K5 candidate**: a lesson drawn from the session record or the learnings inbox, with the evidence it rests on.
- **K6 challenge**: checking a candidate against the repository as it stands and dropping it when the friction is
  already resolved, the agent setup already covers it, or nothing would change if it were left out.
- **K7 durable form**: where a lesson is kept, in this order from cheapest: a deterministic check; a standard only the
  reviewer reads; a pointer in a file the agent already reads; a skill or script for a workflow repeated by hand; an
  always-loaded instruction line with its reason. Deletion is the form for guidance a check now covers or the code no
  longer supports.
- **K8 cheapest durable form**: the earliest durable form in K7's order that would stop the candidate's friction
  recurring.
- **K9 proposal**: a candidate put to the owner with its durable form, the change it would make, its evidence, and its
  reason.
- **K10 signal**: what a later run should see in the session record or the repository, on an occasion of the change
  (K17), if an accepted change worked.
- **K11 decision record**: the skill's local, untracked record for one repository, kept per user outside the
  repository and shared by all its worktrees: each proposal's decision, with the friction it addresses and the
  models and harnesses of the sessions its evidence came from (accepted with its signal and the lines its change
  replaced and wrote, rejected with its reason), the proposals an unattended run left, how much of each session record
  earlier runs have read, each use (K19) counted so far and when counting began for each kind, when the last
  retrospective ran, when the first due check ran, and when a retrospective was last raised.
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

## Actors and goals

| ID | Actor | Goal |
| --- | --- | --- |
| A1.1 | repository owner | friction my agents keep hitting stops recurring, through changes I approve one at a time |
| A1.2 | repository owner | nothing in my agent setup changes without my word on that change |
| A1.3 | repository owner | I hear that a retrospective is due at the pace I set, and not otherwise |
| A1.4 | repository owner | my always-loaded instructions stay lean: lessons go to cheaper forms first, and outgrown guidance goes |
| A1.5 | repository owner | a retrospective that has nothing to teach costs me no decisions |
| A2.1 | invoking agent | propose only what the record and the current repository support, never a guess |
| A3.1 | agent finishing a task | learn whether a retrospective is due and what to do about it |
| A3.2 | agent in a session | leave a lesson I notice for the next retrospective instead of writing it into the setup myself |
| A4.1 | downstream agent | the setup I load is correct, and grows only by changes that worked |
| A5.1 | team member | the shared setup changes only by reviewable edits, and no paraphrase of anyone's session is committed |
| A6.1 | scheduler | run a retrospective with no user and leave its proposals for the owner |

## Use cases

The decision graph is in [graph.md](./graph.md).

### UC1 — Run a retrospective (A1.1, A1.2, A1.4, A1.5, A2.1, A4.1, A5.1)

- **Trigger**: the owner asks for a retrospective, such as "run a retro", "what should my agents have learned this
  week?", or "turn these corrections into rules", or accepts an offer from UC3.
- **Entry node**: `start`.
- **Entry points**:
  - Skill (primary): `/self-improve:retro`.
  - Skill: the offer a due check makes (UC3).
- **Inputs**: the session record no earlier run read, the learnings inbox, the decision record, and the repository as
  it stands.
- **Success**: every candidate that survives challenge is proposed on its own in its cheapest durable form; each
  approved proposal is written; every decision is in the decision record with its signal or reason; the last run is
  recorded; the report says what was read, dropped, proposed, and written.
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

### UC3 — Decide whether a retrospective is due (A1.3, A3.1)

- **Trigger**: an agent finishing a task for the user checks, as the Retrospectives addition directs, whether a
  retrospective is due.
- **Entry node**: `due`.
- **Entry points**:
  - Skill (primary): the due check of `/self-improve:retro`.
- **Inputs**: the retro setting's repository default and user-local value, the environment's opt-out, the decision record's last run, first due check, last raise,
  and waiting proposals.
- **Success**: the agent learns one of: nothing to say, say that a retrospective is due, or offer to start one; and
  does that.
- **Extensions**:
  - UC3.1 Mode off, or the opt-out set: nothing said.
  - UC3.2 Not due: nothing said.
  - UC3.3 Waiting proposals exist: the agent names them instead of a new retrospective.
  - UC3.4 A retrospective was raised, in this session or another, and the frequency has not passed since: nothing
    said again, whether the user declined it or ignored it.
  - UC3.7 No retrospective and no due check has run in the repository: the clock starts, nothing said.
  - UC3.5 No user in the run: nothing said.
  - UC3.6 The retro setting cannot be read or holds an invalid value: the default applies and the agent says so.

### UC4 — Change the retro setting (A1.3)

- **Trigger**: the owner asks to change how often, or whether, a retrospective is raised, such as "stop reminding me
  about retros" or "offer a retro every two weeks".
- **Entry node**: `set`.
- **Entry points**:
  - Skill (primary): `/self-improve:retro`.
- **Inputs**: the requested mode or frequency, and whether it is the repository default or the owner's own value.
- **Success**: the setting is stored and the next due check uses it.
- **Extensions**:
  - UC4.1 The value is not a mode or not a positive number of days: refused, the setting unchanged.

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

**How these criteria are verified.** Every criterion is checked by an eval run of the skill against a fixture
repository with a prepared session record, learnings inbox, and decision record.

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
- **R17** No proposal changes a file outside the agent setup. (UC1, E10)

### Writing and recording (UC1, UC2)

- **R18** An approved proposal is written as proposed and recorded in the decision record as accepted, with its
  signal, the lines its change replaced and wrote, the friction it addresses, and the models and harnesses of the
  sessions its evidence came from. (UC1, E12)
- **R19** A declined proposal writes nothing and is recorded as rejected, with the friction it addresses and the
  reason the owner gave or, where they gave none, that they gave none. (UC1.8, UC2.2, E13)
- **R20** An unanswered proposal writes nothing and is recorded as no decision, so a later run may propose it again.
  (UC1.9, E14)
- **R21** The decision record lives outside every tracked file of the repository, is never staged or committed by a
  run, and is the same record from every worktree of the repository. (UC1, E12)
- **R22** Every run that reaches its report records when it ran, whether or not it proposed anything. (UC1, E3, E12,
  E13, E14)
- **R23** A run's report names the sources read and not read, the earlier changes graded, the candidates dropped and
  why, each proposal and its decision, and each file written, or says nothing was written. (UC1, E3, E12, E13, E14)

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

### Due check (UC3)

- **R27** A due check in a run with no user says nothing. (UC3.5, E20)
- **R28** A due check where the mode is off, or the environment's opt-out is set, says nothing. (UC3.1, E21)
- **R29** A due check where the frequency has not passed since the last retrospective says nothing. (UC3.2, E24)
- **R30** A due check where no retrospective and no earlier due check has run in the repository, and the mode is not
  off, says nothing and starts the clock: a retrospective becomes due once the frequency has passed since that check.
  (UC3.7, E40, E25)
- **R31** A due check where waiting proposals exist and the mode is not off names how many wait, instead of saying a
  new retrospective is due; in offer mode it also offers to put them. (UC3.3, E23)
- **R32** A due check, with a retrospective due, in remind mode tells the user one is due and how to start it, and
  starts nothing. (UC3, E27)
- **R33** A due check, with a retrospective due, in offer mode offers to start one, and starts it only on a yes.
  (UC3, E28)
- **R34** Once a retrospective has been raised, no due check raises one again, in that session or another, until the
  frequency has passed since that raise, whatever the user answered. (UC3.4, E26)
- **R35** A due check whose retro setting cannot be read, or holds an invalid value, applies the default mode and
  frequency and says that it did. (UC3.6, E22)
- **R36** A due check writes nothing but, in the decision record, when the first due check ran (R30) and when it
  raised a retrospective (R34). (UC3, E20, E40, E27, E28)

### Retro setting (UC4)

- **R37** A retro setting the owner sets, as the repository default or as their own value, is the one the next due
  check uses, unless R44 gives another layer precedence. (UC4, E30)
- **R44** A due check uses the user-local value of the retro setting where one is set, the repository default where
  only that is set, and the default of R39 where neither is. (UC3, E36, E32)
- **R49** A request to change the retro setting that does not say whether it is for the repository or for the owner
  changes the owner's user-local value and leaves the repository default unchanged. (UC4, E30)
- **R38** A requested mode other than the three of the retro setting, or a frequency that is not a positive whole
  number of days, is refused and leaves the setting unchanged. (UC4.1, E31)
- **R39** Where neither a repository default nor a user-local value of the retro setting is set, the mode is remind
  and the frequency is 7 days. (UC4, E32)

### Learnings inbox (UC5)

- **R40** A lesson left for the next retrospective is added to the learnings inbox with its evidence, and nothing in
  the agent setup is written. (UC5, E33)
- **R41** The learnings inbox is never loaded into a session as instructions. (UC5, E33)

### Unattended (UC6)

- **R42** An unattended run leaves each candidate that survives challenge as a waiting proposal, writes nothing in the
  agent setup, and records no decision. (UC6, E18)
- **R43** An unattended run that finds waiting proposals from an earlier run still unreviewed reads nothing, proposes
  nothing, and records that it skipped. (UC6.1, E19)

## Open questions

Each question lists its options and a recommendation. The criteria above follow the recommendation; any other
answer rewrites the criteria named.

- **Q9 A lesson about how the agent works in every repository**, such as one that belongs in the owner's global
  instruction file. O1: proposed into the repository like any other. O2: handed over with the global instruction file
  named, never written. O3: proposed for the global instruction file and written there on approval, as
  [`enhance`](https://github.com/repobuddy/buddy-agent-harness/blob/feat/enhance-retrospectives/packages/buddy-agent-harness/.agents/spec/enhance/README.md) does. Recommend O2: this skill's write scope stays the repository (R17).
- **Q10 Whether this is one spec or a parent with children.** The due check (UC3, UC4) and the retrospective (UC1,
  UC2, UC5, UC6) change for different reasons and are read by different tasks. Recommend keeping one spec until the
  questions above settle, then splitting into `due` and `retrospective` children if most tasks need less than half.
- **Q11 Enhance's R91 and this spec's UC3.** R91 has the agent skip the due check in a run with no user; R27 also
  says nothing there. Both are kept, so a check reached by another path stays silent. No change to `enhance` is
  needed unless the Council wants one home for that rule.

- **Q14 Whether the layers combine per field.** A user-local value that sets only the mode, such as off, may leave the
  frequency to the repository default (O1, per field), or replace the whole setting, so an unset field takes R39's
  default (O2). Recommend O1. Affects R44.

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
- Sources for R45 to R47, R6's occasions, and N8:
  [amosblomqvist/learnharness](https://github.com/amosblomqvist/learnharness) (coverage fingerprints, an audit against
  the existing store, provenance merged on identity) and Anthropic's
  [Managed Agents memory](https://platform.claude.com/docs/en/managed-agents/memory) and
  [dreams](https://platform.claude.com/docs/en/managed-agents/dreams) (versioned edits; memory an agent can write as a
  prompt-injection path).
- [`global-instructions`](https://github.com/repobuddy/buddy-agent-harness/blob/main/packages/buddy-agent-harness/.agents/spec/global-instructions/README.md): the harnesses buddy-agent-harness knows by their user-scope
  files.
