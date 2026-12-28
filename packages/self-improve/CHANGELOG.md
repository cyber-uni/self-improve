# @cyber-uni/self-improve

## 0.3.1

### Patch Changes

- 8b02b7a: The shipped `reflect` spec files now declare AIL version `0.1`, which the next `cyber-agentkit` release reads in place of `1.0`.

## 0.3.0

### Minor Changes

- 226e582: `RETRO_OFF`, the name 0.1.0 read, no longer turns reflection reminders off. Set `REFLECT_OFF` instead.
- 3f3283a: Each noted lesson is kept in a file of its own, so lessons left at the same moment are all kept. Lessons noted with an earlier version are still read. Runs at the same time no longer lose each other's proposals or decisions.
- 3f3283a: An unattended reflection no longer skips while earlier proposals wait. It ranks its proposals with the waiting ones, keeps the top three, and names those it dropped. A dropped proposal can come back when its friction is seen again. The first due check now names proposals that wait.

### Patch Changes

- 3f3283a: A reflection keeps passwords and tokens out of what it writes, never writes over lines edited since a proposal was made, and leaves its changes uncommitted for you to review. With usage tracking off, its report says unused sections were not checked.
- 020b1ee: The `reflect` skill now ships its README, which says what the skill does and its limits. An ignore rule had kept it out of the repository and the package.

## 0.2.0

### Minor Changes

- ebf1dcd: **Breaking:** the `retro` skill is now `reflect`: invoke `/self-improve:reflect` instead of `/self-improve:retro`. "Retro" is left to the Scrum ceremony, and "run a retro" no longer triggers the skill.
  
  Coming from 0.1.0:
  
  - Your settings and records are moved to the new names the first time the skill's script runs: the `self-improve/retro` state folder and your `retro.json` in the user config folder.
  - A repository's `.agents/retro.json` is still read but never moved, because it is checked in. Rename it to `.agents/reflect.json` when you like.
  - `RETRO_OFF` still opts out; the new name is `REFLECT_OFF`.
  - Customizations of `retro.direction` still apply to `reflect.direction`.
  - Sessions that 0.1.0 ran in are still recognized.
  - An instruction of your own that names `/self-improve:retro` needs updating.

## 0.1.0

### Minor Changes

- faff530: Add the `retro` skill: run a retrospective over this repository's agent sessions and approve setup changes one at a time, check whether one is due, note a lesson for the next one, and change how often it is raised.
- 53a9ebf: Scaffold the `self-improve` plugin for Claude Code, Cursor, Codex, and GitHub Copilot CLI.
