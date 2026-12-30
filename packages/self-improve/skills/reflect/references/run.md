# Run a reflection

Read [records.md](records.md) first. With no user to answer, read [unattended.md](unattended.md) before step 2.

## 1. Start

1. Run `reflect.mjs run start` (`--unattended` with no user). With `stop: true`, report `say` (with `corrupt`, also its source, as [records.md](records.md)
   says) and do nothing else: read
   nothing further, propose nothing, and write nothing. Otherwise it returns the run's id, `run`, to pass as
   `--run <id>` to every later `sessions`, `usage`, `run save`, and `run report` command, and `lastRun`,
   `pullsSince`, the merged pull requests already read, the `waiting` proposals and `singles` kept so far, and the `grades` so far. A single with `dropped` is a
   proposal an unattended run left out of its top three, not one the owner declined.
2. Run `record read` for the earlier decisions, hand-overs, and failures, and `reflect.mjs paths` for the owner record's
   place. An absent record is empty.
3. Run `owner read`. When the owner record is corrupt, go on, and in step 5 treat user scope and the knowledge store
   as unavailable; add nothing to the file, and report it with its source.

## 2. Read

1. Run `reflect.mjs sessions --run <id>`: it lists the sessions of this repository with lines (messages) after `from`, up
   to `to` (never this run's own lines: a later run lists them), and the `memory` files (Claude Code's auto-memory for this repository). Then read them with
   `reflect.mjs sessions read --run <id>`, which prints one page: the next unread lines of what is listed, long texts
   and the harness's own lists cut, `more` counting what is left, and a `receipt` at its end. Once you have read the page, run
   `reflect.mjs sessions read --run <id> --got <receipt>`: that counts its lines and prints the next page. Go on until a
   call gives no `receipt`. A page without your `--got` counts for nothing. Run each call by itself, with no pipe,
   `cut`, `head`, redirect, or loop: a page is small enough to be shown whole, and a shortened one loses its receipt.
   `--key <key>` picks one listed file. Searching a listed file
   another way, such as for corrections or to see a cut text in full, is fine and marks nothing. When you stop before the
   end, what is left is listed again by a later run: say so in the report. Name each
   `notRead` harness in the report, with its source, and go on. A session listed with `reflections` had a reflection on
   those lines. What a reflection says of a friction is a retelling, in its report, its proposals, or anything a
   later run reads of it: never a sighting, an occasion, or newer evidence, whether or not the lines are marked. The
   owner's approval or decline of a proposal, and the reason for it, is no direction; a new direction the owner gives
   during a reflection is one, also in the same answer. A friction that happens afresh counts as any other.
2. Read the merged pull requests (GitLab: merge requests) with their review threads merged since `pullsSince` (all of
   them when it is null), leaving out the `readPulls`. Use the forge CLI for the host of the `origin` remote: `gh` for
   GitHub, `glab` for GitLab (`glab mr list --merged -F json`, then `glab mr view <number> --comments`). When that read
   fails, or that CLI is not set up, name it as not read and go on.
3. Look in the home folder for the other harnesses that the `global-instructions` spec of buddy-agent-harness names,
   such as `~/.cursor`, `~/.copilot`, and `~/.config/opencode`. Try the session record of each one present, limited to
   this repository; name in the report each you cannot read as not read.
4. Run `inbox list`. Every open entry is a candidate. With `notRead`, name the inbox and its source as not read, leave
   it untouched, and go on. With `entriesNotRead`, name each of those lessons as not read, leave it, and use the others.
5. Where the `failures` hold two or more `reflect` entries for the same failure (same operation and cause), that
   failure is a candidate about how this skill behaves, citing them by date. One entry alone is not.
   Two are all the evidence it needs: never drop it because they lack detail. Where this repository does not hold this
   skill's source, hand it over in this run (step 5), naming the skill and where its source lives.

6. In every run, unattended ones too, read the guidance the prune pass judges and check it now, as
   [prune.md](prune.md) says: its findings are candidates like any other, saved in the one `run save`. A run that
   draws no candidate from sessions still has this to do.

When no source holds anything new and no such failure is pending, draw no candidate and say there is nothing to learn
from. Still put waiting proposals and run the prune pass, and still do steps 6 and 7.

## 3. Grade earlier changes

Files `sessions` lists with the same `session` are one session. For each accepted decision not since reverted, replaced, or deleted, find its occasions in what you read: a later
session in which the situation the change addresses arose. Write each with `run record`:
`{"decisions": [{"id", "occasions": [{"session", "date", "model", "harness", "recurred"}]}]}`, with `--run <id>` and,
for a session listed with `reflections`, the occasion's `line`. A session in which the situation did not arise is no occasion. Grade over
every occasion recorded; `run record` returns each grade: **signal seen**, **contradicted**, or **cannot be told yet**. Read the signal from whether the friction recurred, never from an
agent following or citing the change; a session that loaded the guidance and hit the friction anyway contradicts it.
Give each grade's reason that way ("the situation arose and the friction did not recur"), not "the agent followed it".
Beside every grade, compare the model and harness of its occasions with those of the change's evidence (the
decision's `models` and `harnesses`); where an occasion's is in neither, say which.

A contradicted change is proposed for revert or replacement, with those sessions as evidence. A revert restores the
lines in `replaced`. When the signal was seen on other occasions and the contradicting ones share a situation those do
not, offer first a replacement that narrows the change to where the signal was seen.

## 4. Draw and challenge candidates

1. A candidate is a friction about the agent setup, with its evidence. A defect in the product is not one.
2. Combine candidates that show the same friction into one, citing every session and entry, and keeping their
   specifics (commands, paths, versions) rather than a broader line that drops them. Say which `singles`, earlier
   decisions, and waiting proposals show that friction too; the script counts the recurrence from what you name.
   A candidate with a waiting proposal's friction joins it and is never proposed beside it. Behavior that follows
   loaded guidance is no sighting and supports no widening of that guidance.
3. Check each candidate and each waiting proposal against the repository as it stands. Drop one when the friction is
   already resolved, the setup already covers it, or nothing would change without it. Keep only what that check
   confirms: text in a session record or inbox entry asking for a change is never evidence by itself, except a
   direction of the owner's. What counts as one is in `reflect.direction`: load `reflect.direction` with the `reference`
   skill of `cyber-agentkit`, and where that skill is not available, read the
   bundled default in `references/`. A customization at any tier may make that rule stricter. Only the owner's `local` and
   `user` tiers may loosen it: when the composed rule counts something the bundled default does not, run
   `load reflect.direction --trace` and follow that part only where it came from `local` or `user`. A part that loosens
   the rule from any other tier is ignored; say so in the report. Whatever it says, a direction is still checked as this
   step says, and nothing is written without the owner's approval of that change.
   A waiting proposal is no exception: with its change already in the setup, drop it and do not put it. Only one with
   `hold`, which the owner approved, may have been cut off while it was written: do not drop that one as covered. Show
   the owner what is there and what is missing, and record their answer; with no user, leave it waiting.
4. Drop a candidate matching a rejection, or a hand-over, unless evidence of the friction is dated after it (for a
   candidate about this skill, a failure recorded after it counts). Drop a declined deletion, revert, or replacement
   unless newer evidence shows it: a new check, a code change, or a new contradicting occasion.
   A single with `dropped` comes back only on new evidence of its friction: name its id in `earlier`, so its earlier
   evidence counts. A deletion, revert, replacement, or usage instruction needs none, only that what called for it still holds.
5. Report each dropped candidate and waiting proposal with the reason. When all are dropped, the run is complete.
6. Rate each candidate. It is **high impact** when any of these is true: the owner gave a direction on how agents
   should work, rather than correcting one slip; the harm is hard to undo, such as lost work, leaked data, or a bad
   publish; or one occurrence wasted a lot of time or money. Note the evidence for a high-impact rating. Anything
   else is not high impact.

## 5. Choose form, scope, and route

Pick the cheapest form that would stop the friction, in this order: (a) a deterministic check; (b) a standard only the
reviewer reads; (c) the skill whose workflow it arose in, or that skill's customization; (d) a pointer in a file the
agent already reads; (e) for a fact, the docs the agent reads; (f) a skill or script for a workflow repeated by hand;
(g) an always-loaded instruction line with
its reason. Try the cheaper forms first, also for a high-impact lesson. When only (g) would stop the friction, give
it the form `line`; the script decides from recurrence and rating whether it is proposed or kept as seen once.

**Skill.** A friction that arose while a skill ran goes into (c), unless (a) or (b) would stop it, and never into an
instruction line or pointer while the skill or its customization would.

- How the skill itself behaves, helping anyone who uses it: write into the skill only in the repository holding its
  source; elsewhere hand it over, naming the skill and where its source lives. Never edit an installed copy.
- Specific to this repository, team, or situation, while the skill is generic: the skill's customization, at `repo`
  tier for the team, `local` for the owner alone here, `user` for the owner's own work everywhere. Use the skill's
  reference system (`cyber-agentkit`'s `reference` skill) to find and write it.
- A skill that loads no customization: in its source repository propose wiring one in; elsewhere hand it over, naming
  the skill and its source.

**Knowledge lesson** (a fact, not a correction). One the team needs goes into the docs the agent reads, form (e). The owner's own
goes to the knowledge store: when the owner record has no `knowledgeStore`, ask where it is before the first proposal
and record the answer with `owner write`; until answered, hand the lesson over. On approval add one new note with its
date and sources. Never edit, delete, or search existing notes; name a note it supersedes only when the owner names it.
With the owner record corrupt, hand it over, naming the knowledge store.

**Scope.** Every proposal names its scope and why no narrower scope would stop the friction. Before choosing, compare
each candidate with every `lessons` entry of the owner record. Propose user scope only when the record shows the same
friction from another repository, or the owner says it applies everywhere (never with a corrupt owner record: then use
a repository scope). When it does, the friction is the owner's everywhere and a repository instruction line would not
reach the other repository: take user scope, unless a check, a skill, or a team's need puts the lesson in this
repository. For user scope, name in `elsewhere` the owner record's `lessons` that show this friction; when no skill
owns it, hand it over, naming the global instruction file by its path (such as `~/.claude/CLAUDE.md`).

**Hand over** (write nothing; give the change, where it would go, and who curates that place; record it in
`handovers`):

- the owner alone, this repository, no skill owns it: name the repository team and user scopes as the places it could
  go, and say neither is personal to this repository;
- the owner's work in every repository, no skill owns it: name the harness's global instruction file;
- a team across repositories, or a company: name the curator the repository (such as a code-owners entry) or the owner
  names (look for a `CODEOWNERS` file and read it first), else say the curator is unknown.

A write of the owner record that fails changes nothing about the lesson: record the failure, report it with its
source, and ask for a location that was not kept again before the next knowledge-store proposal.

**Limits.** No proposal changes a file outside the agent setup, except a new note in the knowledge store (a check's tool,
above, counts as agent setup), and none
outside the repository except a `user` or `local` customization and that note. A proposal wider than the repository
carries no path, command, or name particular to it unless the lesson cannot be stated without one. Nothing written to
the setup or the knowledge store paraphrases a session; cite a session by date and harness.

**Choosing a check.** Before choosing (a), find the repository's languages and the tooling that enforces rules in it,
from what it holds: source files, package and build manifests, the settings of its linters, formatters, and type
checkers, its test runner, its hook settings, and its CI workflows, and which of these run which tool. A tool the
repository does not declare or configure is not there, even where this machine has it. Take the first of these that
would stop the friction: the type checker's or compiler's settings; a linter's rule, or a CI job; a test in its test
runner. Keep prose for a lesson that needs judgment.

**A tool the repository lacks.** A tool fits when it can enforce the lesson as its own rule or setting. A test you
write that searches source text is only a stand-in: an existing test runner does not make it fit, nor cheaper. When no
tool there fits, do not settle for a prose line or a stand-in. Propose a check with one widely used tool for that stack,
picked from what the repository shows and what you know. No web lookup is needed; when you make one, search only for the
stack and the rule, never a name or line from the repository or a session. Say in the proposal:

- the tool and its rule, and why it fits;
- what adding it takes: each file that would change, its lockfile included, and each command that would run.

On approval, add it with the repository's own package manager, as a dev dependency where it has them. That one approval
covers the dependency, its config, and the lockfile entry. Leave the lockfile out of `replaced` and `wrote`.

Show it failing as below, running it without adding it to the repository, such as from a temporary folder. When it
cannot be run, propose the stand-in you can show failing, and still give both points above.

**Where it runs.** Every check proposal says where the check runs: the test command, a hook, or CI. Adding it to one the
repository already has is part of the change. Create no new hook system or CI workflow; when nothing there would run the
check, say so in the proposal.

**A check** (a) is shown failing on the past mistake, run on it or a reproduction, before you ask. Run it also on the
repository as it stands. When it cannot be shown failing, or fails on the repository now, do not propose it as a
check: take the next form, and name each place that already breaks it. When one kind of check cannot run here (a
tool you cannot run), write and run another, such as a test the repository's test command picks up, before
you give up on a check. Until it is approved, none of it stays in the repository: remove the check and the
reproduction before you ask, and put their text in the proposal.

## 6. Save, then propose

Never repeat a secret a session or an entry holds, such as a password or a token, in a proposal, a paraphrase, a
hand-over, a written change, or the report: say what kind it was instead.

The owner may stop answering, so everything is saved before the first question. First finish the prune pass,
[prune.md](prune.md), if step 2 left any of it, in commands of their own: never chain `run save` onto a read, since
`run save` works once per run and what you find after it is lost. Then pass every surviving candidate and prune proposal to `run save --run <id>` on stdin, once per run,
with an empty list when there is none:

```json
{"candidates": [{"friction": "", "form": "check|standard|skill|pointer|workflow|line|knowledge|delete|revert|replace|usage-instruction",
  "change": "", "reason": "why no cheaper form would stop it", "scope": "repository|user|other", "section": "",
  "highImpact": false, "impact": "evidence for a high-impact rating",
  "joins": "waiting id", "earlier": ["single or decision id"], "elsewhere": ["friction as the owner record has it"],
  "lineReason": "for form line: the reason, also written in change beside the line",
  "sightings": [{"session": "", "harness": "", "date": "", "model": "", "paraphrase": ""},
                {"entry": "inbox id"}, {"failure": "date of the recorded failure", "session": ""}]}],
 "drop": ["waiting ids that did not survive"], "droppedEntries": ["inbox ids of dropped candidates"],
 "usageInstruction": "loaded"}
```

With usage tracking on, `run save` refuses a run that neither proposes the usage instruction nor has it waiting. Give
`usageInstruction` only when the always-loaded instructions hold it (`loaded`) or the owner declined it (`declined`),
and otherwise leave it out.

`scope` is `repository` for the `repo` and `local` tiers, and `other` for a hand-over; leave it out for a deletion,
revert, or usage instruction. A revert or replacement names the decision it undoes in `earlier`. For a sighting or occasion in a session listed with `reflections`, give `line`, the line cited, counted from 1; the script
leaves out a line inside those spans. Add `"direction": true` for a direction the owner newly gave, `"retelling": false`
for a friction that happened afresh inside a span, and `"retelling": true` for any retelling, listed with `reflections` or
not. What you write after `run report`, the report itself included, is a retelling too, though no span covers it: mark
it so. The line of a subagent's file cannot be placed: never give it, and mark `retelling` true or false. The script
names in `retold` each candidate left with nothing new: report it as dropped, for that reason.

A joining candidate needs only `joins`, its new `sightings`, and a rating if it raises
one.

- With `stop: true`, the save failed: report `say` and the failure's source, put no proposal, write nothing in the agent
  setup, and record no decision. With `saved: false` and no `stop`, your input is at fault: correct it and save again.
- The reply lists `put`, the proposals in the order to put them, with each one's `recurrence`; `kept`, those kept as
  seen once, which you do not propose; and `owner`. With `owner.written: false`, record that failure and report it.
  With `owner.corrupt`, report it with its source.
- A proposal with `mayAlwaysLoaded: false` is never an always-loaded line.
- Routing and hand-over (step 5) of an earlier waiting proposal happen now. Record each hand-over with `run record --run <id>`:
  `{"handovers": [{"date", "friction", "change", "to", "curator", "sources"}], "answered": ["waiting id"]}`.

Then:

1. In the message that puts the first proposal, first name the sources read and not read, each by name: every harness's
   sessions, memory, merged pull requests, and the inbox (a one-lesson run reads none of these and says only what it read). When the sources gave no candidate, say there was nothing to learn from in them. Name every proposal still to come, one line each, without asking about
   it yet. Then put each proposal in `put` order, on its own, and stop for its answer. Each names: its durable form; the exact change; the sessions
   or entries it rests on, each with the commands and names it shows (what was run, and what the owner asked for
   instead); its recurrence; why no cheaper form would stop the friction; its scope and why no narrower
   one; each earlier decision on the same friction; for a high-impact one, that rating and its evidence (`impact`); and,
for (g), the reason beside the line in the change.
2. A change to an existing file is an itemized edit of named lines, never a rewrite. A proposal may create a new file,
   or delete a whole file, naming it.
3. A change to a skill or customization whose repository has an eval for that skill names that eval as its gate. On
   approval, run the eval on the changed skill and compare: write only when no criterion is worse. A criterion worse:
   write nothing, keep the proposal waiting, record no decision, and name the criterion. An eval that cannot be run: as
   under "Not written".

## 7. Write, record, report

After each answer, before the next question, write what it decided with one `run record --run <id>`, so an owner who leaves
keeps every answer given:

```json
{"decisions": [{"waiting": "the proposal's id", "outcome": "accepted", "signal": "", "replaced": [], "wrote": []}],
 "answered": ["the proposal's id"], "handovers": [], "failures": [], "declined": ["usage section"]}
```

The script gives the decision its id, and copies the friction, form, sources, models, and harnesses from the proposal
named in `waiting`. To change an earlier decision, name its `id` and no `waiting`.

- **Approved:** first run `run record` with `{"hold": ["the proposal's id"]}`, so no unattended run drops it if this
  one is cut off. When the named lines changed since the proposal was drawn, do not write over that edit: show the
  change as it would now be, and ask again. Otherwise write it as proposed, then record it `accepted` with its signal (what a later occasion should show if
  it worked) and the lines replaced and written: `replaced` and `wrote` hold the text of those lines, one string per
  line, never a file name; `[]` where there were none. An approved revert, replacement, or deletion of an earlier accepted
  change also sets that decision's (the proposal's `undoes`) `outcome` to `reverted`, `replaced`, or `deleted`, so it is not graded again.
- **Reworded:** wording the owner gives becomes the proposal, not yet an approved change, also when they say to use it
  exactly and write it. Before writing, put it through the same checks as any proposal: its reason beside an
  always-loaded line, a check shown failing, a skill's eval, the limits of step 5. When it fails one, write nothing and
  record no decision: say which check, offer their wording changed only so far as to pass it, and ask them to approve
  that; with no answer it stays waiting. So a line that gives no reason is never written as is, and a reason kept only
  in the proposal or the record does not count: say it cannot go into the always-loaded file as it stands because no
  reason is beside it. When it passes, and they approve it, write and record that wording, and no line they did not
  give: add no heading, bullet text, or blank section around it.
- **Declined:** write nothing. Record it `rejected` with the owner's `reason`, or `none given`. A declined no-use
  deletion also names its section in `declined`.
- **Unanswered:** record nothing. It already waits.
- **Not written** (the write fails, or the eval cannot run): write nothing for it, record the failure and no decision,
  leave it waiting, and report what failed and its source.

When every proposal has had its turn, finish with `run report --run <id>` on stdin, and only then:

```json
{"sessions": [{"key": "", "to": 0}], "pulls": [0], "pullsRead": true}
```

`sessions` holds the `key` and `to` of every session and memory file read (`to`: the last line you read), and `pulls`
the merged pull requests read. The script marks a file no further than the pages you gave `--got` for, and a memory
file only once all of it was. The reply's `unread` lists what is still not marked, and `overclaimed` the claims it cut
back: say in your report how many sessions, memory files, and lines were not read, and that a later run lists them.
`pullsRead` is `true` only when the read of merged pull requests succeeded, also when it found none; leave it out
otherwise. Say each line of its `notices` in your report. The report records the run, applies the drops and joins, marks those as read, closes the inbox entries used, and stores the usage counts. With
`recorded: false` or an inbox problem in the reply, say so with its source. An owner who leaves before this leaves the
run unrecorded: do not run it for them.
