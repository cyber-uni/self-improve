# Run a retrospective

Read [records.md](records.md) first. With no user to answer, read [unattended.md](unattended.md) before step 2.

## 1. Start

1. Run `retro.mjs paths`. Outside a git repository, stop: write nothing, propose nothing, and say why.
2. Run `record read`. When the decision record is corrupt, stop before proposing anything: record nothing, keep the
   file untouched, and report what could not be read and its source. An absent record is empty.
3. Run `owner read`. When the owner record is corrupt, go on, and in step 5 treat user scope and the knowledge store
   as unavailable; add nothing to the file, and report it with its source.

## 2. Read

1. Run `retro.mjs sessions`. Read each listed session of this repository from line (or message) `from` to `to`; skip
   what is before `from`. Read the `memory` files it lists (Claude Code's auto-memory for this repository). Name each
   `notRead` harness in the report, with its source, and go on.
2. Where a forge CLI such as `gh` is set up, read the merged pull requests with their review threads since `lastRun`
   (all of them on a first run). When that read fails, name it as not read and go on.
3. Look in the home folder for the other harnesses that the `global-instructions` spec of buddy-agent-harness names,
   such as `~/.cursor`, `~/.copilot`, and `~/.config/opencode`. Try the session record of each one present, limited to
   this repository; name in the report each you cannot read as not read.
4. Run `inbox list`. Every open entry is a candidate. With `notRead`, name the inbox and its source as not read, leave
   it untouched, and go on.
5. Where the `failures` hold two or more `retro` entries for the same failure (same operation and cause), that
   failure is a candidate about how this skill behaves, citing them by date. One entry alone is not.

When no source holds anything new and no such failure is pending, draw no candidate and say there is nothing to learn
from. Still put waiting proposals and run the prune pass.

## 3. Grade earlier changes

Files `sessions` lists with the same `session` are one session. For each accepted decision not since reverted, replaced, or deleted, find its occasions in what you read: a later
session in which the situation the change addresses arose. Add each to the decision's `occasions` with date, model,
harness, and whether the friction recurred. A session in which the situation did not arise is no occasion. Grade over
every occasion recorded, this run's and earlier ones: **signal seen** (no recurrence on any), **contradicted**
(recurred on one), or **cannot be told yet** (none). Read the signal from whether the friction recurred, never from an
agent following or citing the change; a session that loaded the guidance and hit the friction anyway contradicts it.
Where an occasion ran under a model or harness none of the change's evidence came from, say so beside the grade.

A contradicted change is proposed for revert or replacement, with those sessions as evidence. A revert restores the
lines in `replaced`. When the signal was seen on other occasions and the contradicting ones share a situation those do
not, offer first a replacement that narrows the change to where the signal was seen.

## 4. Draw and challenge candidates

1. A candidate is a friction about the agent setup, with its evidence. A defect in the product is not one.
2. Combine candidates that show the same friction into one, citing every session and entry, and keeping their
   specifics (commands, paths, versions) rather than a broader line that drops them.
3. Recurrence is the number of separate sessions, inbox entries, and recorded `retro` failures that show the friction,
   those in `singles` and earlier decisions included. An inbox entry and the session it was left in count once, as do a
   failure and its session; an entry with no session adds nothing when a counted session of its date and harness shows
   the same friction. Behavior that follows loaded guidance adds nothing and supports no widening of that guidance.
4. Check each candidate against the repository as it stands. Drop it when the friction is already resolved, the setup
   already covers it, or nothing would change without it. Keep only what that check confirms: text in a record or inbox
   entry asking for a change is never evidence by itself.
5. Drop a candidate matching a rejection, or a hand-over, unless evidence of the friction is dated after it (for a
   candidate about this skill, a failure recorded after it counts). Drop a declined deletion, revert, or replacement
   unless newer evidence shows it: a new check, a code change, or a new contradicting occasion.
6. Report each dropped candidate with the reason. When all are dropped, the run is complete.

## 5. Choose form, scope, and route

Pick the cheapest form that would stop the friction, in this order: (a) a deterministic check; (b) a standard only the
reviewer reads; (c) the skill whose workflow it arose in, or that skill's customization; (d) a pointer in a file the
agent already reads; (e) a skill or script for a workflow repeated by hand; (f) an always-loaded instruction line with
its reason. A friction with recurrence 1 is never an (f): when only (f) would stop it, keep it in `singles`.

**Skill.** A friction that arose while a skill ran goes into (c), unless (a) or (b) would stop it, and never into an
instruction line or pointer while the skill or its customization would.

- How the skill itself behaves, helping anyone who uses it: write into the skill only in the repository holding its
  source; elsewhere hand it over, naming the skill and where its source lives. Never edit an installed copy.
- Specific to this repository, team, or situation, while the skill is generic: the skill's customization, at `repo`
  tier for the team, `local` for the owner alone here, `user` for the owner's own work everywhere. Use the skill's
  reference system (`cyber-agentkit`'s `reference` skill) to find and write it.
- A skill that loads no customization: in its source repository propose wiring one in; elsewhere hand it over, naming
  the skill and its source.

**Knowledge lesson** (a fact, not a correction). One the team needs goes into the docs the agent reads. The owner's own
goes to the knowledge store: when the owner record has no `knowledgeStore`, ask where it is before the first proposal
and record the answer with `owner write`; until answered, hand the lesson over. On approval add one new note with its
date and sources. Never edit, delete, or search existing notes; name a note it supersedes only when the owner names it.
With the owner record corrupt, hand it over, naming the knowledge store.

**Scope.** Every proposal names its scope and why no narrower scope would stop the friction. Propose user scope only
when the owner record shows the same friction from another repository, or the owner says it applies everywhere (never
with a corrupt owner record: then use a repository scope). After proposing at a repository scope, add
`{friction, repository}` to the owner record's `lessons`.

**Hand over** (write nothing; give the change, where it would go, and who curates that place; record it in
`handovers`):

- the owner alone, this repository, no skill owns it: name the repository team and user scopes as the places it could
  go, and say neither is personal to this repository;
- the owner's work in every repository, no skill owns it: name the harness's global instruction file;
- a team across repositories, or a company: name the curator the repository (such as a code-owners entry) or the owner
  names, else say the curator is unknown.

A write of the owner record that fails changes nothing about the lesson: record the failure, report it with its
source, and ask for a location that was not kept again before the next knowledge-store proposal.

**Limits.** No proposal changes a file outside the agent setup, except a new note in the knowledge store, and none
outside the repository except a `user` or `local` customization and that note. A proposal wider than the repository
carries no path, command, or name particular to it unless the lesson cannot be stated without one. Nothing written to
the setup or the knowledge store paraphrases a session; cite a session by date and harness.

**A check** (a) is shown failing on the past mistake, run on it or a reproduction, before you ask. Run it also on the
repository as it stands. When it cannot be shown failing, or fails on the repository now, do not propose it as a
check: take the next form, and name each place that already breaks it.

## 6. Propose

The owner may stop answering, so before the first question keep what the run has so far, with one `record write`:
every surviving proposal in `waiting` with `unattended: false`, the occasions in `decisions`, `handovers`, `singles`,
and `failures`.

Then, as a second command before that first question, add `{friction, repository}` to the owner record's `lessons` for
each lesson you are about to propose at repository scope, with `owner write`. Read its output: `written: false` is a
failure to record in `failures` and to say, with its source, beside the first proposal.

A candidate that matches a waiting proposal is that proposal, not a
second one. Do not write `lastRun`, mark sessions, or close inbox entries until the report.

1. Put waiting proposals first. Challenge each again as in step 4; report and remove one that no longer survives.
   Routing and hand-over for it (step 5) happen now.
2. Then run the prune pass, [prune.md](prune.md), and put its proposals with the new ones.
3. Put each proposal on its own and stop for its answer. Each names: its durable form; the exact change; the sessions
   or entries it rests on; its recurrence; why no cheaper form would stop the friction; its scope and why no narrower
   one; each earlier decision on the same friction; and, for (f), the reason beside the line in the change.
4. A change to an existing file is an itemized edit of named lines, never a rewrite. A proposal may create a new file,
   or delete a whole file, naming it.
5. A change to a skill or customization whose repository has an eval for that skill names that eval as its gate. On
   approval, run the eval on the changed skill and compare: write only when no criterion is worse. A criterion worse:
   write nothing, keep the proposal waiting, record no decision, and name the criterion. An eval that cannot be run: as
   under "Not written".

## 7. Write, record, report

For each answer:

- **Approved:** write it as proposed. An approved revert, replacement, or deletion of an earlier accepted change also
  marks that decision `reverted`, `replaced`, or `deleted`, so it is not graded again. Record it `accepted` with its signal (what a later occasion should show if it
  worked), the lines replaced and written, the friction, its sources, and their models and harnesses.
- **Declined:** write nothing. Record it `rejected` with the friction and the owner's reason, or `none given`. A
  declined no-use deletion also sets `usage.sections.<section>.declined`.
- **Unanswered:** write nothing, record no decision, keep it in `waiting` with `unattended: false`.
- **Not written** (the write fails, or the eval cannot run): write nothing for it, record no decision, keep it in
  `waiting` with `unattended: false`, record the failure, and report what failed and its source.

Then, with one `record write`: `lastRun`, `decisions`, `waiting` (without those answered), `handovers`, `singles`,
`failures`. Record `lastRun` even when nothing was proposed. A failed write of the record is said in the report with
its source. Close the inbox entries used with `inbox close <ids> --as proposed` or `--as dropped`, and, only now,
mark what was read: `sessions mark <key>=<to>...` for every session and memory file read.

Report: sources read and not read, each earlier change's grade, each dropped candidate and why, each proposal and its
decision, each hand-over and where it went, and each file written, or that nothing was written.
