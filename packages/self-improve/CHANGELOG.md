# @cyber-uni/self-improve

## 0.4.1

### Patch Changes

- 9babfda: `reflect` no longer loses an answer when recording it is refused and the run is reported before it is recorded again.

## 0.4.0

### Minor Changes

- ae01909: `reflect` can propose removing a skill that no session has loaded in a long time. Turn on the new `skillTracking`
  setting (off by default) to count skill loads from your session records. A removal is proposed only for a skill whose
  original can be shown to live elsewhere: an unedited `npx skills` install, a plugin that brings only skills, a link or
  exact copy, or a committed skill marked `metadata.internal: true`. The report counts what was kept and why.
- 69172da: reflect:
  
  - A run stages and commits its changes only when you directly ask; it never pushes, or commits a knowledge-store note.
  - A merged pull request and the session that did its work count once, and a harness memory counts only when no session shows the same friction. A merged pull request with no known session adds nothing when a session that ran on any day from its first commit to its merge shows the friction. Proposals and decisions keep both, counted or not.
  - A change to your user-tier settings that live in a git repository is left uncommitted, like a change in the repository.
  - A line in a folder's instruction file counts as an always-loaded line.
  - A different repository cloned into the same folder starts a new record.
  - When a git repository holds the folder of reflect's private records, such as one at your home folder, a run tells you that folder's path so you can exclude it.
  - Evidence is dated by when the friction was seen, not by a pull request's merge or a file's change, so only friction seen after a rejection raises it again.
  - A waiting proposal you approved, or whose change an unattended run finds in the files, is kept.
  - A revert or replacement is drawn against the current lines; a hand edit is shown and removed only when you approve removing it.
  - Before you approve a recommended tool, nothing the repository lacks is fetched or run.
  - After records move to the new name, open lessons a 0.1.0 session writes under `retro` are still read, and its other records are named as not read.
  - A knowledge-store note is only ever superseded.
  - A secret in a merged pull request or a memory file is not repeated, the same as one in a session or an entry.
- 88f3621: reflect keeps the text of a change you declined, or one that was reverted or replaced, with what went wrong. A later run does not propose nearly the same change again, and a different one for the same friction says how it differs. A change you ask for yourself is still proposed, naming the earlier decision.

### Patch Changes

- 08511c5: `reflect` no longer proposes removing a skill in several cases where its use was missed, such as a use through a differently named link, through a glob read, or after a reflection that never reported. It also keeps a skill that a script, hook, or CI job in the repository names. A session now counts only for the skills its harness loads. Deleting a whole skill is no longer held back by that skill's own evals.
- 4b4685a: `reflect` no longer loses a declined proposal when the answer comes with empty `replaced` and `wrote` lists.

## 0.3.4

### Patch Changes

- d2aa2ec: When `reflect` cannot run the tool it recommends for a check, the tool now stays the recommendation rather than an
  optional extra, and the stand-in check is what holds until you add it.

## 0.3.3

### Patch Changes

- 334ade2: Point `homepage` at the docs site, https://cyber-uni.github.io/self-improve/, instead of the repository.
- 7296c4b: The due check no longer links the reflection instructions. A yes to its offer still starts a reflection through the skill's `run` part.
- dcd7590: `reflect` now looks at a repository's languages and tooling before it proposes a check, and prefers one that fits
  them. Where nothing there can enforce the lesson, it recommends a widely used tool instead of adding an instruction
  line. Every check proposal says where the check runs, and approving a recommended tool adds its dependency and config.
- 55c84ae: `reflect` now refuses to save a run that leaves a contradicted change without a revert or replacement, and records in `undoes` which change each revert or replacement undoes.

## 0.3.2

### Patch Changes

- ff39ec2: `reflect` no longer records session lines as read that a run did not read. A run reads its sessions through `sessions read`, `run report` marks them no further than that printed, and it lists what stays unread. To read sessions again, run `reflect.mjs sessions reset`, or `sessions reset --since YYYY-MM-DD`; decisions and waiting proposals stay. A run reads merged merge requests from a GitLab remote with `glab`.
- 9f05de2: With usage tracking on, `reflect` no longer saves a run's proposals without the usage instruction when that instruction is missing: the save is refused until the run proposes it, or states that it is loaded or declined.
- b9513d7: Fix three defects in `reflect`:
  
  - Wording you give for a proposal now passes the same checks as any proposal before it is written. An always-loaded line with no reason beside it is not written as is: `reflect` offers it with a reason and asks you.
  - An accepted change is recorded with the lines it replaced and wrote. The script refuses a decision that names a file instead.
  - A lesson with no evidence is not kept, including one whose "evidence" only says there is none or repeats the lesson.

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
