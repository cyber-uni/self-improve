# Choose form, scope, and route

For each candidate that survived step 4 of [run.md](run.md), the step numbers here being that file's.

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
each candidate with every `lessons` entry of the owner record. A lesson about one package or folder goes into what guides work there only, such as that folder's instruction file
where the harness reads one, rather than the repository-wide instructions, unless a cheaper form would stop its
friction. An instruction line in that folder's file is an always-loaded instruction line, (g), like one in the
repository-wide file: give it the form `line`, with its reason. Propose user scope only when the record shows the same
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

**A change that failed.** Before you keep a change, compare it with each one the decision record holds as failed: a
`rejected` decision's `change` and `reason`, and a `reverted` or `replaced` decision's `wrote` and `harm`. Judge by what
the change would have a later session do, not by its wording.

- **The owner asks for it**, with a direction given after that decision or by asking for that lesson: propose
  it, even when nearly the same, and say in the proposal what was decided before and its harm or reason. Save that
  as `differs`.
- **Nearly the same:** otherwise do not propose it, however new the evidence of the friction. In the report, name the earlier
  change and its harm, for a declined one the reason recorded. Draw a different change where one would stop the
  friction. A check that needs a tool the repository lacks is such a change: put it as a proposal, as **A tool the
  repository lacks** below says, rather than name it in the report as an option. Drop the candidate only when there
  is no check of either kind, with a tool already there or one to add, and no other change.
- **A different change for the same friction:** say in the proposal what was tried, its harm or reason, and what is
  different, and save that as `differs`.

This does not judge a deletion or a revert, or a replacement the owner declined before: a declined one comes back as
[run.md](run.md) step 4 and [prune.md](prune.md) say. A decision that keeps no change text is not compared either.

**Limits.** No proposal changes a file outside the agent setup, except a new note in the knowledge store (a check's tool,
above, counts as agent setup, and so does a check an approved proposal makes in a type checker's or compiler's settings, and a
command, hook setup, or CI workflow the repository already has when an approved check is added to it), and none
outside the repository except a `user` or `local` customization and that note. A proposal wider than the repository
carries no path, command, or name particular to it unless the lesson cannot be stated without one. Nothing written to
the setup or the knowledge store paraphrases a session; cite a session by date and harness.

**Choosing a check.** Before choosing (a), find the repository's languages and the tooling that enforces rules in it,
from what it holds: source files, package and build manifests, the settings of its linters, formatters, and type
checkers, its test runner, its hook settings, and its CI workflows, and which of these run which tool. A tool the
repository does not declare or configure is not there, even where this machine has it. Take the first of these that
would stop the friction: the type checker's or compiler's settings; a linter's rule, or a CI job; a test in its test
runner. Keep prose for a lesson that needs judgment.

**A tool the repository lacks.** Look first for a tool the repository already has. A tool fits when it can enforce the
lesson as its own rule or setting. A test you
write that searches source text is only a stand-in: an existing test runner does not make it fit, nor cheaper. When no
tool there fits, do not settle for a prose line or a stand-in: suggest setting one up, as a check with one widely used
tool for that stack,
picked from what the repository shows and what you know. No web lookup is needed; when you make one, search only for the
stack and the rule, never a name or line from the repository or a session. Say in the proposal:

- the tool and its rule, and why it fits;
- what adding it takes: each file that would change, its lockfile included, and each command that would run.

On approval, add it with the repository's own package manager, as a dev dependency where it has them. That one approval
covers the dependency, its config, and the lockfile entry. Leave the lockfile out of `replaced` and `wrote`.

Until the owner approves it, fetch no tool the repository lacks, and run none that would enforce the lesson: no install
and no download to try it. You may still run the tools you do your own work with that are already there, such as git, a
forge CLI that is set up, and this skill's script. Show
instead a check of another kind failing, as below, such as a test the repository's test command picks up, and propose
it as what holds until the tool is added, saying that it is that. When none can be shown failing, take the next form.
Either way the tool stays the recommendation, never optional or an alternative, and both points above are still given.

**Where it runs.** Every check proposal says where the check runs: the test command, a hook, or CI. Adding it to one the
repository already has is part of the change. Create no new hook system or CI workflow; when nothing there would run the
check, say so in the proposal.

**A check** (a) is shown failing on the past mistake, run on it or a reproduction, before you ask. Run it also on the
repository as it stands. When it cannot be shown failing, or fails on the repository now, do not propose it as a
check: take the next form, and name each place that already breaks it. When one kind of check cannot run here (a
tool you cannot run), write and run another, such as a test the repository's test command picks up, before
you give up on a check. Until it is approved, none of it stays in the repository: remove the check and the
reproduction before you ask, and put their text in the proposal.
