# reflect

Reads what this repository's agent sessions already recorded, and proposes changes to the agent setup that the owner
approves one at a time. It also answers whether a reflection is due, keeps lessons noted during a session, and
stores the owner's setting. It can also take one lesson through on its own, when the owner asks or says yes to an
offer. It does not install the instruction that makes an agent offer.

## Limits

A reflection reads the sessions of this repository's worktrees. It knows a removed worktree only when an earlier run
saw it, so the sessions of a worktree that was deleted before any run are missed.

## Research

Research: skipped as a search; the job and design are settled by the `reflect` spec in this package and its research
notes. `cyber-asana:retro` is a sprint retrospective, a different job, so no existing skill was adopted.
