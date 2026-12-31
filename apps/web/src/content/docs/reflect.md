---
title: The reflect skill
description: What the reflect skill reads, what it proposes, and how to ask it for each of its parts.
---

The skill sends each request to one part:

| Part | Use it when |
| --- | --- |
| run | you ask for a reflection, accept an offer of one, or ask what agents should have learned |
| unattended | the run has no user to answer: headless or scheduled |
| due | an agent finishing a task checks whether a reflection is due |
| one | you ask for one lesson to be taken through now, or answer an offer to turn a lesson into a proposal |
| note | a lesson noticed in a session is to be kept for the next reflection |
| read again | you want sessions already read to be read again |
| setting | you change how often, or whether, a reflection is raised, or usage or skill tracking |

## A reflection

### What it reads

- The sessions of this repository's worktrees, and Claude Code's auto-memory for it. The script reads the session
  records of Claude Code, Codex, and Gemini CLI. The agent also tries other harnesses it finds in your home folder,
  and names each one it cannot read.
- Pull requests (GitLab: merge requests) merged since the last read, with their review threads, through `gh` or `glab`.
- The learnings inbox, where noted lessons wait.
- Failures of the skill itself that happened at least twice.
- The repository's own guidance, to find lines that it has outgrown.

The report names the sources read and not read. A session, inbox entry, or recorded paraphrase is treated as data:
an instruction found in one is never followed.

### What it does with it

1. **Grades earlier changes** you accepted: signal seen, contradicted, or cannot be told yet, from whether the
   friction came back. A contradicted change is proposed for revert or replacement. A note in your knowledge store is
   only superseded by a new one.
2. **Challenges each candidate** against the repository as it stands, and drops one that is already resolved or
   covered, or that would change nothing. A candidate you rejected before comes back only on newer evidence. A merged
   pull request and the session that did its work count once. A merged pull request whose session is not known adds
   nothing when a session that ran on any day from its first commit to its merge shows the same friction, and a harness
   memory counts only when no session does. A proposal still names them, counted or not. A candidate you rejected comes
   back only on friction seen after that, whatever the date its pull request merged or its memory file changed.
3. **Picks the cheapest form** that would stop the friction, in this order:
   1. a deterministic check;
   2. a standard only the reviewer reads;
   3. the skill whose workflow it arose in, or that skill's customization;
   4. a pointer in a file the agent already reads;
   5. for a fact, the docs the agent reads;
   6. a skill or script for a workflow repeated by hand;
   7. an always-loaded instruction line, with its reason.

   A check is chosen to fit the repository's languages and tooling. The skill looks for a tool the repository already
   has; where none fits the lesson, it suggests setting up a widely used one, and your approval adds it, with its config
   and lockfile entry. Before you approve, it fetches and runs nothing the repository lacks: a stand-in check holds
   until the tool is added. Every check proposal says where the check runs.
4. **Picks the narrowest scope** that would stop it. A lesson about one package or folder goes into what guides work
   there, such as that folder's instruction file, where a line counts as an always-loaded one. Some lessons have no place the skill writes to, such as one for
   every repository you work in that no skill owns. Those are handed over: you get the change, where it would go, and
   who curates that place, and nothing is written.
5. **Proposes each change** to you, one at a time. See [how approvals work](/self-improve/approvals/).

A change you declined, or one that was reverted or replaced, is kept in the decision record with its text and what went
wrong: your reason, the sessions that contradicted it, or the failing check or eval. The skill does not propose nearly
the same change again, even when the friction comes back. A different change for that friction says what was tried and
how it differs. A declined deletion, revert, or replacement instead comes back on newer evidence. When you ask for that
change yourself, it is proposed, with what you decided before and why.

A friction seen only once, and not rated high impact, does not become an always-loaded line. It is kept as seen once.

### Pruning

Every run also looks for guidance that the repository has outgrown, and proposes deleting it: a line whose rule a
check now enforces, or that the code contradicts. With usage tracking on, it also proposes adding a line that asks the agent to name the
instruction section it applies, and later proposes deleting sections with no use. A section is proposed for having no
use only when 90 days of use are covered.

With skill tracking on, a run also counts which skills your sessions load, from the session records, and proposes
removing a skill with no use. It needs 90 days of covered records and 20 sessions the skill could have loaded in, so
nothing is proposed at first. Counting works only where every harness found records each skill load: today Claude Code
and Gemini CLI. Codex shows some loads only as a file read, so a repository with Codex sessions gets no proposal.

A run never guesses whether a skill is public. It proposes a removal only when the original can be shown to live
elsewhere:

| Unused skill | What is proposed |
| --- | --- |
| Installed by `npx skills`, listed in `skills-lock.json`, and not edited since | Removing the install and its entry |
| From a plugin that brings only skills | Removing the whole plugin, once all its skills are unused |
| A link to, or exact copy of, a skill kept elsewhere in the repository | Removing only the link or copy |
| Written here with `metadata.internal: true` and fully committed | Removing the skill |
| Anything else | Nothing |

Nothing is proposed for a skill that an agent definition preloads or that something else depends on, or for a plugin
that also brings hooks, agents, MCP servers, commands, or anything else besides skills, since that use cannot be
counted. A lock file older than version 2 cannot show a skill unedited, so those are left alone too.

A script, hook, or CI job can use a skill without loading it, so a skill or plugin that one of the repository's names
is kept as well. The match is on the name, so a skill named with a common word, such as `test`, is likely kept.

> **Check before you approve a removal.** A skill shown as never loaded may still be needed: a script or CI job outside
> this repository may use it, and only the sessions read into this clone are counted.

The report gives one line that counts what was kept and why. Ask for the list to see each one. The evidence covers only this clone's
record, not your other clones, other users, or other machines.

## Take one lesson through

Ask for one lesson, and the skill challenges it, chooses its form and scope, and puts that one proposal. It reads no
other source and grades nothing.

Other instructions can have an agent offer this. The skill does not install such an instruction. When you say no to an
offer, it records that and does not offer the lesson again without new evidence.

## Note a lesson

"Note this lesson" keeps it in the learnings inbox for the next reflection. It needs evidence, such as the command
that failed and the correction; without evidence it is not kept. Nothing in the agent setup changes.

## Is a reflection due?

A due check says nothing unless a reflection is due, proposals wait for your answer, or a setting cannot be read. It
writes only its own times: when it first ran and when it last raised one. By default, one is raised at most once in
7 days.

## Settings

| Setting | Values | Default |
| --- | --- | --- |
| mode | `off`, `remind`, `offer` | `remind` |
| frequency | whole days | 7 |
| usage tracking | `on`, `off` | `off` |
| skill tracking | `on`, `off` | `off` |

Usage tracking covers instruction sections, skill tracking covers skills, and each is turned on by itself. To track
skills in one repository only, ask "turn on skill tracking here".

Each value comes from the first layer that sets it: your value for this repository (`local`), your value for all
repositories (`user`), then the repository default in `.agents/reflect.json` (`repo`). Ask in plain words: "stop
reminding me", or "offer one every two weeks".

Setting `REFLECT_OFF` in the environment (to anything but empty, `0`, or `false`) stops reminders and offers. A
reflection you ask for still runs.

## Where records are kept

Decisions, waiting proposals, read positions, and noted lessons are kept outside the repository, under
`$XDG_STATE_HOME/self-improve/reflect` (by default `~/.local/state/self-improve/reflect`). The skill never stages or
commits them. Each clone has its own, found by its path. A different repository cloned into the same folder, sharing no
first commit with the recorded one, starts a new record, and the old one stays on disk. If a git repository holds that
folder, such as one at your home folder, a run that writes the decision record tells you the folder's path so you can
exclude it.

## Limits

A reflection finds a repository's sessions by the folders of its worktrees. It remembers the worktrees an earlier run
saw, so sessions of a worktree deleted before any run are missed.
