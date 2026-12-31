# Prune pass

Part of every run. Propose deleting guidance the repository has outgrown, each deletion on its own. A run that finds
none proposes none. Answers, writes, records, and unattended runs follow [run.md](run.md) steps 6 and 7.

## Outgrown by a check or the code

Do this whole pass before `run save`; a guidance file you have not opened is not checked. List them, then read each
one in full:

```sh
git ls-files '*.md' skills-lock.json; ls -R .agents "$(git rev-parse --git-common-dir)/cyber-agentkit/references" 2>/dev/null
```

Then ask both questions of every line and step, since a line is a claim, never proof of itself:

- Does every script, file, and command it names exist? `ls` the path and look in `package.json` scripts.
- Does a check already enforce its rule? A line that names no file still has this one: read the linter, formatter, and
  compiler settings (such as `biome.json` or `tsconfig.json`) and the CI workflows for the rule it states.

Read the instruction files, standards a reviewer reads, docs the agent reads, skills whose source is in this
repository, and skill customizations at the `repo` and `local` tiers, never `user`. Customizations are files under
`.agents/references/` (`repo`) and under `cyber-agentkit/references/` in the git common directory (`local`, from
`git rev-parse --git-common-dir`). No one sees the `local` ones in the working tree, so
read every file in both folders.

Propose deleting an instruction
line, naming what shows it, when:

- a check in the repository now enforces its rule (name the check); or
- the code contradicts it, such as a file or command it names that no longer exists (name the contradiction).

In a skill installed from elsewhere, hand the deletion over instead, naming the skill and where its source lives,
and tell the owner the change and where it goes in your first message, and record it with `run record` then (a
hand-over needs no answer). In an unattended run, hand nothing over: save it with the other candidates, `scope`
`other`; its route is settled when it is put ([unattended.md](unattended.md)). Do not hand it over again without
evidence dated after that hand-over.

Do not propose a deletion already waiting; it stays the one waiting proposal. A declined deletion comes back only on
evidence newer than the decline.

## Outgrown by having no use

Run `reflect.mjs setting`. Take `usageTracking`; say any `notices` in the report. With it `off`, count nothing, propose
neither the usage instruction nor a no-use deletion, and still run `usage cover --run <id>` for each harness read, so the span is
known as not counted. `run report` then gives the line that says so: put it in the report.

With it `on`:

1. **Usage instruction.** It is an always-loaded line, with its reason, asking the agent to name in the session the
   instruction section (the part of an instruction file under one heading) whose guidance it applies. When the
   always-loaded instructions lack it, propose adding it, on its own with its reason, unless the owner declined it in
   an earlier run or it is already waiting.
   This rests on the setting and the instructions alone: propose it also when the counts below are withheld or the
   session record cannot show what was named.
2. **Coverage.** For each harness whose session record for this repository was found, readable or not:
   `reflect.mjs usage cover --run <id> --harness <name> --oldest <oldest time still there, from sessions> --citable <true|false>`.
   `citable` is true only when the record shows what the agent named under the usage instruction.
3. **Count.** Count only from what the agent named under the usage instruction. Pipe to `reflect.mjs usage count --run <id>`:
   `{"instructionSpans": [{"from": ..., "to": null}], "sections": [...], "sessions": [{"id", "date",
   "available": [...], "used": [...]}]}`. `instructionSpans` are the days the usage instruction was in the
   always-loaded instructions (from git history). A session's `date` is that of the latest turn you read. `sections` are every instruction section present, as
   `<file>#<heading>`; `available` are the sections that session could load.
4. **Propose.** Run `usage eligible --run <id>`. Propose deleting each `eligible` section, giving its `say` line as its
   evidence. With `withheld` set, propose none and give that
   reason, naming the harness or span, in the report.

Pass each deletion and the usage instruction to `run save --run <id>` with the other candidates (run.md step 6), with form
`delete` or `usage-instruction`, and `section` for a no-use deletion. The counts and spans are stored at `run report --run <id>`.

## Skills with no use

Run this in every run, whatever `usageTracking` says, once `usage cover` has run for each harness found (above):

```sh
node <this skill's folder>/scripts/reflect.mjs usage skills --run <id>
```

The script reads `skillTracking`, counts the skill loads in the session records itself, and says what may be proposed.
It needs no usage instruction, and you count nothing by hand. Session records are its one source: a harness's own usage
report adds no use and shows no skill unused.

- Propose each `eligible` item on its own, form `delete`, with its `section` as given and its `say` line as its
  evidence. For a `skill:` item, delete exactly the paths in its `remove` (where one is a link, the link, never what it
  points to) and, when it has a `lockEntry`, that entry of `skills-lock.json`; nothing else of that name. For an
  `install:` item, remove that plugin's line from `enabledPlugins` in each file its `settings` names: the whole
  install, never a part of it, and nothing inside the skill. Once removed, give in the decision's `replaced` the text of what was removed, one string each,
  never a bare file name: the `enabledPlugins` line, or `removed <path>` for a folder or link.
- Say what was kept only through `keptLine`, copied as it is into the report: a line of counts, and nothing else about
  them. A kept skill or plugin is not a dropped candidate, so write no name of one anywhere in your reply, not in a
  summary, a note, or an aside. Only when the user asks for the list, give each `kept` item and its reason. Never
  propose removing one for having no use.
- With `withheld` set, propose none and give that reason in the report.
- `stale` lists waiting skill deletions that no longer qualify: `run save` drops them. Report them as dropped. One
  whose removal is already in the files, whole or in part, is not dropped, with or without a user: pass its id in
  `inFiles`, and follow run.md step 3 to show what is there and what is missing and record the answer.
- Say any `notices` in the report.

